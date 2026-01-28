import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: (name, email, password, role = 'student') =>
    api.post('/auth/register', { name, email, password, role }),
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
  getMe: () => api.get('/auth/me'),
};

// Challenge API
export const challengeAPI = {
  getAll: () => api.get('/challenges'),
  getById: (id) => api.get(`/challenges/${id}`),
  create: (data) => api.post('/challenges', data),
  update: (id, data) => api.put(`/challenges/${id}`, data),
  delete: (id) => api.delete(`/challenges/${id}`),
  submitCode: (data) => api.post('/submissions', data),
};

// Submission API
export const submissionAPI = {
  create: (data) => api.post('/submissions', data),
  getMySubmissions: () => api.get('/submissions/student/my-submissions'),
  getChallengeSubmissions: (challengeId) =>
    api.get(`/submissions/challenge/${challengeId}`),
  getById: (id) => api.get(`/submissions/${id}`),
  updateStatus: (submissionId, data) =>
    api.put(`/submissions/${submissionId}`, data),
};

export default api;
