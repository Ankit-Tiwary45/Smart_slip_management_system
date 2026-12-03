import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';

import { getProfile, uploadReport, deleteReport } from '../../api/patients';
import { FiUpload, FiTrash2, FiDownload } from 'react-icons/fi';
import toast from 'react-hot-toast';

const PatientReports = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await getProfile();
      setProfile(response.data.data);
    } catch (error) {
      toast.error('Failed to load reports');
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      await uploadReport(file);
      toast.success('Report uploaded successfully');
      fetchProfile();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to upload report');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleDelete = async (reportId) => {
    if (!window.confirm('Are you sure you want to delete this report?')) return;

    try {
      await deleteReport(reportId);
      toast.success('Report deleted successfully');
      fetchProfile();
    } catch (error) {
      toast.error('Failed to delete report');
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
      <h1 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">My Reports</h1>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Upload New Report
          </h2>
        </div>
        <div className="flex items-center space-x-4">
          <label className="flex items-center space-x-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 cursor-pointer">
            <FiUpload />
            <span>{uploading ? 'Uploading...' : 'Choose File'}</span>
            <input
              type="file"
              onChange={handleFileUpload}
              disabled={uploading}
              className="hidden"
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
            />
          </label>
          <span className="text-sm text-gray-600 dark:text-gray-400">
            Supported formats: PDF, DOC, DOCX, JPG, PNG (Max 10MB)
          </span>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
          Uploaded Reports
        </h2>
        {!profile.reports || profile.reports.length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            No reports uploaded yet
          </div>
        ) : (
          <div className="space-y-4">
            {profile.reports.map((report) => (
              <div
                key={report._id}
                className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg"
              >
                <div className="flex items-center space-x-4">
                  <FiDownload className="text-primary-600" />
                  <div>
                    <a
                      href={report.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:text-primary-700 font-medium"
                    >
                      {report.name}
                    </a>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Uploaded on {new Date(report.uploadedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(report._id)}
                  className="text-red-600 hover:text-red-700 p-2"
                >
                  <FiTrash2 />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientReports;

