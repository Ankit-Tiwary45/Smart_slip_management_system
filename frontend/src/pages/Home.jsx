import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { FiShield, FiFileText, FiUsers, FiActivity } from 'react-icons/fi';

const Home = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Digital Prescription & Medical Record System
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Never lose your medical records. Access your complete health history anytime, anywhere.
            </p>
            <div className="flex justify-center space-x-4 flex-wrap gap-4">
              <Link
                to="/signup"
                className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
              >
                Sign Up as Patient
              </Link>
              <Link
                to="/signup-doctor"
                className="bg-primary-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-400 transition border-2 border-transparent"
              >
                Sign Up as Doctor
              </Link>
              <Link
                to="/about"
                className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition"
              >
                Learn More
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
              Why Choose Digital Prescription?
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center p-6 rounded-lg bg-gray-50 dark:bg-gray-800">
                <FiShield className="h-12 w-12 mx-auto mb-4 text-primary-600" />
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                  Secure & Private
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Your medical records are encrypted and secure. Only you and authorized doctors can access them.
                </p>
              </div>
              <div className="text-center p-6 rounded-lg bg-gray-50 dark:bg-gray-800">
                <FiFileText className="h-12 w-12 mx-auto mb-4 text-primary-600" />
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                  Complete History
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Access all your prescriptions, reports, and medical history in one place.
                </p>
              </div>
              <div className="text-center p-6 rounded-lg bg-gray-50 dark:bg-gray-800">
                <FiUsers className="h-12 w-12 mx-auto mb-4 text-primary-600" />
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                  Easy Sharing
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Share your medical records with new doctors instantly. No more lost documents.
                </p>
              </div>
              <div className="text-center p-6 rounded-lg bg-gray-50 dark:bg-gray-800">
                <FiActivity className="h-12 w-12 mx-auto mb-4 text-primary-600" />
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                  Track Health
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Monitor your health trends and medication history over time.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-xl mb-8 text-primary-100">
              Join thousands of patients and doctors using Digital Prescription
            </p>
            <Link
              to="/signup"
              className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition inline-block"
            >
              Sign Up Now
            </Link>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;

