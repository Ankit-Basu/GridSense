import axios from 'axios';

const baseURL = (import.meta.env.VITE_API_URL || import.meta.env.VITE_REACT_APP_API_URL || process.env.REACT_APP_API_URL || '/api');
const api = axios.create({ baseURL });

export const getPositions = async () => (await api.get('/positions')).data;
export const getTelemetry = async (id, params = {}) => (await api.get(`/positions/${id}/telemetry`, { params })).data;
export const postFeedback = async (payload) => (await api.post('/feedback', payload)).data;
export const generateReport = async (range, format, email) => (await api.post('/reports/generate', { range, format, email })).data;
export const getReportStatus = async (jobId) => (await api.get(`/reports/status/${jobId}`)).data;
export const postMLAnalyze = async (payload) => (await api.post('/ml/analyze', payload)).data;
export const listReports = async () => (await api.get('/reports/list')).data;

export default api;