import { api } from './api';

export const internshipService = {
  getAll: (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    return api.get(`/internships${params ? `?${params}` : ''}`);
  },

  getById: (id) => api.get(`/internships/${id}`),

  create: (data) => api.post('/internships', data),

  update: (id, data) => api.put(`/internships/${id}`, data),

  delete: (id) => api.delete(`/internships/${id}`)
};
