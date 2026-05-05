import React from 'react';
import { Grid, Card, CardContent, Typography, Box, Button } from '@mui/material';
import { CheckCircleOutlined as CheckCircleOutlineIcon } from '@mui/icons-material';
import { markActiveBreakCompleted } from '../services/api';

const Dashboard = ({ activeBreaks, onBreakUpdated }) => {
    if (!activeBreaks || activeBreaks.length === 0) {
        return <Typography variant="body1">No hay pausas activas registradas.</Typography>;
    }

    const handleComplete = async (id) => {
        try {
            await markActiveBreakCompleted(id);
            onBreakUpdated(id);
        } catch (error) {
            console.error("Error marcando como completada", error);
        }
    };

    return (
        <Grid container spacing={3}>
            {activeBreaks.map((item) => (
                <Grid item xs={12} sm={6} md={4} key={item.id}>
                    <Card sx={{ 
                        height: '100%', 
                        borderLeft: item.isCompleted ? '4px solid #53e16f' : '4px solid #86cfff', 
                        bgcolor: '#17212B', 
                        borderRadius: '16px', 
                        border: '1px solid #242F3D', 
                        boxShadow: '0px 8px 24px rgba(0,0,0,0.4)',
                        opacity: item.isCompleted ? 0.7 : 1
                    }}>
                        <CardContent>
                            <Typography variant="h6" sx={{ color: item.isCompleted ? '#53e16f' : '#86cfff' }}>{item.exerciseName}</Typography>
                            <Typography variant="body2" sx={{ mt: 1, color: '#bec8d1' }}>
                                <strong>Encargado:</strong> {item.personInCharge}
                            </Typography>
                            <Typography variant="body2" sx={{ mt: 0.5, color: '#bec8d1' }}>
                                <strong>Duración:</strong> {item.duration} min
                            </Typography>
                            {item.notes && (
                                <Typography variant="body2" sx={{ mt: 0.5, color: '#88929b', fontStyle: 'italic' }}>
                                    "{item.notes}"
                                </Typography>
                            )}
                            <Box sx={{ mt: 2, p: 1.5, bgcolor: '#0E1621', borderRadius: '12px' }}>
                                <Typography variant="body2" sx={{ color: '#d9e3f1' }}>
                                    <strong>Del:</strong> {new Date(item.startDate).toLocaleDateString()}
                                </Typography>
                                <Typography variant="body2" sx={{ color: '#d9e3f1' }}>
                                    <strong>Al:</strong> {new Date(item.endDate).toLocaleDateString()}
                                </Typography>
                            </Box>
                            <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
                                {!item.isCompleted ? (
                                    <Button 
                                        variant="outlined" 
                                        color="secondary" 
                                        size="small"
                                        startIcon={<CheckCircleOutlineIcon />}
                                        onClick={() => handleComplete(item.id)}
                                        sx={{ borderRadius: '16px', textTransform: 'none' }}
                                    >
                                        Completada
                                    </Button>
                                ) : (
                                    <Typography variant="caption" sx={{ color: '#53e16f', fontWeight: 'bold', display: 'flex', alignItems: 'center' }}>
                                        <CheckCircleOutlineIcon sx={{ fontSize: 16, mr: 0.5 }} /> Completada
                                    </Typography>
                                )}
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            ))}
        </Grid>
    );
};

export default Dashboard;
