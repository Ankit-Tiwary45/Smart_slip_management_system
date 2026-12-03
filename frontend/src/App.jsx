import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './utils/ProtectedRoute';
import DashboardLayout from './components/DashboardLayout';

// Public Pages
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Signup from './pages/Signup';
import DoctorSignup from './pages/DoctorSignup';

// Patient Pages
import PatientDashboard from './dashboard/PatientDashboard';
import PatientProfile from './dashboard/patient/PatientProfile';
import PatientPrescriptions from './dashboard/patient/PatientPrescriptions';
import PatientPrescriptionDetail from './dashboard/patient/PatientPrescriptionDetail';
import PatientReports from './dashboard/patient/PatientReports';
import BookAppointment from './dashboard/patient/BookAppointment';
import MyAppointments from './dashboard/patient/MyAppointments';

// Doctor Pages
import DoctorDashboard from './dashboard/DoctorDashboard';
import DoctorProfile from './dashboard/doctor/DoctorProfile';
import DoctorPatients from './dashboard/doctor/DoctorPatients';
import DoctorPatientHistory from './dashboard/doctor/DoctorPatientHistory';
import CreatePrescription from './dashboard/doctor/CreatePrescription';
import DoctorPrescriptions from './dashboard/doctor/DoctorPrescriptions';
import DoctorAnalytics from './dashboard/doctor/DoctorAnalytics';
import DoctorAppointments from './dashboard/doctor/DoctorAppointments';

// Admin Pages
import AdminDashboard from './dashboard/AdminDashboard';
import AdminUsers from './dashboard/admin/AdminUsers';
import AdminAnalytics from './dashboard/admin/AdminAnalytics';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/signup-doctor" element={<DoctorSignup />} />

            {/* Patient Routes */}
            <Route
              path="/patient"
              element={
                <ProtectedRoute allowedRoles={['patient']}>
                  <DashboardLayout role="patient" />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<PatientDashboard />} />
              <Route path="profile" element={<PatientProfile />} />
              <Route path="prescriptions" element={<PatientPrescriptions />} />
              <Route path="prescriptions/:id" element={<PatientPrescriptionDetail />} />
              <Route path="reports" element={<PatientReports />} />
              <Route path="book-appointment" element={<BookAppointment />} />
              <Route path="appointments" element={<MyAppointments />} />
            </Route>

            {/* Doctor Routes */}
            <Route
              path="/doctor"
              element={
                <ProtectedRoute allowedRoles={['doctor']}>
                  <DashboardLayout role="doctor" />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<DoctorDashboard />} />
              <Route path="profile" element={<DoctorProfile />} />
              <Route path="patients" element={<DoctorPatients />} />
              <Route path="my-patients" element={<DoctorPatients />} />
              <Route path="patients/:id/history" element={<DoctorPatientHistory />} />
              <Route path="prescriptions/create" element={<CreatePrescription />} />
              <Route path="prescriptions" element={<DoctorPrescriptions />} />
              <Route path="analytics" element={<DoctorAnalytics />} />
              <Route path="appointments" element={<DoctorAppointments />} />
            </Route>

            {/* Admin Routes */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <DashboardLayout role="admin" />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="analytics" element={<AdminAnalytics />} />
            </Route>
          </Routes>
          <Toaster position="top-right" />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;

