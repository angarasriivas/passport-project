import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Dashboard = ({ user }) => {
  const [applications, setApplications] = useState([]);
  const [status, setStatus] = useState('Loading...');
  const navigate = useNavigate();

  useEffect(() => {
    const fetch = async () => {
      try {
        const token = localStorage.getItem('passportAppToken');
        const { data } = await axios.get('http://localhost:5000/api/applications', { headers: { Authorization: `Bearer ${token}` } });
        setApplications(data);
        setStatus('All synced');
      } catch (err) {
        setStatus('Failed to fetch applications');
      }
    };
    fetch();
  }, []);

  const signout = () => {
    localStorage.removeItem('passportAppToken');
    localStorage.removeItem('passportAppUser');
    navigate('/login');
  };

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Welcome back, {user?.name}</p>
      <button onClick={signout}>Sign out</button>
      <div style={{ margin: '20px 0' }}>
        <Link to="/app/form" style={{ marginRight: '12px' }}>Start Application</Link>
        <Link to="/app/upload" style={{ marginRight: '12px' }}>Document Upload</Link>
        <Link to="/app/appointment">Book Appointment</Link>
      </div>
      <p>{status}</p>
      <h3>Your applications</h3>
      <ul>
        {applications.map((app) => (
          <li key={app._id}>{app.passportType} - {app.status} (submitted {new Date(app.submittedAt).toLocaleString()})</li>
        ))}
      </ul>
      <p>Last sync: {new Date().toLocaleTimeString()}</p>
    </div>
  );
};

export default Dashboard;
