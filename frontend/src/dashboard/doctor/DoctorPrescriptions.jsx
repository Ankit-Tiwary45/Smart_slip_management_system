import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getPrescriptions } from '../../api/doctors';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const DoctorPrescriptions = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchPrescriptions();
  }, [page]);

  const fetchPrescriptions = async () => {
    try {
      const response = await getPrescriptions({ page, limit: 10 });
      setPrescriptions(response.data.data);
      setTotalPages(response.data.pages);
    } catch (error) {
      toast.error('Failed to load prescriptions');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Prescriptions</h1>
        <Link
          to="/doctor/prescriptions/create"
          className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700"
        >
          Create New
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : prescriptions.length === 0 ? (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          No prescriptions found
        </div>
      ) : (
        <>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {prescriptions.map((prescription) => (
                <div key={prescription._id} className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {prescription.patient_id.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {prescription.disease}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                        Date: {new Date(prescription.date).toLocaleDateString()}
                      </p>
                    </div>
                    <Link
                      to={`/doctor/patients/${prescription.patient_id._id}/history`}
                      className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                    >
                      View Patient History →
                    </Link>
                  </div>
                  {prescription.medicines && prescription.medicines.length > 0 && (
                    <div className="mt-4">
                      <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Medicines:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {prescription.medicines.map((medicine, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-200 text-xs rounded"
                          >
                            {medicine.name} - {medicine.dosage}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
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

export default DoctorPrescriptions;
