import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = ({ user }) => {
  return (
    <div>
      <h1>Passport Application Experience</h1>
      <p>Fast, clear, and guided passport application for first-time users.</p>
      <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
        <Link to={user ? '/dashboard' : '/login'} style={{ padding: '12px', border: '1px solid #999', borderRadius: '6px', textAlign: 'center', backgroundColor: '#f3f9fb' }}>
          {user ? 'Go to Dashboard' : 'Login / Signup'}
        </Link>
        <Link to="/app/form" style={{ padding: '12px', border: '1px solid #999', borderRadius: '6px', textAlign: 'center', backgroundColor: '#f3f9fb' }}>
          Start New Application
        </Link>
      </section>
    </div>
  );
};

export default HomePage;
