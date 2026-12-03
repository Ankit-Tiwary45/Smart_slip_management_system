import axiosInstance from './axios';

export const registerPatient = (data) => {
  return axiosInstance.post('/auth/register', data);
};

export const registerDoctor = (data) => {
  return axiosInstance.post('/auth/register-doctor', data);
};

export const login = (data) => {
  return axiosInstance.post('/auth/login', data);
};

export const getMe = () => {
  return axiosInstance.get('/auth/me');
};

export const refreshToken = (refreshToken) => {
  return axiosInstance.post('/auth/refresh', { refreshToken });
};

