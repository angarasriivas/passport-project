import React from 'react';
import { Link } from 'react-router-dom';

const Confirmation = () => {
  return (
    <div>
      <h2>Application Submitted</h2>
      <p>Your passport application has been successfully submitted.</p>
      <p>Please save this information below for future tracking.</p>
      <div style={{ background: '#f3f9fb', padding: '10px', borderRadius: '6px' }}>
        <p>Application ID: <strong>APP-{Math.floor(Math.random()*900000 + 100000)}</strong></p>
        <p>Appointment receipt ready for download.</p>
      </div>
      <Link to="/dashboard">Go to dashboard</Link>
    </div>
  );
};

export default Confirmation;
