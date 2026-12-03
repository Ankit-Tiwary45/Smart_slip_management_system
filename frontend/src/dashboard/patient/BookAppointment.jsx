import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import axiosInstance from '../../api/axios';
import { getDoctorSlots, bookAppointment } from '../../api/appointments';
import { FaUserMd, FaHospital, FaCalendarAlt, FaClock } from 'react-icons/fa';

const BookAppointment = () => {
    const navigate = useNavigate();
    const [doctors, setDoctors] = useState([]);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [date, setDate] = useState('');
    const [slots, setSlots] = useState([]);
    const [selectedSlot, setSelectedSlot] = useState('');
    const [reason, setReason] = useState('');
    const [loading, setLoading] = useState(false);
    const [fetchingSlots, setFetchingSlots] = useState(false);

    useEffect(() => {
        fetchDoctors();
    }, []);

    useEffect(() => {
        if (selectedDoctor && date) {
            fetchSlots();
        }
    }, [selectedDoctor, date]);

    const fetchDoctors = async () => {
        try {
            const res = await axiosInstance.get('/doctors');
            setDoctors(res.data.data);
        } catch (error) {
            if (error.response && error.response.status === 401) {
                toast.error('Session expired. Please login again.');
                navigate('/login');
            } else {
                toast.error('Failed to fetch doctors');
            }
        }
    };

    const fetchSlots = async () => {
        setFetchingSlots(true);
        try {
            const res = await getDoctorSlots(selectedDoctor._id, date);
            setSlots(res.data);
        } catch (error) {
            toast.error('Failed to fetch slots');
        } finally {
            setFetchingSlots(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedDoctor || !date || !selectedSlot || !reason) {
            toast.error('Please fill in all fields');
            return;
        }

        setLoading(true);
        try {
            await bookAppointment({
                doctorId: selectedDoctor._id,
                date,
                timeSlot: selectedSlot,
                reason,
            });
            toast.success('Appointment request sent successfully');
            navigate('/dashboard/patient/appointments');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to book appointment');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-2xl font-bold text-gray-800">Book an Appointment</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Doctor Selection */}
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-700">1. Select a Doctor</h3>
                    <div className="relative">
                        <select
                            value={selectedDoctor?._id || ''}
                            onChange={(e) => {
                                const doctor = doctors.find((d) => d._id === e.target.value);
                                setSelectedDoctor(doctor);
                                setSlots([]);
                                setSelectedSlot('');
                            }}
                            className="w-full p-3 border rounded-xl appearance-none focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                        >
                            <option value="">-- Choose a Doctor --</option>
                            {doctors.map((doctor) => (
                                <option key={doctor._id} value={doctor._id}>
                                    {doctor.name} - {doctor.specialization} ({doctor.hospital})
                                </option>
                            ))}
                        </select>
                        <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                            </svg>
                        </div>
                    </div>

                    {selectedDoctor && (
                        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 mt-4">
                            <div className="flex items-start gap-4">
                                <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                                    <FaUserMd size={24} />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-900">{selectedDoctor.name}</h4>
                                    <p className="text-blue-600 text-sm">{selectedDoctor.specialization}</p>
                                    <div className="flex items-center gap-2 text-gray-500 text-sm mt-2">
                                        <FaHospital />
                                        <span>{selectedDoctor.hospital}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Booking Form */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="text-lg font-semibold text-gray-700 mb-4">
                            2. Appointment Details
                        </h3>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Date
                                </label>
                                <input
                                    type="date"
                                    min={new Date().toISOString().split('T')[0]}
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    disabled={!selectedDoctor}
                                />
                            </div>

                            {selectedDoctor && date && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Available Slots
                                    </label>
                                    {fetchingSlots ? (
                                        <div className="text-center py-4 text-gray-500">Loading slots...</div>
                                    ) : slots.length > 0 ? (
                                        <div className="grid grid-cols-3 gap-2">
                                            {slots.map((slot) => (
                                                <button
                                                    key={slot}
                                                    type="button"
                                                    onClick={() => setSelectedSlot(slot)}
                                                    className={`py-2 px-3 text-sm rounded-lg border transition-colors ${selectedSlot === slot
                                                        ? 'bg-blue-600 text-white border-blue-600'
                                                        : 'bg-white text-gray-700 border-gray-200 hover:border-blue-400'
                                                        }`}
                                                >
                                                    {slot}
                                                </button>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-4 text-gray-500 bg-gray-50 rounded-lg">
                                            No slots available for this date
                                        </div>
                                    )}
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Reason for Visit
                                </label>
                                <textarea
                                    value={reason}
                                    onChange={(e) => setReason(e.target.value)}
                                    rows="3"
                                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    placeholder="Briefly describe your symptoms or reason for visit..."
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={loading || !selectedDoctor || !date || !selectedSlot || !reason}
                                className={`w-full py-3 rounded-lg font-semibold text-white transition-colors ${loading || !selectedDoctor || !date || !selectedSlot || !reason
                                    ? 'bg-gray-300 cursor-not-allowed'
                                    : 'bg-blue-600 hover:bg-blue-700'
                                    }`}
                            >
                                {loading ? 'Booking...' : 'Confirm Booking'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookAppointment;
