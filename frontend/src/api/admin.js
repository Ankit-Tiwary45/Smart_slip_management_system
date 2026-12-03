import axiosInstance from './axios';

export const getUsers = (params) => {
  return axiosInstance.get('/admin/users', { params });
};

export const verifyDoctor = (id) => {
  return axiosInstance.put(`/admin/doctors/${id}/verify`);
};

export const deactivateUser = (id, role) => {
  return axiosInstance.put(`/admin/users/${id}/deactivate`, null, {
    params: { role },
  });
};

export const activateUser = (id, role) => {
  return axiosInstance.put(`/admin/users/${id}/activate`, null, {
    params: { role },
  });
};

export const getAnalytics = () => {
  return axiosInstance.get('/admin/analytics');
};

export const getPrescriptions = (params) => {
  return axiosInstance.get('/admin/prescriptions', { params });
};

