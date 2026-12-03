import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

import { getAnalytics } from '../api/doctors';
import { Link } from 'react-router-dom';
import { FiUsers, FiFileText, FiActivity, FiPlus } from 'react-icons/fi';
import toast from 'react-hot-toast';

const DoctorDashboard = () => {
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
        Welcome, Dr. {user?.name || 'Doctor'}!
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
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
              <p className="text-gray-600 dark:text-gray-400">Total Prescriptions</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {analytics?.totalPrescriptions || 0}
              </p>
            </div>
            <FiFileText className="h-8 w-8 text-green-600" />
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400">This Month</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {analytics?.prescriptionsThisMonth || 0}
              </p>
            </div>
            <FiActivity className="h-8 w-8 text-primary-600" />
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Quick Actions</h2>
        </div>
        <div className="flex space-x-4">
          <Link
            to="/doctor/prescriptions/create"
            className="flex items-center space-x-2 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700"
          >
            <FiPlus />
            <span>Create Prescription</span>
          </Link>
          <Link
            to="/doctor/patients"
            className="flex items-center space-x-2 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white px-6 py-3 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
          >
            <FiUsers />
            <span>View Patients</span>
          </Link>
        </div>
      </div>

      {analytics?.recentPrescriptions && analytics.recentPrescriptions.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Recent Prescriptions
            </h2>
            <Link
              to="/doctor/prescriptions"
              className="text-primary-600 hover:text-primary-700 text-sm font-medium"
            >
              View All
            </Link>
          </div>
          <div className="space-y-4">
            {analytics.recentPrescriptions.map((prescription) => (
              <div
                key={prescription._id}
                className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {prescription.disease}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Patient: {prescription.patient_id?.name}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                      {new Date(prescription.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorDashboard;

