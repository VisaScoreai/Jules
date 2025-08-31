import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { Box, Typography, List, ListItem, ListItemButton, ListItemText } from '@mui/material';

// Placeholder components for the different customer sections
const Profile = () => <Typography variant="h4">Profile Management</Typography>;
const Wallet = () => <Typography variant="h4">My Wallet</Typography>;
const Affiliate = () => <Typography variant="h4">Affiliate Program</Typography>;
const VisaTest = () => <Typography variant="h4">Take the Visa Test</Typography>;
const CustomerHome = () => <Typography variant="h4">Welcome to Your Dashboard</Typography>;

const CustomerDashboard = () => {
  return (
    <Box sx={{ display: 'flex' }}>
      <Box
        sx={{
          width: '240px',
          flexShrink: 0,
        }}
      >
        <List>
          <ListItem disablePadding>
            <ListItemButton component={Link} to="/dashboard">
              <ListItemText primary="Dashboard" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton component={Link} to="/dashboard/profile">
              <ListItemText primary="My Profile" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton component={Link} to="/dashboard/test">
              <ListItemText primary="Get Visa Score" />
            </ListItemButton>
          </ListItem>
           <ListItem disablePadding>
            <ListItemButton component={Link} to="/dashboard/wallet">
              <ListItemText primary="Wallet" />
            </ListItemButton>
          </ListItem>
           <ListItem disablePadding>
            <ListItemButton component={Link} to="/dashboard/affiliate">
              <ListItemText primary="Affiliate" />
            </ListItemButton>
          </ListItem>
        </List>
      </Box>
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Routes>
          <Route path="/" element={<CustomerHome />} />
          <Route path="profile" element={<Profile />} />
          <Route path="test" element={<VisaTest />} />
          <Route path="wallet" element={<Wallet />} />
          <Route path="affiliate" element={<Affiliate />} />
        </Routes>
      </Box>
    </Box>
  );
};

export default CustomerDashboard;
