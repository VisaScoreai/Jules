import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { Box, Typography, List, ListItem, ListItemButton, ListItemText } from '@mui/material';

// Placeholder components for the different admin sections
const UserManagement = () => <Typography variant="h4">User Management</Typography>;
const QuestionManagement = () => <Typography variant="h4">Question Management</Typography>;
const AdminHome = () => <Typography variant="h4">Welcome to the Admin Dashboard</Typography>;

const AdminDashboard = () => {
  return (
    <Box sx={{ display: 'flex' }}>
      <Box
        sx={{
          width: '240px',
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: '240px',
            boxSizing: 'border-box',
          },
        }}
      >
        <List>
          <ListItem disablePadding>
            <ListItemButton component={Link} to="/admin">
              <ListItemText primary="Dashboard Home" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton component={Link} to="/admin/users">
              <ListItemText primary="User Management" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton component={Link} to="/admin/questions">
              <ListItemText primary="Question Management" />
            </ListItemButton>
          </ListItem>
        </List>
      </Box>
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Routes>
          <Route path="/" element={<AdminHome />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="questions" element={<QuestionManagement />} />
        </Routes>
      </Box>
    </Box>
  );
};

export default AdminDashboard;
