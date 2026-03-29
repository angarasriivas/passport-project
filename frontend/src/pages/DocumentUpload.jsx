import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const DocumentUpload = () => {
  const [uploaded, setUploaded] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError('File too large. Max 5 MB.');
      return;
    }
    setError('');
    setUploaded(true);
  };

  const proceed = () => {
    if (!uploaded) {
      setError('Please upload required documents.');
      return;
    }
    navigate('/app/appointment');
  };

  return (
    <div>
      <h2>Document Upload</h2>
      <p>Step 2 of 4</p>
      <ul>
        <li>Proof of identity</li>
        <li>Proof of address</li>
        <li>Birth certificate</li>
      </ul>
      <input type="file" accept="image/*,.pdf" onChange={handleUpload} />
      {uploaded && <p style={{ color: 'green' }}>Documents uploaded successfully</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <button onClick={proceed}>Next: Book Appointment</button>
    </div>
  );
};

export default DocumentUpload;
