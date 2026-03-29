import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import Button from '../components/Button';
import { Plus, FileText, ArrowRight, Clock } from 'lucide-react';

const DashboardPage = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await api.get('/applications');
        setApplications(response.data);
      } catch (err) {
        if (err.response?.status === 401) {
          navigate('/');
        }
        console.error('Failed to fetch applications', err);
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, [navigate]);

  const handleStartNew = async () => {
    try {
      const response = await api.post('/applications', { passportType: 'Standard' });
      navigate(`/application/${response.data.application._id}`);
    } catch (err) {
      console.error('Failed to start new application', err);
    }
  };

  const StatusBadge = ({ status }) => {
    const styles = {
      draft: 'bg-slate-100 text-slate-700 border-slate-200',
      submitted: 'bg-blue-50 text-blue-700 border-blue-200',
      approved: 'bg-green-50 text-green-700 border-green-200',
      rejected: 'bg-red-50 text-red-700 border-red-200'
    };
    const activeStyle = styles[status] || styles.draft;
    return (
      <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${activeStyle} capitalize`}>
        {status}
      </span>
    );
  };

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Your Applications</h1>
          <p className="text-slate-500 mt-1">Manage your passport applications and drafts.</p>
        </div>
        <Button onClick={handleStartNew} className="flex items-center gap-2">
          <Plus className="w-4 h-4" /> Start New Application
        </Button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-600"></div>
        </div>
      ) : applications.length === 0 ? (
        <div className="bg-white border text-center border-slate-200 rounded-2xl p-12 shadow-sm">
          <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-medium text-slate-900 mb-2">No applications yet</h3>
          <p className="text-slate-500 max-w-sm mx-auto mb-6">You haven't started any passport applications. Start a new one to begin the process.</p>
          <Button onClick={handleStartNew} variant="outline" className="gap-2">
            <Plus className="w-4 h-4" /> Start New
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {applications.map(app => (
            <div key={app._id} className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <StatusBadge status={app.status || 'draft'} />
                <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded">
                  {app.passportType}
                </span>
              </div>
              
              <div className="mb-6 flex-1">
                <h3 className="font-semibold text-slate-900 mb-1">
                  {app.personalDetails?.firstName ? `${app.personalDetails.firstName} ${app.personalDetails.lastName}` : 'Application Draft'}
                </h3>
                <p className="text-sm text-slate-500 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  Last saved {new Date(app.lastSavedAt || app.createdAt).toLocaleDateString()}
                </p>
              </div>

              <div className="mt-auto pt-4 border-t border-slate-100">
                {app.status === 'draft' ? (
                  <Link to={`/application/${app._id}`} className="text-brand-600 hover:text-brand-700 text-sm font-medium flex items-center justify-between group">
                    Continue Application
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                ) : (
                  <Link to={`/confirmation/${app._id}`} className="text-slate-600 hover:text-slate-900 text-sm font-medium flex items-center justify-between group">
                    View Receipt
                    <FileText className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
