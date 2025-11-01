import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { 
  Box, 
  Button, 
  Container, 
  Grid, 
  Typography, 
  Card, 
  CardContent, 
  CardMedia,
  useMediaQuery
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import StarIcon from '@mui/icons-material/Star';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import MessageIcon from '@mui/icons-material/Message';
import EventIcon from '@mui/icons-material/Event';

const Home = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const features = [
    {
      icon: <LocalShippingIcon fontSize="large" color="primary" />,
      title: 'Request a Tow',
      description: 'Request a towing service based on your vehicle type and location'
    },
    {
      icon: <StarIcon fontSize="large" color="primary" />,
      title: 'Reviews & Ratings',
      description: 'Read and leave reviews for towing services'
    },
    {
      icon: <AccessTimeIcon fontSize="large" color="primary" />,
      title: 'Real-time Updates',
      description: 'Get real-time updates on traffic and estimated arrival times'
    },
    {
      icon: <PhotoCameraIcon fontSize="large" color="primary" />,
      title: 'Upload Photos',
      description: 'Upload photos or videos of your vehicle before the tow truck arrives'
    },
    {
      icon: <MessageIcon fontSize="large" color="primary" />,
      title: 'In-app Messaging',
      description: 'Communicate directly with the towing service team'
    },
    {
      icon: <EventIcon fontSize="large" color="primary" />,
      title: 'Schedule in Advance',
      description: 'Schedule a tow in advance for your convenience'
    }
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Box 
        sx={{ 
          bgcolor: 'primary.main', 
          color: 'white', 
          py: 8,
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(https://source.unsplash.com/random/?tow-truck)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h2" component="h1" gutterBottom>
                MyTowingVan
              </Typography>
              <Typography variant="h5" paragraph>
                Fast and reliable towing services at your fingertips
              </Typography>
              <Box sx={{ mt: 4 }}>
                <Button 
                  variant="contained" 
                  color="secondary" 
                  size="large" 
                  component={RouterLink} 
                  to="/register"
                  sx={{ mr: 2, mb: isMobile ? 2 : 0 }}
                >
                  Sign Up
                </Button>
                <Button 
                  variant="outlined" 
                  color="inherit" 
                  size="large" 
                  component={RouterLink} 
                  to="/login"
                >
                  Login
                </Button>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              {/* Mobile app mockup could go here */}
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h3" component="h2" align="center" gutterBottom>
          Features
        </Typography>
        <Typography variant="h6" align="center" color="textSecondary" paragraph>
          Everything you need for a seamless towing experience
        </Typography>
        <Grid container spacing={4} sx={{ mt: 4 }}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                  <Box sx={{ mb: 2 }}>
                    {feature.icon}
                  </Box>
                  <Typography gutterBottom variant="h5" component="h3">
                    {feature.title}
                  </Typography>
                  <Typography>
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* CTA Section */}
      <Box sx={{ bgcolor: 'secondary.main', color: 'white', py: 6 }}>
        <Container maxWidth="md">
          <Typography variant="h4" align="center" gutterBottom>
            Need a tow? We've got you covered!
          </Typography>
          <Typography variant="h6" align="center" paragraph>
            Join MyTowingVan today and experience hassle-free towing services.
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <Button 
              variant="contained" 
              color="primary" 
              size="large" 
              component={RouterLink} 
              to="/register"
              sx={{ 
                bgcolor: 'white', 
                color: 'secondary.main',
                '&:hover': {
                  bgcolor: 'grey.100',
                }
              }}
            >
              Get Started
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;