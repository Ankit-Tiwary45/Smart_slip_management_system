import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

import { getPrescriptions } from '../api/patients';
import { Link } from 'react-router-dom';
import { FiFileText, FiCalendar, FiUser } from 'react-icons/fi';
import toast from 'react-hot-toast';

const PatientDashboard = () => {
  const { user } = useAuth();
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  const fetchPrescriptions = async () => {
    try {
      const response = await getPrescriptions({ page: 1, limit: 5 });
      setPrescriptions(response.data.data);
    } catch (error) {
      toast.error('Failed to load prescriptions');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
        Welcome back, {user?.name || 'Patient'}!
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400">Total Prescriptions</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {prescriptions.length}
              </p>
            </div>
            <FiFileText className="h-8 w-8 text-primary-600" />
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400">Recent Activity</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">Active</p>
            </div>
            <FiCalendar className="h-8 w-8 text-green-600" />
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400">Profile Status</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">Complete</p>
            </div>
            <FiUser className="h-8 w-8 text-blue-600" />
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Recent Prescriptions
          </h2>
          <Link
            to="/patient/prescriptions"
            className="text-primary-600 hover:text-primary-700 text-sm font-medium"
          >
            View All
          </Link>
        </div>
        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : prescriptions.length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            No prescriptions yet
          </div>
        ) : (
          <div className="space-y-4">
            {prescriptions.map((prescription) => (
              <Link
                key={prescription._id}
                to={`/patient/prescriptions/${prescription._id}`}
                className="block p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {prescription.disease}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Dr. {prescription.doctor_id?.name}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                      {new Date(prescription.date).toLocaleDateString()}
                    </p>
                  </div>
                  <span className="text-primary-600">View →</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientDashboard;

