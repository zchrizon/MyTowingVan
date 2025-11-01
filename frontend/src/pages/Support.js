import React, { useState, useContext } from 'react';
import {
  Container,
  Typography,
  TextField,
  Button,
  Grid,
  Paper,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText
} from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import HelpIcon from '@mui/icons-material/Help';
import AlertContext from '../context/AlertContext';

const Support = () => {
  const { setAlert } = useContext(AlertContext);
  const [formData, setFormData] = useState({
    subject: '',
    issueType: '',
    message: ''
  });

  const { subject, issueType, message } = formData;

  const onChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = e => {
    e.preventDefault();
    // In a real app, this would send the support request to the backend
    console.log(formData);
    setAlert('Support request submitted successfully', 'success');
    setFormData({
      subject: '',
      issueType: '',
      message: ''
    });
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 8 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Customer Support
      </Typography>
      
      <Grid container spacing={4}>
        <Grid item xs={12} md={7}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h5" component="h2" gutterBottom>
              Contact Us
            </Typography>
            <Typography variant="body1" paragraph>
              Need help with your towing request or have questions about our service? 
              Fill out the form below and our support team will get back to you as soon as possible.
            </Typography>
            
            <Box component="form" onSubmit={onSubmit} noValidate sx={{ mt: 3 }}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    id="subject"
                    label="Subject"
                    name="subject"
                    value={subject}
                    onChange={onChange}
                  />
                </Grid>
                <Grid item xs={12}>
                  <FormControl fullWidth required>
                    <InputLabel id="issue-type-label">Issue Type</InputLabel>
                    <Select
                      labelId="issue-type-label"
                      id="issueType"
                      name="issueType"
                      value={issueType}
                      label="Issue Type"
                      onChange={onChange}
                    >
                      <MenuItem value="tow_request">Tow Request Issue</MenuItem>
                      <MenuItem value="account">Account Problem</MenuItem>
                      <MenuItem value="payment">Payment Issue</MenuItem>
                      <MenuItem value="driver">Driver Complaint</MenuItem>
                      <MenuItem value="app">App Technical Issue</MenuItem>
                      <MenuItem value="other">Other</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    id="message"
                    label="Message"
                    name="message"
                    multiline
                    rows={4}
                    value={message}
                    onChange={onChange}
                  />
                </Grid>
              </Grid>
              <Button
                type="submit"
                fullWidth
                variant="contained"
                color="primary"
                sx={{ mt: 3, mb: 2 }}
              >
                Submit Request
              </Button>
            </Box>
          </Paper>
        </Grid>
        
        <Grid item xs={12} md={5}>
          <Paper elevation={3} sx={{ p: 3, height: '100%' }}>
            <Typography variant="h5" component="h2" gutterBottom>
              Emergency Support
            </Typography>
            <Typography variant="body1" paragraph color="error">
              For immediate roadside assistance or emergencies:
            </Typography>
            
            <List>
              <ListItem>
                <ListItemIcon>
                  <PhoneIcon color="error" />
                </ListItemIcon>
                <ListItemText 
                  primary="Emergency Hotline" 
                  secondary="1-800-TOW-HELP (Available 24/7)"
                />
              </ListItem>
            </List>
            
            <Divider sx={{ my: 2 }} />
            
            <Typography variant="h6" component="h3" gutterBottom>
              Other Ways to Reach Us
            </Typography>
            
            <List>
              <ListItem>
                <ListItemIcon>
                  <EmailIcon />
                </ListItemIcon>
                <ListItemText 
                  primary="Email Support" 
                  secondary="support@mytowingvan.com"
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <HelpIcon />
                </ListItemIcon>
                <ListItemText 
                  primary="FAQ & Help Center" 
                  secondary="Visit our Help Center for quick answers"
                />
              </ListItem>
            </List>
            
            <Typography variant="body2" sx={{ mt: 2 }}>
              Our support team is available Monday-Friday, 8am-8pm.
              Emergency support is available 24/7.
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Support;