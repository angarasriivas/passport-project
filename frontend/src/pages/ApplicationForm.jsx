import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const SAVE_KEY = 'passportAppFormDraft';

const ApplicationForm = () => {
  const [form, setForm] = useState({ passportType: 'Ordinary', fullName: '', dob: '', address: '' });
  const [status, setStatus] = useState('Draft loaded');
  const navigate = useNavigate();

  useEffect(() => {
    const draft = localStorage.getItem(SAVE_KEY);
    if (draft) setForm(JSON.parse(draft));
  }, []);

  useEffect(() => {
    localStorage.setItem(SAVE_KEY, JSON.stringify(form));
    setStatus(`Progress saved (Step 1 of 4) - ${new Date().toLocaleTimeString()}`);
  }, [form]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('passportAppToken');
    try {
      await axios.post('http://localhost:5000/api/applications', form, { headers: { Authorization: `Bearer ${token}` } });
      localStorage.removeItem(SAVE_KEY);
      navigate('/app/upload');
    } catch (err) {
      setStatus('Submission failed. Please retry.');
    }
  };

  return (
    <div>
      <h2>Application Form</h2>
      <p>Step 1 of 4</p>
      <p>{status}</p>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '10px', maxWidth: '500px' }}>
        <label>Passport Type</label>
        <select value={form.passportType} onChange={(e) => setForm({ ...form, passportType: e.target.value })}>
          <option>Ordinary</option>
          <option>Diplomatic</option>
          <option>Official</option>
        </select>
        <label>Full Name</label>
        <input required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
        <label>Date of Birth</label>
        <input type="date" required value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} />
        <label>Address</label>
        <textarea required value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        <button type="submit">Save and Continue</button>
      </form>
    </div>
  );
};

export default ApplicationForm;
