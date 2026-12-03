import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { getPatientAppointments } from '../../api/appointments';
import { FaUserMd, FaCalendarAlt, FaClock, FaMapMarkerAlt } from 'react-icons/fa';

const MyAppointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const res = await getPatientAppointments();
            setAppointments(res.data);
        } catch (error) {
            toast.error('Failed to fetch appointments');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">My Appointments</h2>

            <div className="grid gap-6">
                {appointments.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-100">
                        <p className="text-gray-500 text-lg">No appointments found</p>
                    </div>
                ) : (
                    appointments.map((appt) => (
                        <div
                            key={appt._id}
                            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between gap-6 hover:shadow-md transition-shadow"
                        >
                            <div className="flex items-start gap-4">
                                <div className="bg-blue-50 p-4 rounded-full text-blue-600">
                                    <FaUserMd size={24} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        Dr. {appt.doctor?.name}
                                    </h3>
                                    <p className="text-blue-600">{appt.doctor?.specialization}</p>
                                    <div className="flex items-center gap-2 text-gray-500 text-sm mt-2">
                                        <FaMapMarkerAlt />
                                        <span>{appt.doctor?.hospital}</span>
                                    </div>
                                    <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                                        <p className="text-sm text-gray-600 font-medium">Reason:</p>
                                        <p className="text-gray-700 text-sm mt-1">{appt.reason}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col items-end justify-between gap-4 min-w-[200px]">
                                <div className="text-right">
                                    <div className="flex items-center justify-end gap-2 text-gray-700 font-medium">
                                        <FaCalendarAlt className="text-blue-500" />
                                        {new Date(appt.date).toLocaleDateString()}
                                    </div>
                                    <div className="flex items-center justify-end gap-2 text-gray-500 mt-1">
                                        <FaClock className="text-blue-500" />
                                        {appt.timeSlot}
                                    </div>
                                </div>

                                <div
                                    className={`px-4 py-2 rounded-full text-sm font-semibold ${appt.status === 'approved'
                                            ? 'bg-green-100 text-green-700'
                                            : appt.status === 'rejected'
                                                ? 'bg-red-100 text-red-700'
                                                : appt.status === 'completed'
                                                    ? 'bg-blue-100 text-blue-700'
                                                    : 'bg-yellow-100 text-yellow-700'
                                        }`}
                                >
                                    {appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default MyAppointments;
