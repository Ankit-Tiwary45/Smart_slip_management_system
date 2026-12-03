import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

import { getPrescription } from '../../api/patients';
import { downloadPrescription } from '../../api/prescriptions';
import { FiDownload, FiCalendar, FiUser, FiFileText } from 'react-icons/fi';
// QR Code display - using prescription QR code URL if available
import toast from 'react-hot-toast';

const PatientPrescriptionDetail = () => {
  const { id } = useParams();
  const [prescription, setPrescription] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPrescription();
  }, [id]);

  const fetchPrescription = async () => {
    try {
      const response = await getPrescription(id);
      setPrescription(response.data.data);
    } catch (error) {
      toast.error('Failed to load prescription');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    try {
      const response = await downloadPrescription(id);
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `prescription-${id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success('Prescription downloaded successfully');
    } catch (error) {
      toast.error('Failed to download prescription');
    }
  };

  if (loading) {
    return (
      <div className="flex-1 p-8">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (!prescription) {
    return (
      <div className="flex-1 p-8">
        <div className="text-center">Prescription not found</div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <Link
          to="/patient/prescriptions"
          className="text-primary-600 hover:text-primary-700 text-sm font-medium"
        >
          ← Back to Prescriptions
        </Link>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {prescription.disease}
            </h1>
            <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-center">
                <FiCalendar className="mr-2" />
                {new Date(prescription.date).toLocaleDateString()}
              </div>
              <div className="flex items-center">
                <FiUser className="mr-2" />
                Dr. {prescription.doctor_id?.name}
              </div>
            </div>
          </div>
          <button
            onClick={handleDownload}
            className="flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
          >
            <FiDownload />
            <span>Download PDF</span>
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
              Doctor Information
            </h2>
            <div className="space-y-2 text-gray-700 dark:text-gray-300">
              <p>
                <span className="font-medium">Name:</span> Dr. {prescription.doctor_id?.name}
              </p>
              <p>
                <span className="font-medium">Specialization:</span>{' '}
                {prescription.doctor_id?.specialization}
              </p>
              <p>
                <span className="font-medium">Hospital:</span> {prescription.doctor_id?.hospital}
              </p>
              {prescription.doctor_id?.license_id && (
                <p>
                  <span className="font-medium">License ID:</span>{' '}
                  {prescription.doctor_id?.license_id}
                </p>
              )}
            </div>
          </div>

          {prescription.qrCode && (
            <div>
              <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
                QR Code
              </h2>
              <div className="flex justify-center">
                <img src={prescription.qrCode} alt="Prescription QR Code" className="w-48 h-48" />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
          <FiFileText className="inline mr-2" />
          Medicines
        </h2>
        <div className="space-y-4">
          {prescription.medicines.map((medicine, index) => (
            <div
              key={index}
              className="border-l-4 border-primary-600 pl-4 py-2 bg-gray-50 dark:bg-gray-700 rounded"
            >
              <h3 className="font-semibold text-gray-900 dark:text-white">{medicine.name}</h3>
              <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                <p>
                  <span className="font-medium">Dosage:</span> {medicine.dosage}
                </p>
                <p>
                  <span className="font-medium">Frequency:</span> {medicine.frequency}
                </p>
                <p>
                  <span className="font-medium">Duration:</span> {medicine.duration}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {prescription.notes && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
            Doctor Notes
          </h2>
          <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
            {prescription.notes}
          </p>
        </div>
      )}

      {prescription.attachments && prescription.attachments.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mt-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
            Attachments
          </h2>
          <div className="space-y-2">
            {prescription.attachments.map((attachment, index) => (
              <a
                key={index}
                href={attachment.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-primary-600 hover:text-primary-700"
              >
                {attachment.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientPrescriptionDetail;

