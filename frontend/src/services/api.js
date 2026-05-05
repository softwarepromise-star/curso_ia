import axios from 'axios';

const api = axios.create({
    baseURL: 'https://localhost:5001/api', // Ajustar el puerto según la API de .NET
});

export const getActiveBreaks = async () => {
    const response = await api.get('/activebreaks');
    return response.data;
};

export const createActiveBreak = async (activeBreak) => {
    const response = await api.post('/activebreaks', activeBreak);
    return response.data;
};

export const markActiveBreakCompleted = async (id) => {
    const response = await api.put(`/activebreaks/${id}/complete`);
    return response.status === 204;
};

export default api;
