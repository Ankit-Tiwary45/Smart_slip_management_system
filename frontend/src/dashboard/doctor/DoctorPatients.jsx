import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';

import { getPatients } from '../../api/doctors';
import { Link, useLocation } from 'react-router-dom';
import { FiSearch, FiUser } from 'react-icons/fi';
import toast from 'react-hot-toast';

const DoctorPatients = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const location = useLocation();

  const isMyPatients = location.pathname === '/doctor/my-patients';

  useEffect(() => {
    fetchPatients();
  }, [page, search, location.pathname]);

  const fetchPatients = async () => {
    try {
      const params = {
        page,
        limit: 10,
        search,
        filter: isMyPatients ? 'my' : undefined
      };
      const response = await getPatients(params);
      setPatients(response.data.data);
      setTotalPages(response.data.pages);
    } catch (error) {
      toast.error('Failed to load patients');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
        {isMyPatients ? 'My Patients' : 'All Patients'}
      </h1>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search patients by name or email..."
            className="pl-10 w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:text-white"
          />
        </div>
      </div>

      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : patients.length === 0 ? (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">No patients found</div>
      ) : (
        <>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {patients.map((patient) => (
                <Link
                  key={patient._id}
                  to={`/doctor/patients/${patient._id}/history`}
                  className="block p-6 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center space-x-4">
                      <FiUser className="h-10 w-10 text-primary-600" />
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {patient.name}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{patient.email}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-500">
                          Age: {patient.age} | Gender: {patient.gender}
                          {patient.blood_group && ` | Blood Group: ${patient.blood_group}`}
                        </p>
                      </div>
                    </div>
                    <span className="text-primary-600">View History →</span>
                  </div>
                </Link>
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

export default DoctorPatients;

