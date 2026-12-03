import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiLogOut, FiUser, FiMenu } from 'react-icons/fi';
import { useState } from 'react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardPath = () => {
    if (user?.role === 'patient') return '/patient/dashboard';
    if (user?.role === 'doctor') return '/doctor/dashboard';
    if (user?.role === 'admin') return '/admin/dashboard';
    return '/';
  };

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-primary-600">💊</span>
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                Digital Prescription
              </span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/"
              className="text-gray-700 dark:text-gray-300 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="text-gray-700 dark:text-gray-300 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="text-gray-700 dark:text-gray-300 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium"
            >
              Contact
            </Link>

            {user ? (
              <>
                <Link
                  to={getDashboardPath()}
                  className="text-gray-700 dark:text-gray-300 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Dashboard
                </Link>
                <div className="flex items-center space-x-2">
                  <FiUser className="text-gray-700 dark:text-gray-300" />
                  <span className="text-gray-700 dark:text-gray-300 text-sm">
                    {user.name || user.email}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 text-red-600 hover:text-red-700 px-3 py-2 rounded-md text-sm font-medium"
                >
                  <FiLogOut />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-700 dark:text-gray-300 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-primary-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-700"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 dark:text-gray-300"
            >
              <FiMenu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              to="/"
              className="block text-gray-700 dark:text-gray-300 hover:text-primary-600 px-3 py-2 rounded-md text-base font-medium"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="block text-gray-700 dark:text-gray-300 hover:text-primary-600 px-3 py-2 rounded-md text-base font-medium"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="block text-gray-700 dark:text-gray-300 hover:text-primary-600 px-3 py-2 rounded-md text-base font-medium"
            >
              Contact
            </Link>
            {user ? (
              <>
                <Link
                  to={getDashboardPath()}
                  className="block text-gray-700 dark:text-gray-300 hover:text-primary-600 px-3 py-2 rounded-md text-base font-medium"
                >
                  Dashboard
                </Link>
                {/* Mobile Dashboard Links */}
                {user.role === 'patient' && (
                  <>
                    <Link to="/patient/profile" className="block text-gray-600 dark:text-gray-400 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium pl-6">Profile</Link>
                    <Link to="/patient/prescriptions" className="block text-gray-600 dark:text-gray-400 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium pl-6">Prescriptions</Link>
                    <Link to="/patient/reports" className="block text-gray-600 dark:text-gray-400 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium pl-6">Reports</Link>
                  </>
                )}
                {user.role === 'doctor' && (
                  <>
                    <Link to="/doctor/profile" className="block text-gray-600 dark:text-gray-400 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium pl-6">Profile</Link>
                    <Link to="/doctor/patients" className="block text-gray-600 dark:text-gray-400 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium pl-6">Patients</Link>
                    <Link to="/doctor/my-patients" className="block text-gray-600 dark:text-gray-400 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium pl-6">My Patients</Link>
                    <Link to="/doctor/prescriptions" className="block text-gray-600 dark:text-gray-400 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium pl-6">Prescriptions</Link>
                    <Link to="/doctor/analytics" className="block text-gray-600 dark:text-gray-400 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium pl-6">Analytics</Link>
                  </>
                )}
                {user.role === 'admin' && (
                  <>
                    <Link to="/admin/users" className="block text-gray-600 dark:text-gray-400 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium pl-6">Users</Link>
                    <Link to="/admin/analytics" className="block text-gray-600 dark:text-gray-400 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium pl-6">Analytics</Link>
                  </>
                )}
                <button
                  onClick={handleLogout}
                  className="block w-full text-left text-red-600 hover:text-red-700 px-3 py-2 rounded-md text-base font-medium"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block text-gray-700 dark:text-gray-300 hover:text-primary-600 px-3 py-2 rounded-md text-base font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="block bg-primary-600 text-white px-3 py-2 rounded-md text-base font-medium hover:bg-primary-700"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

