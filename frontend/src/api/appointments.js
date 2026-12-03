import axiosInstance from './axios';

// Book an appointment
export const bookAppointment = async (appointmentData) => {
    const response = await axiosInstance.post('/appointments', appointmentData);
    return response.data;
};

// Get doctor appointments
export const getDoctorAppointments = async () => {
    const response = await axiosInstance.get('/appointments/doctor');
    return response.data;
};

// Get patient appointments
export const getPatientAppointments = async () => {
    const response = await axiosInstance.get('/appointments/patient');
    return response.data;
};

// Update appointment status
export const updateAppointmentStatus = async (id, status) => {
    const response = await axiosInstance.put(`/appointments/${id}`, { status });
    return response.data;
};

// Get doctor slots
export const getDoctorSlots = async (doctorId, date) => {
    const response = await axiosInstance.get(`/appointments/slots/${doctorId}?date=${date}`);
    return response.data;
};

// Update doctor availability
export const updateAvailability = async (availabilityData) => {
    const response = await axiosInstance.put('/appointments/availability', availabilityData);
    return response.data;
};
