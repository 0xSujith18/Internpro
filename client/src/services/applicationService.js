import { api } from './api';

export const applicationService = {
  getAll: (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    return api.get(`/applications${params ? `?${params}` : ''}`);
  },

  create: (data) => api.post('/applications', data),

  update: (id, data) => api.put(`/applications/${id}`, data),

  exportCSV: () => {
    const token = localStorage.getItem('token');
    window.open(`${process.env.REACT_APP_API_URL || 'http://localhost:5000/api'}/applications/export/csv?token=${token}`);
  }
};
