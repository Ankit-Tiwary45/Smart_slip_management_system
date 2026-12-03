import axiosInstance from './axios';

export const getProfile = () => {
  return axiosInstance.get('/patients/profile');
};

export const updateProfile = (data) => {
  return axiosInstance.put('/patients/profile', data);
};

export const getPrescriptions = (params) => {
  return axiosInstance.get('/patients/prescriptions', { params });
};

export const getPrescription = (id) => {
  return axiosInstance.get(`/patients/prescriptions/${id}`);
};

export const uploadReport = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return axiosInstance.post('/patients/reports', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

export const deleteReport = (reportId) => {
  return axiosInstance.delete(`/patients/reports/${reportId}`);
};

