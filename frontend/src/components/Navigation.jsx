import React from 'react';
import { Drawer, List, ListItem, ListItemText, Typography, Box } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';

const drawerWidth = 240;

const Navigation = () => {
  const location = useLocation();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          bgcolor: '#0E1621',
          borderRight: '1px solid #242F3D',
          color: '#d9e3f1',
        },
      }}
    >
      <Box sx={{ p: 3, borderBottom: '1px solid #242F3D' }}>
        <Typography variant="h6" sx={{ fontFamily: 'Lexend', fontWeight: 600, color: '#86cfff' }}>
          Pausas Activas
        </Typography>
      </Box>
      <List sx={{ mt: 2 }}>
        <ListItem 
          button 
          component={Link} 
          to="/" 
          selected={location.pathname === '/'}
          sx={{
            mx: 1, 
            borderRadius: '8px', 
            mb: 1,
            width: 'auto',
            bgcolor: location.pathname === '/' ? 'rgba(134, 207, 255, 0.1)' : 'transparent',
            color: location.pathname === '/' ? '#86cfff' : '#d9e3f1',
            '&:hover': { bgcolor: 'rgba(134, 207, 255, 0.05)' }
          }}
        >
          <ListItemText primary="Nuevo Ingreso" sx={{ '& .MuiTypography-root': { fontWeight: location.pathname === '/' ? 600 : 400 } }} />
        </ListItem>
        <ListItem 
          button 
          component={Link} 
          to="/data"
          selected={location.pathname === '/data'}
          sx={{
            mx: 1, 
            width: 'auto',
            borderRadius: '8px',
            bgcolor: location.pathname === '/data' ? 'rgba(134, 207, 255, 0.1)' : 'transparent',
            color: location.pathname === '/data' ? '#86cfff' : '#d9e3f1',
            '&:hover': { bgcolor: 'rgba(134, 207, 255, 0.05)' }
          }}
        >
          <ListItemText primary="Ver Datos" sx={{ '& .MuiTypography-root': { fontWeight: location.pathname === '/data' ? 600 : 400 } }} />
        </ListItem>
      </List>
    </Drawer>
  );
};

export default Navigation;
