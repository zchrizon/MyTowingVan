import React from 'react';
import { Box, Container, Typography, Link, Grid } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: 'auto',
        backgroundColor: (theme) => theme.palette.grey[900],
        color: 'white',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={3}>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" gutterBottom>
              MyTowingVan
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ color: 'grey.400' }}>
              Fast and reliable towing services at your fingertips
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" gutterBottom>
              Quick Links
            </Typography>
            <Link component={RouterLink} to="/" color="inherit" display="block" sx={{ mb: 1 }}>
              Home
            </Link>
            <Link component={RouterLink} to="/request-tow" color="inherit" display="block" sx={{ mb: 1 }}>
              Request a Tow
            </Link>
            <Link component={RouterLink} to="/support" color="inherit" display="block">
              Support
            </Link>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" gutterBottom>
              Contact Us
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ color: 'grey.400', mb: 1 }}>
              Email: support@mytowingvan.com
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ color: 'grey.400', mb: 1 }}>
              Phone: (555) 123-4567
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ color: 'grey.400' }}>
              Emergency: (555) 987-6543
            </Typography>
          </Grid>
        </Grid>
        <Box mt={3} pt={3} borderTop={1} borderColor="grey.800">
          <Typography variant="body2" color="text.secondary" align="center" sx={{ color: 'grey.500' }}>
            {'© '}
            {new Date().getFullYear()}
            {' MyTowingVan. All rights reserved.'}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;