import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  Stepper,
  Step,
  StepLabel,
  CircularProgress,
  Alert
} from '@mui/material';
import { styled } from '@mui/material/styles';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import axios from 'axios';
import { AuthContext } from '../contexts/AuthContext';

const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
});

const steps = ['Vehicle Information', 'Location Details', 'Additional Information'];

const RequestTow = () => {
  const { currentUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    category: '',
    pickupAddress: '',
    dropoffAddress: '',
    notes: '',
    scheduledTime: '',
    photos: []
  });

  const [formErrors, setFormErrors] = useState({
    category: '',
    pickupAddress: '',
    dropoffAddress: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    // Clear error when field is updated
    if (formErrors[name]) {
      setFormErrors({
        ...formErrors,
        [name]: ''
      });
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setFormData({
        ...formData,
        photos: [...formData.photos, ...filesArray]
      });
    }
  };

  const removePhoto = (index) => {
    const updatedPhotos = [...formData.photos];
    updatedPhotos.splice(index, 1);
    setFormData({
      ...formData,
      photos: updatedPhotos
    });
  };

  const validateStep = () => {
    let valid = true;
    const newErrors = { ...formErrors };
    
    if (activeStep === 0) {
      if (!formData.category) {
        newErrors.category = 'Please select a tow category';
        valid = false;
      }
    } else if (activeStep === 1) {
      if (!formData.pickupAddress) {
        newErrors.pickupAddress = 'Pickup address is required';
        valid = false;
      }
      if (!formData.dropoffAddress) {
        newErrors.dropoffAddress = 'Dropoff address is required';
        valid = false;
      }
    }
    
    setFormErrors(newErrors);
    return valid;
  };

  const handleNext = () => {
    if (validateStep()) {
      setActiveStep((prevActiveStep) => prevActiveStep + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateStep()) {
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      // Create form data for file upload
      const requestData = new FormData();
      requestData.append('category', formData.category);
      requestData.append('pickupAddress', formData.pickupAddress);
      requestData.append('dropoffAddress', formData.dropoffAddress);
      requestData.append('notes', formData.notes);
      
      if (formData.scheduledTime) {
        requestData.append('scheduledTime', formData.scheduledTime);
      }
      
      formData.photos.forEach(photo => {
        requestData.append('photos', photo);
      });
      
      const response = await axios.post('/api/towing/request', requestData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      setSuccess(true);
      setTimeout(() => {
        navigate(`/tow/${response.data._id}`);
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit tow request');
    } finally {
      setLoading(false);
    }
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Box>
            <FormControl fullWidth error={!!formErrors.category} sx={{ mb: 3 }}>
              <InputLabel id="category-label">Tow Category</InputLabel>
              <Select
                labelId="category-label"
                id="category"
                name="category"
                value={formData.category}
                label="Tow Category"
                onChange={handleChange}
              >
                <MenuItem value="standard">Standard Tow</MenuItem>
                <MenuItem value="flatbed">Flatbed Tow</MenuItem>
                <MenuItem value="heavy_duty">Heavy Duty Tow</MenuItem>
                <MenuItem value="motorcycle">Motorcycle Tow</MenuItem>
                <MenuItem value="emergency">Emergency Tow</MenuItem>
              </Select>
              {formErrors.category && <FormHelperText>{formErrors.category}</FormHelperText>}
            </FormControl>
          </Box>
        );
      case 1:
        return (
          <Box>
            <TextField
              fullWidth
              label="Pickup Address"
              name="pickupAddress"
              value={formData.pickupAddress}
              onChange={handleChange}
              margin="normal"
              error={!!formErrors.pickupAddress}
              helperText={formErrors.pickupAddress}
            />
            <TextField
              fullWidth
              label="Dropoff Address"
              name="dropoffAddress"
              value={formData.dropoffAddress}
              onChange={handleChange}
              margin="normal"
              error={!!formErrors.dropoffAddress}
              helperText={formErrors.dropoffAddress}
            />
          </Box>
        );
      case 2:
        return (
          <Box>
            <TextField
              fullWidth
              label="Additional Notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              margin="normal"
              multiline
              rows={4}
            />
            <TextField
              fullWidth
              label="Schedule for Later (Optional)"
              name="scheduledTime"
              type="datetime-local"
              value={formData.scheduledTime}
              onChange={handleChange}
              margin="normal"
              InputLabelProps={{
                shrink: true,
              }}
            />
            <Box sx={{ mt: 3, mb: 2 }}>
              <Button
                component="label"
                variant="contained"
                startIcon={<CloudUploadIcon />}
                sx={{ mb: 2 }}
              >
                Upload Vehicle Photos
                <VisuallyHiddenInput type="file" multiple onChange={handleFileChange} accept="image/*" />
              </Button>
              
              <Grid container spacing={2} sx={{ mt: 1 }}>
                {formData.photos.map((photo, index) => (
                  <Grid item xs={6} sm={4} md={3} key={index}>
                    <Paper 
                      sx={{ 
                        p: 1, 
                        position: 'relative',
                        height: '100px',
                        backgroundImage: `url(${URL.createObjectURL(photo)})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                      }}
                    >
                      <Button 
                        size="small" 
                        color="error" 
                        variant="contained"
                        onClick={() => removePhoto(index)}
                        sx={{ position: 'absolute', top: 5, right: 5, minWidth: '30px', width: '30px', height: '30px', p: 0 }}
                      >
                        X
                      </Button>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Box>
        );
      default:
        return null;
    }
  };

  if (success) {
    return (
      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        <Alert severity="success" sx={{ mb: 2 }}>
          Your tow request has been submitted successfully! Redirecting to details page...
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Paper sx={{ p: { xs: 2, md: 4 } }}>
        <Typography variant="h4" component="h1" gutterBottom align="center">
          Request a Tow
        </Typography>
        
        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
        
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        
        <form onSubmit={handleSubmit}>
          {renderStepContent(activeStep)}
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
            <Button
              disabled={activeStep === 0 || loading}
              onClick={handleBack}
            >
              Back
            </Button>
            
            <Box>
              {activeStep === steps.length - 1 ? (
                <Button
                  variant="contained"
                  color="primary"
                  type="submit"
                  disabled={loading}
                  startIcon={loading && <CircularProgress size={20} />}
                >
                  {loading ? 'Submitting...' : 'Submit Request'}
                </Button>
              ) : (
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleNext}
                  disabled={loading}
                >
                  Next
                </Button>
              )}
            </Box>
          </Box>
        </form>
      </Paper>
    </Container>
  );
};

export default RequestTow;