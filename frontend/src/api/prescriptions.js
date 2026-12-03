import axiosInstance from './axios';

export const downloadPrescription = (id) => {
  return axiosInstance.get(`/prescriptions/${id}/download`, {
    responseType: 'blob',
  });
};

