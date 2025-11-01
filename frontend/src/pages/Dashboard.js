import React, { useState, useEffect, useContext } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  Chip,
  CircularProgress,
  Alert,
  Divider
} from '@mui/material';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import MessageIcon from '@mui/icons-material/Message';
import InfoIcon from '@mui/icons-material/Info';
import axios from 'axios';
import { AuthContext } from '../contexts/AuthContext';

const Dashboard = () => {
  const { currentUser } = useContext(AuthContext);
  const [towRequests, setTowRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTowRequests = async () => {
      try {
        const res = await axios.get('/api/towing/my-requests');
        setTowRequests(res.data);
        setError('');
      } catch (err) {
        setError('Failed to load your tow requests. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTowRequests();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'warning';
      case 'accepted':
        return 'info';
      case 'in_progress':
        return 'primary';
      case 'completed':
        return 'success';
      case 'cancelled':
        return 'error';
      default:
        return 'default';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1">
          Dashboard
        </Typography>
        <Button
          variant="contained"
          color="primary"
          component={RouterLink}
          to="/request-tow"
          startIcon={<LocalShippingIcon />}
        >
          Request New Tow
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 4 }}>
          {error}
        </Alert>
      )}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <CircularProgress />
        </Box>
      ) : towRequests.length === 0 ? (
        <Box sx={{ textAlign: 'center', mt: 4, p: 4, bgcolor: 'background.paper', borderRadius: 2 }}>
          <Typography variant="h6" gutterBottom>
            You don't have any tow requests yet
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            Need a tow? Click the button above to request one now.
          </Typography>
          <Button
            variant="contained"
            color="primary"
            component={RouterLink}
            to="/request-tow"
            sx={{ mt: 2 }}
          >
            Request a Tow
          </Button>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {towRequests.map((request) => (
            <Grid item xs={12} md={6} key={request._id}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Typography variant="h6" component="div">
                      {request.category.replace('_', ' ').toUpperCase()} Tow
                    </Typography>
                    <Chip 
                      label={request.status.replace('_', ' ')} 
                      color={getStatusColor(request.status)}
                      size="small"
                    />
                  </Box>
                  
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    <strong>Requested:</strong> {formatDate(request.createdAt)}
                  </Typography>
                  
                  <Divider sx={{ my: 1.5 }} />
                  
                  <Typography variant="body2" gutterBottom>
                    <strong>Pickup:</strong> {request.pickupLocation.address}
                  </Typography>
                  <Typography variant="body2" gutterBottom>
                    <strong>Dropoff:</strong> {request.dropoffLocation.address}
                  </Typography>
                  
                  {request.scheduledTime && (
                    <Typography variant="body2" gutterBottom>
                      <strong>Scheduled for:</strong> {formatDate(request.scheduledTime)}
                    </Typography>
                  )}
                  
                  {request.estimatedArrivalTime && (
                    <Typography variant="body2" gutterBottom>
                      <strong>ETA:</strong> {formatDate(request.estimatedArrivalTime)}
                    </Typography>
                  )}
                </CardContent>
                <CardActions>
                  <Button 
                    size="small" 
                    startIcon={<InfoIcon />}
                    component={RouterLink}
                    to={`/tow/${request._id}`}
                  >
                    Details
                  </Button>
                  {request.status !== 'cancelled' && request.status !== 'completed' && (
                    <Button 
                      size="small" 
                      startIcon={<MessageIcon />}
                      component={RouterLink}
                      to={`/chat/${request._id}`}
                    >
                      Message
                    </Button>
                  )}
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default Dashboard;