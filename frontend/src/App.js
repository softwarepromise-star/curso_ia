import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Box, Switch, FormControlLabel, CssBaseline, Typography } from '@mui/material';
import Swal from 'sweetalert2';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Navigation from './components/Navigation';
import ActiveBreakForm from './components/ActiveBreakForm';
import Dashboard from './components/Dashboard';
import CalendarGrid from './components/CalendarGrid';
import { getActiveBreaks } from './services/api';

const theme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#0a141e',
      paper: '#16202a',
    },
    primary: {
      main: '#86cfff',
      contrastText: '#00344c',
    },
    secondary: {
      main: '#53e16f',
      contrastText: '#003911',
    },
    error: {
      main: '#ffb4ab',
    },
    text: {
      primary: '#d9e3f1',
      secondary: '#bec8d1',
    },
    divider: '#242F3D',
  },
  typography: {
    fontFamily: '"Inter", "Helvetica", "Arial", sans-serif',
    h1: { fontFamily: 'Lexend', fontWeight: 600 },
    h2: { fontFamily: 'Lexend', fontWeight: 600 },
    h3: { fontFamily: 'Lexend', fontWeight: 600 },
    h4: { fontFamily: 'Lexend', fontWeight: 600 },
    h5: { fontFamily: 'Lexend', fontWeight: 600 },
    h6: { fontFamily: 'Lexend', fontWeight: 600 },
    button: { fontFamily: 'Inter', fontWeight: 500, textTransform: 'none' },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 24,
        },
      },
    },
  },
});

const drawerWidth = 240;

function App() {
  const [activeBreaks, setActiveBreaks] = useState([]);
  const [isCalendarView, setIsCalendarView] = useState(false);
  useEffect(() => {
    loadActiveBreaks();
  }, []);

  const loadActiveBreaks = async () => {
    try {
      const data = await getActiveBreaks();
      setActiveBreaks(data);
      
      const hasPending = data.some(b => !b.isCompleted);
      if (hasPending) {
        Swal.fire({
          title: '¡Recordatorio!',
          text: 'Tienes pausas activas pendientes de realizar este mes.',
          icon: 'info',
          confirmButtonText: 'Entendido',
          background: '#16202a',
          color: '#d9e3f1',
          confirmButtonColor: '#86cfff'
        });
      }
    } catch (error) {
      console.error("Error al cargar las pausas activas", error);
    }
  };

  const handleBreakCreated = (newBreak) => {
    setActiveBreaks((prev) => [...prev, newBreak]);
  };

  const handleBreakUpdated = (id) => {
    setActiveBreaks((prev) => prev.map(b => b.id === id ? { ...b, isCompleted: true } : b));
  };

  const handleViewChange = (event) => {
    setIsCalendarView(event.target.checked);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box sx={{ display: 'flex' }}>
          <Navigation />
          <Box component="main" sx={{ flexGrow: 1, p: 4, width: `calc(100% - ${drawerWidth}px)` }}>
            <Routes>
              <Route path="/" element={<ActiveBreakForm onBreakCreated={handleBreakCreated} />} />
              <Route path="/data" element={
                <Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                      <Typography variant="h5" color="primary">Registros Guardados</Typography>
                      <FormControlLabel
                          control={<Switch checked={isCalendarView} onChange={handleViewChange} />}
                          label={isCalendarView ? "Vista Calendario" : "Vista Dashboard"}
                      />
                  </Box>
                  {isCalendarView ? (
                    <CalendarGrid activeBreaks={activeBreaks} />
                  ) : (
                    <Dashboard activeBreaks={activeBreaks} onBreakUpdated={handleBreakUpdated} />
                  )}
                </Box>
              } />
            </Routes>
          </Box>
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;
