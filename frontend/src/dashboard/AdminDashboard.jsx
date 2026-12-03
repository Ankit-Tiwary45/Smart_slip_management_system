import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

import { getAnalytics } from '../api/admin';
import { FiUsers, FiFileText, FiActivity, FiCheckCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await getAnalytics();
      setAnalytics(response.data.data);
    } catch (error) {
      toast.error('Failed to load analytics');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400">Total Patients</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {analytics?.totalPatients || 0}
              </p>
            </div>
            <FiUsers className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400">Total Doctors</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {analytics?.totalDoctors || 0}
              </p>
            </div>
            <FiUsers className="h-8 w-8 text-green-600" />
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400">Verified Doctors</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {analytics?.verifiedDoctors || 0}
              </p>
            </div>
            <FiCheckCircle className="h-8 w-8 text-primary-600" />
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400">Total Prescriptions</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {analytics?.totalPrescriptions || 0}
              </p>
            </div>
            <FiFileText className="h-8 w-8 text-purple-600" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
            Active Users
          </h2>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Active Patients</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {analytics?.activePatients || 0}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Active Doctors</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {analytics?.activeDoctors || 0}
              </span>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
            Recent Registrations (30 days)
          </h2>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">New Patients</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {analytics?.recentRegistrations?.patients || 0}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">New Doctors</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {analytics?.recentRegistrations?.doctors || 0}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
          This Month's Activity
        </h2>
        <div className="flex items-center space-x-4">
          <FiActivity className="h-8 w-8 text-primary-600" />
          <div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {analytics?.prescriptionsThisMonth || 0}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Prescriptions created this month
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

