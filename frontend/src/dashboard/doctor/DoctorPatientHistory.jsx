import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

import { getPatientHistory } from '../../api/doctors';
import toast from 'react-hot-toast';

const DoctorPatientHistory = () => {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, [id]);

  const fetchHistory = async () => {
    try {
      const response = await getPatientHistory(id);
      setPatient(response.data.patient);
      setPrescriptions(response.data.prescriptions);
    } catch (error) {
      toast.error('Failed to load patient history');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 p-8">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <Link
          to="/doctor/patients"
          className="text-primary-600 hover:text-primary-700 text-sm font-medium"
        >
          ← Back to Patients
        </Link>
      </div>

      {patient && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
            Patient Information
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Name</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">{patient.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">{patient.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Age</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">{patient.age}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Gender</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">{patient.gender}</p>
            </div>
            {patient.blood_group && (
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Blood Group</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  {patient.blood_group}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
          Prescription History
        </h2>
        {prescriptions.length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            No prescriptions found
          </div>
        ) : (
          <div className="space-y-4">
            {prescriptions.map((prescription) => (
              <div
                key={prescription._id}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {prescription.disease}
                  </h3>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {new Date(prescription.date).toLocaleDateString()}
                  </span>
                </div>
                {prescription.doctor_id && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    Prescribed by: Dr. {prescription.doctor_id.name} -{' '}
                    {prescription.doctor_id.specialization}
                  </p>
                )}
                {prescription.notes && (
                  <p className="text-sm text-gray-700 dark:text-gray-300 mt-2">
                    {prescription.notes}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorPatientHistory;

