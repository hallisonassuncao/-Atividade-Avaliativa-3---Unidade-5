import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://backend-pessoas.vercel.app', // URL base do projeto
});

// PF
export const pfService = {
  list: (params = {}) => api.get('/pf', { params }).then(r => r.data),
  create: (data) => api.post('/pf', data).then(r => r.data),
  update: (id, data) => api.put(`/pf/${id}`, data).then(r => r.data),
  remove: (id) => api.delete(`/pf/${id}`),
};

// PJ
export const pjService = {
  list: (params = {}) => api.get('/pj', { params }).then(r => r.data),
  create: (data) => api.post('/pj', data).then(r => r.data),
  update: (id, data) => api.put(`/pj/${id}`, data).then(r => r.data),
  remove: (id) => api.delete(`/pj/${id}`),
};