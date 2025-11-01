const express = require('express');
const router = express.Router();
const TowRequest = require('../models/TowRequest');
const auth = require('../middleware/auth');
const { check, validationResult } = require('express-validator');

// @route   POST api/towing/request
// @desc    Create a new tow request
// @access  Private
router.post(
  '/request',
  [
    auth,
    [
      check('category', 'Category is required').not().isEmpty(),
      check('pickupLocation', 'Pickup location is required').not().isEmpty(),
      check('dropoffLocation', 'Dropoff location is required').not().isEmpty()
    ]
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const {
        category,
        pickupLocation,
        dropoffLocation,
        scheduledTime,
        notes,
        vehiclePhotos
      } = req.body;

      const newTowRequest = new TowRequest({
        user: req.user.id,
        category,
        pickupLocation,
        dropoffLocation,
        status: 'pending',
        scheduledTime: scheduledTime || null,
        notes: notes || '',
        vehiclePhotos: vehiclePhotos || []
      });

      const towRequest = await newTowRequest.save();

      // Emit socket event for new tow request
      req.io.emit('newTowRequest', towRequest);

      res.json(towRequest);
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server Error');
    }
  }
);

// @route   GET api/towing/my-requests
// @desc    Get all tow requests for current user
// @access  Private
router.get('/my-requests', auth, async (req, res) => {
  try {
    const towRequests = await TowRequest.find({ user: req.user.id })
      .sort({ createdAt: -1 });
    res.json(towRequests);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/towing/request/:id
// @desc    Get tow request by ID
// @access  Private
router.get('/request/:id', auth, async (req, res) => {
  try {
    const towRequest = await TowRequest.findById(req.params.id)
      .populate('user', ['name', 'email', 'phone'])
      .populate('driver', ['name', 'email', 'phone', 'rating']);

    if (!towRequest) {
      return res.status(404).json({ msg: 'Tow request not found' });
    }

    // Check if user owns the request or is the assigned driver
    if (
      towRequest.user._id.toString() !== req.user.id &&
      (!towRequest.driver || towRequest.driver._id.toString() !== req.user.id)
    ) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    res.json(towRequest);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Tow request not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/towing/request/:id
// @desc    Update tow request status
// @access  Private
router.put('/request/:id', auth, async (req, res) => {
  try {
    const towRequest = await TowRequest.findById(req.params.id);

    if (!towRequest) {
      return res.status(404).json({ msg: 'Tow request not found' });
    }

    // Check if user owns the request or is the assigned driver
    if (
      towRequest.user.toString() !== req.user.id &&
      (!towRequest.driver || towRequest.driver.toString() !== req.user.id)
    ) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    // Update fields
    const { status, estimatedArrivalTime, notes } = req.body;

    if (status) towRequest.status = status;
    if (estimatedArrivalTime) towRequest.estimatedArrivalTime = estimatedArrivalTime;
    if (notes) towRequest.notes = notes;

    // If status is completed, set completedAt
    if (status === 'completed') {
      towRequest.completedAt = Date.now();
    }

    await towRequest.save();

    // Emit socket event for updated tow request
    req.io.emit(`towRequest-${towRequest._id}`, towRequest);

    res.json(towRequest);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Tow request not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   POST api/towing/request/:id/cancel
// @desc    Cancel a tow request
// @access  Private
router.post('/request/:id/cancel', auth, async (req, res) => {
  try {
    const towRequest = await TowRequest.findById(req.params.id);

    if (!towRequest) {
      return res.status(404).json({ msg: 'Tow request not found' });
    }

    // Only the user who created the request can cancel it
    if (towRequest.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    // Check if request can be cancelled
    if (['completed', 'cancelled'].includes(towRequest.status)) {
      return res.status(400).json({ msg: `Request already ${towRequest.status}` });
    }

    towRequest.status = 'cancelled';
    towRequest.cancelledAt = Date.now();

    await towRequest.save();

    // Emit socket event for cancelled tow request
    req.io.emit(`towRequest-${towRequest._id}`, towRequest);

    res.json(towRequest);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Tow request not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   POST api/towing/request/:id/photos
// @desc    Add photos to a tow request
// @access  Private
router.post('/request/:id/photos', auth, async (req, res) => {
  try {
    const towRequest = await TowRequest.findById(req.params.id);

    if (!towRequest) {
      return res.status(404).json({ msg: 'Tow request not found' });
    }

    // Only the user who created the request can add photos
    if (towRequest.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    const { photos } = req.body;

    if (!photos || !Array.isArray(photos)) {
      return res.status(400).json({ msg: 'Please provide an array of photo URLs' });
    }

    // Add new photos to the existing array
    towRequest.vehiclePhotos = [...towRequest.vehiclePhotos, ...photos];

    await towRequest.save();

    res.json(towRequest);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Tow request not found' });
    }
    res.status(500).send('Server Error');
  }
});

module.exports = router;