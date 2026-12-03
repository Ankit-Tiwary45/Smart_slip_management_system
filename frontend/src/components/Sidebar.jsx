import { Link, useLocation } from 'react-router-dom';
import {
  FiHome,
  FiUser,
  FiFileText,
  FiUsers,
  FiBarChart2,
  FiSettings,
  FiActivity,
  FiCalendar,
  FiClock,
} from 'react-icons/fi';

const Sidebar = ({ role }) => {
  const location = useLocation();

  const patientLinks = [
    { path: '/patient/dashboard', label: 'Dashboard', icon: FiHome },
    { path: '/patient/profile', label: 'Profile', icon: FiUser },
    { path: '/patient/book-appointment', label: 'Book Appointment', icon: FiCalendar },
    { path: '/patient/appointments', label: 'My Appointments', icon: FiClock },
    { path: '/patient/prescriptions', label: 'Prescriptions', icon: FiFileText },
    { path: '/patient/reports', label: 'Reports', icon: FiActivity },
  ];

  const doctorLinks = [
    { path: '/doctor/dashboard', label: 'Dashboard', icon: FiHome },
    { path: '/doctor/profile', label: 'Profile', icon: FiUser },
    { path: '/doctor/appointments', label: 'Appointments', icon: FiCalendar },
    { path: '/doctor/patients', label: 'Patients', icon: FiUsers },
    { path: '/doctor/my-patients', label: 'My Patients', icon: FiUser },
    { path: '/doctor/prescriptions', label: 'Prescriptions', icon: FiFileText },
    { path: '/doctor/analytics', label: 'Analytics', icon: FiBarChart2 },
  ];

  const adminLinks = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: FiHome },
    { path: '/admin/users', label: 'Users', icon: FiUsers },
    { path: '/admin/analytics', label: 'Analytics', icon: FiBarChart2 },
  ];

  const links =
    role === 'patient'
      ? patientLinks
      : role === 'doctor'
        ? doctorLinks
        : adminLinks;

  return (
    <div className="hidden md:block bg-white dark:bg-gray-800 w-64 min-h-screen shadow-lg">
      <div className="p-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
          {role === 'patient'
            ? 'Patient Portal'
            : role === 'doctor'
              ? 'Doctor Portal'
              : 'Admin Portal'}
        </h2>
        <nav className="space-y-2">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{link.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;

