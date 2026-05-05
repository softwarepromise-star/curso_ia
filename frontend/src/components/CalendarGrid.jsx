import React from 'react';
import { Paper, Typography, Box } from '@mui/material';

const CalendarGrid = ({ activeBreaks }) => {
    if (!activeBreaks || activeBreaks.length === 0) {
        return <Typography variant="body1">No hay pausas activas registradas para el calendario.</Typography>;
    }

    return (
        <Paper sx={{ p: 4, borderRadius: '24px', bgcolor: '#17212B', border: '1px solid #242F3D', boxShadow: '0px 8px 24px rgba(0,0,0,0.4)' }}>
            <Typography variant="h5" color="primary" sx={{ mb: 3 }}>Vista de Calendario (Cuadrícula)</Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 2 }}>
                {activeBreaks.map(item => (
                    <Paper key={item.id} sx={{ p: 2, textAlign: 'center', bgcolor: 'rgba(134, 207, 255, 0.1)', color: '#d9e3f1', borderRadius: '16px', border: '1px solid #86cfff' }}>
                        <Typography variant="caption" display="block" sx={{ fontWeight: 'bold', mb: 1, color: '#86cfff' }}>
                            {new Date(item.startDate).toLocaleDateString()} - {new Date(item.endDate).toLocaleDateString()}
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                            {item.exerciseName}
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.8, mt: 1, color: '#bec8d1' }}>
                            {item.personInCharge} - {item.duration} min
                        </Typography>
                    </Paper>
                ))}
            </Box>
        </Paper>
    );
};

export default CalendarGrid;
