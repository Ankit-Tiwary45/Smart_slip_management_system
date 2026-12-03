import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';

import { getUsers, verifyDoctor, deactivateUser, activateUser } from '../../api/admin';
import { FiSearch, FiCheck, FiX, FiUser } from 'react-icons/fi';
import toast from 'react-hot-toast';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [role, setRole] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchUsers();
  }, [page, role, search]);

  const fetchUsers = async () => {
    try {
      const params = { page, limit: 10, role, search };
      Object.keys(params).forEach((key) => {
        if (params[key] === '') delete params[key];
      });
      const response = await getUsers(params);
      setUsers(response.data.data);
      setTotalPages(response.data.pages);
    } catch (error) {
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (id) => {
    try {
      await verifyDoctor(id);
      toast.success('Doctor verified successfully');
      fetchUsers();
    } catch (error) {
      toast.error('Failed to verify doctor');
    }
  };

  const handleDeactivate = async (id, userRole) => {
    if (!window.confirm('Are you sure you want to deactivate this user?')) return;
    try {
      await deactivateUser(id, userRole);
      toast.success('User deactivated successfully');
      fetchUsers();
    } catch (error) {
      toast.error('Failed to deactivate user');
    }
  };

  const handleActivate = async (id, userRole) => {
    try {
      await activateUser(id, userRole);
      toast.success('User activated successfully');
      fetchUsers();
    } catch (error) {
      toast.error('Failed to activate user');
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">User Management</h1>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Filter by Role
            </label>
            <select
              value={role}
              onChange={(e) => {
                setRole(e.target.value);
                setPage(1);
              }}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="">All Users</option>
              <option value="patient">Patients</option>
              <option value="doctor">Doctors</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Search
            </label>
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search by name or email..."
                className="pl-10 w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:text-white"
              />
            </div>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : users.length === 0 ? (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">No users found</div>
      ) : (
        <>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {users.map((user) => (
                <div
                  key={user._id}
                  className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center space-x-4">
                      <FiUser className="h-10 w-10 text-primary-600" />
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {user.name || user.email}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{user.email}</p>
                        {user.role === 'doctor' && (
                          <div className="mt-2 space-x-2">
                            <span className="text-xs px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded">
                              {user.specialization}
                            </span>
                            {user.isVerified ? (
                              <span className="text-xs px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded">
                                Verified
                              </span>
                            ) : (
                              <span className="text-xs px-2 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 rounded">
                                Pending
                              </span>
                            )}
                          </div>
                        )}
                        <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                          Status:{' '}
                          <span
                            className={
                              user.isActive
                                ? 'text-green-600 dark:text-green-400'
                                : 'text-red-600 dark:text-red-400'
                            }
                          >
                            {user.isActive ? 'Active' : 'Inactive'}
                          </span>
                        </p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      {user.role === 'doctor' && !user.isVerified && (
                        <button
                          onClick={() => handleVerify(user._id)}
                          className="flex items-center space-x-1 bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 text-sm"
                        >
                          <FiCheck />
                          <span>Verify</span>
                        </button>
                      )}
                      {user.isActive ? (
                        <button
                          onClick={() => handleDeactivate(user._id, user.role || 'patient')}
                          className="flex items-center space-x-1 bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 text-sm"
                        >
                          <FiX />
                          <span>Deactivate</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => handleActivate(user._id, user.role || 'patient')}
                          className="flex items-center space-x-1 bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 text-sm"
                        >
                          <FiCheck />
                          <span>Activate</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {totalPages > 1 && (
            <div className="mt-6 flex justify-center space-x-2">
              <button
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
                className="px-4 py-2 border rounded-md disabled:opacity-50"
              >
                Previous
              </button>
              <span className="px-4 py-2">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => setPage(page + 1)}
                disabled={page === totalPages}
                className="px-4 py-2 border rounded-md disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AdminUsers;

