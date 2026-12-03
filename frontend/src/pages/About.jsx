import Navbar from '../components/Navbar';

const About = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-center mb-8 text-gray-900 dark:text-white">
            About Digital Prescription
          </h1>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 space-y-6">
            <p className="text-lg text-gray-700 dark:text-gray-300">
              Digital Prescription & Medical Record System is a comprehensive platform designed to
              digitize and manage medical prescriptions and patient records. Our mission is to make
              healthcare more accessible and efficient for both patients and healthcare providers.
            </p>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Our Mission</h2>
            <p className="text-gray-700 dark:text-gray-300">
              To provide a secure, user-friendly platform that eliminates the need for physical
              prescription papers and medical records, ensuring that patients never lose their
              important health information.
            </p>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Key Features</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              <li>Secure patient registration and authentication</li>
              <li>Digital prescription creation and management</li>
              <li>Complete medical history tracking</li>
              <li>Report and document uploads</li>
              <li>QR code verification for prescriptions</li>
              <li>PDF download functionality</li>
              <li>Role-based access control (Patient, Doctor, Admin)</li>
              <li>Analytics and reporting dashboards</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;

