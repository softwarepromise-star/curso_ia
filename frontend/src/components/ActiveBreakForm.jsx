import React, { useState } from 'react';
import { TextField, Button, Box, Typography, Paper, Slider } from '@mui/material';
import Swal from 'sweetalert2';
import { createActiveBreak } from '../services/api';

const ActiveBreakForm = ({ onBreakCreated }) => {
    const [exerciseName, setExerciseName] = useState('');
    const [personInCharge, setPersonInCharge] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [duration, setDuration] = useState(15);
    const [notes, setNotes] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const newBreak = { exerciseName, personInCharge, startDate, endDate, duration, notes };
            const created = await createActiveBreak(newBreak);
            onBreakCreated(created);
            
            Swal.fire({
                title: '¡Registro Exitoso!',
                text: 'La pausa activa ha sido guardada correctamente.',
                icon: 'success',
                confirmButtonText: 'Aceptar',
                background: '#16202a',
                color: '#d9e3f1',
                confirmButtonColor: '#86cfff'
            });

            setExerciseName('');
            setPersonInCharge('');
            setStartDate('');
            setEndDate('');
            setDuration(15);
            setNotes('');
        } catch (error) {
            console.error("Error al crear la pausa activa", error);
            Swal.fire({
                title: 'Error',
                text: 'Hubo un problema al guardar el registro.',
                icon: 'error',
                confirmButtonText: 'Aceptar',
                background: '#16202a',
                color: '#d9e3f1',
                confirmButtonColor: '#86cfff'
            });
        }
    };

    return (
        <Paper sx={{ p: 4, mb: 3, borderRadius: '24px', border: '1px solid #242F3D', boxShadow: '0px 8px 24px rgba(0,0,0,0.4)', bgcolor: '#17212B' }}>
            <Typography variant="h5" color="primary" sx={{ mb: 3 }}>Registrar Pausa Activa</Typography>
            <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <TextField 
                    label="Tipo de ejercicio a realizar" 
                    variant="outlined" 
                    value={exerciseName} 
                    onChange={(e) => setExerciseName(e.target.value)} 
                    required 
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                />
                <TextField 
                    label="Persona Encargada" 
                    variant="outlined" 
                    value={personInCharge} 
                    onChange={(e) => setPersonInCharge(e.target.value)} 
                    required 
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                />
                <Box sx={{ display: 'flex', gap: 2 }}>
                    <TextField 
                        label="Fecha de Inicio" 
                        type="date" 
                        variant="outlined" 
                        InputLabelProps={{ shrink: true }} 
                        value={startDate} 
                        onChange={(e) => setStartDate(e.target.value)} 
                        required 
                        fullWidth
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                    />
                    <TextField 
                        label="Fecha de Fin" 
                        type="date" 
                        variant="outlined" 
                        InputLabelProps={{ shrink: true }} 
                        value={endDate} 
                        onChange={(e) => setEndDate(e.target.value)} 
                        required 
                        fullWidth
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                    />
                </Box>
                <Box sx={{ px: 1 }}>
                    <Typography gutterBottom sx={{ color: '#bec8d1' }}>
                        Duración: {duration} minutos
                    </Typography>
                    <Slider
                        value={duration}
                        onChange={(e, val) => setDuration(val)}
                        valueLabelDisplay="auto"
                        step={5}
                        marks
                        min={5}
                        max={60}
                    />
                </Box>
                <TextField 
                    label="Notas" 
                    variant="outlined" 
                    multiline
                    rows={3}
                    value={notes} 
                    onChange={(e) => setNotes(e.target.value)} 
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                />
                <Button variant="contained" color="primary" type="submit" size="large" sx={{ mt: 2, py: 1.5, fontWeight: 'bold' }}>
                    Guardar Registro
                </Button>
            </Box>
        </Paper>
    );
};

export default ActiveBreakForm;
