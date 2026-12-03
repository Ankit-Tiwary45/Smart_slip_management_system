import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import {
    getDoctorAppointments,
    updateAppointmentStatus,
    updateAvailability,
} from '../../api/appointments';
import { FaCheck, FaTimes, FaClock, FaCalendarAlt } from 'react-icons/fa';

const DoctorAppointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [availability, setAvailability] = useState({
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        timeStart: '09:00',
        timeEnd: '17:00',
        lunchStart: '13:00',
        lunchEnd: '14:00',
    });
    const [showSettings, setShowSettings] = useState(false);

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const res = await getDoctorAppointments();
            setAppointments(res.data);
        } catch (error) {
            toast.error('Failed to fetch appointments');
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (id, status) => {
        try {
            await updateAppointmentStatus(id, status);
            toast.success(`Appointment ${status}`);
            fetchAppointments();
        } catch (error) {
            toast.error('Failed to update status');
        }
    };

    const handleAvailabilityUpdate = async (e) => {
        e.preventDefault();
        try {
            await updateAvailability(availability);
            toast.success('Availability updated');
            setShowSettings(false);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update availability');
        }
    };

    const daysOfWeek = [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
    ];

    const handleDayToggle = (day) => {
        const newDays = availability.days.includes(day)
            ? availability.days.filter((d) => d !== day)
            : [...availability.days, day];
        setAvailability({ ...availability, days: newDays });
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
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">Appointments</h2>
                <button
                    onClick={() => setShowSettings(!showSettings)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                    {showSettings ? 'Hide Settings' : 'Availability Settings'}
                </button>
            </div>

            {showSettings && (
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 animate-fade-in-down">
                    <h3 className="text-lg font-semibold mb-4">Availability Settings</h3>
                    <form onSubmit={handleAvailabilityUpdate} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Working Days
                            </label>
                            <div className="flex flex-wrap gap-2">
                                {daysOfWeek.map((day) => (
                                    <button
                                        key={day}
                                        type="button"
                                        onClick={() => handleDayToggle(day)}
                                        className={`px-3 py-1 rounded-full text-sm ${availability.days.includes(day)
                                            ? 'bg-blue-100 text-blue-700 border-blue-200'
                                            : 'bg-gray-100 text-gray-600 border-gray-200'
                                            } border transition-colors`}
                                    >
                                        {day}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Start Time
                                </label>
                                <input
                                    type="time"
                                    value={availability.timeStart}
                                    onChange={(e) =>
                                        setAvailability({ ...availability, timeStart: e.target.value })
                                    }
                                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    End Time
                                </label>
                                <input
                                    type="time"
                                    value={availability.timeEnd}
                                    onChange={(e) =>
                                        setAvailability({ ...availability, timeEnd: e.target.value })
                                    }
                                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Lunch Start
                                </label>
                                <input
                                    type="time"
                                    value={availability.lunchStart}
                                    onChange={(e) =>
                                        setAvailability({ ...availability, lunchStart: e.target.value })
                                    }
                                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Lunch End
                                </label>
                                <input
                                    type="time"
                                    value={availability.lunchEnd}
                                    onChange={(e) =>
                                        setAvailability({ ...availability, lunchEnd: e.target.value })
                                    }
                                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <button
                                type="submit"
                                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
                            >
                                Save Settings
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="p-4 font-semibold text-gray-600">Patient</th>
                                <th className="p-4 font-semibold text-gray-600">Date & Time</th>
                                <th className="p-4 font-semibold text-gray-600">Reason</th>
                                <th className="p-4 font-semibold text-gray-600">Status</th>
                                <th className="p-4 font-semibold text-gray-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {appointments.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="p-8 text-center text-gray-500">
                                        No appointments found
                                    </td>
                                </tr>
                            ) : (
                                appointments.map((appt) => (
                                    <tr key={appt._id} className="hover:bg-gray-50 transition-colors">
                                        <td className="p-4">
                                            <div className="font-medium text-gray-900">
                                                {appt.patient?.name}
                                            </div>
                                            <div className="text-sm text-gray-500">
                                                {appt.patient?.age} yrs, {appt.patient?.gender}
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-2 text-gray-700">
                                                <FaCalendarAlt className="text-gray-400" />
                                                {new Date(appt.date).toLocaleDateString()}
                                            </div>
                                            <div className="flex items-center gap-2 text-gray-500 text-sm mt-1">
                                                <FaClock className="text-gray-400" />
                                                {appt.timeSlot}
                                            </div>
                                        </td>
                                        <td className="p-4 text-gray-700">{appt.reason}</td>
                                        <td className="p-4">
                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-medium ${appt.status === 'approved'
                                                    ? 'bg-green-100 text-green-700'
                                                    : appt.status === 'rejected'
                                                        ? 'bg-red-100 text-red-700'
                                                        : appt.status === 'completed'
                                                            ? 'bg-blue-100 text-blue-700'
                                                            : 'bg-yellow-100 text-yellow-700'
                                                    }`}
                                            >
                                                {appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            {appt.status === 'pending' && (
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => handleStatusUpdate(appt._id, 'approved')}
                                                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                                        title="Approve"
                                                    >
                                                        <FaCheck />
                                                    </button>
                                                    <button
                                                        onClick={() => handleStatusUpdate(appt._id, 'rejected')}
                                                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                        title="Reject"
                                                    >
                                                        <FaTimes />
                                                    </button>
                                                </div>
                                            )}
                                            {appt.status === 'approved' && (
                                                <button
                                                    onClick={() => handleStatusUpdate(appt._id, 'completed')}
                                                    className="text-sm text-blue-600 hover:underline"
                                                >
                                                    Mark Completed
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default DoctorAppointments;
