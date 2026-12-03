import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getAnalytics } from '../../api/doctors';
import { FiUsers, FiFileText, FiActivity, FiCalendar } from 'react-icons/fi';
import toast from 'react-hot-toast';

const DoctorAnalytics = () => {
  const [stats, setStats] = useState({
    totalPatients: 0,
    totalPrescriptions: 0,
    pendingAppointments: 0,
    todayAppointments: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await getAnalytics();
      if (response.data && response.data.data) {
        setStats(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching analytics:', error);
      toast.error('Failed to load analytics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 p-8">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Analytics</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Total Patients</h3>
            <FiUsers className="h-8 w-8 text-blue-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {stats.totalPatients}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">
              Total Prescriptions
            </h3>
            <FiFileText className="h-8 w-8 text-green-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {stats.totalPrescriptions}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">
              Pending Appointments
            </h3>
            <FiCalendar className="h-8 w-8 text-yellow-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {stats.pendingAppointments || 0}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">
              Today's Appointments
            </h3>
            <FiActivity className="h-8 w-8 text-purple-500" />
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {stats.todayAppointments || 0}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
            Recent Activity
          </h3>
          <div className="space-y-4">
            {/* Placeholder for recent activity list */}
            <p className="text-gray-500 dark:text-gray-400">No recent activity to show.</p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
            Upcoming Appointments
          </h3>
          <div className="space-y-4">
            {/* Placeholder for upcoming appointments list */}
            <p className="text-gray-500 dark:text-gray-400">No upcoming appointments.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorAnalytics;
