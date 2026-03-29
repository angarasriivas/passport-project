import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginSignupPage from './pages/LoginSignupPage';
import DashboardPage from './pages/DashboardPage';
import ApplicationFlow from './pages/ApplicationFlow';
import ConfirmationPage from './pages/ConfirmationPage';
import Navbar from './components/Navbar';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col pt-16">
        <Navbar />
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<LoginSignupPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/application" element={<ApplicationFlow />} />
            <Route path="/application/:id" element={<ApplicationFlow />} />
            <Route path="/confirmation/:id" element={<ConfirmationPage />} />
          </Routes>
        </main>
      </div>
      
    </Router>
  );
}

export default App;
