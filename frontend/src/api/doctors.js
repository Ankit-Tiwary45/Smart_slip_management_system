import axiosInstance from './axios';

export const getProfile = () => {
  return axiosInstance.get('/doctors/profile');
};

export const updateProfile = (data) => {
  return axiosInstance.put('/doctors/profile', data);
};

export const getPatients = (params) => {
  return axiosInstance.get('/doctors/patients', { params });
};

export const getPatientHistory = (patientId) => {
  return axiosInstance.get(`/doctors/patients/${patientId}/history`);
};

export const createPrescription = (data, files) => {
  const formData = new FormData();
  formData.append('patient_id', data.patient_id);
  formData.append('disease', data.disease);
  formData.append('medicines', JSON.stringify(data.medicines));
  formData.append('notes', data.notes || '');
  
  if (files && files.length > 0) {
    files.forEach((file) => {
      formData.append('files', file);
    });
  }

  return axiosInstance.post('/doctors/prescriptions', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

export const updatePrescription = (id, data, files) => {
  const formData = new FormData();
  if (data.disease) formData.append('disease', data.disease);
  if (data.medicines) formData.append('medicines', JSON.stringify(data.medicines));
  if (data.notes !== undefined) formData.append('notes', data.notes);
  
  if (files && files.length > 0) {
    files.forEach((file) => {
      formData.append('files', file);
    });
  }

  return axiosInstance.put(`/doctors/prescriptions/${id}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

export const getPrescriptions = (params) => {
  return axiosInstance.get('/doctors/prescriptions', { params });
};

export const getAnalytics = () => {
  return axiosInstance.get('/doctors/analytics');
};

