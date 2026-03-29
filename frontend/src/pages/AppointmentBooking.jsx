import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AppointmentBooking = () => {
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const book = () => {
    if (!date || !slot) {
      setMessage('Please select appointment date and time');
      return;
    }
    setMessage('Appointment booked successfully');
    setTimeout(() => navigate('/app/confirmation'), 500);
  };

  return (
    <div>
      <h2>Appointment Booking</h2>
      <p>Step 3 of 4</p>
      <label>Date</label>
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <label>Time Slot</label>
      <select value={slot} onChange={(e) => setSlot(e.target.value)}>
        <option value="">Select</option>
        <option value="09:00">09:00 AM</option>
        <option value="11:00">11:00 AM</option>
        <option value="14:00">02:00 PM</option>
      </select>
      <button onClick={book}>Book and Continue</button>
      {message && <p>{message}</p>}
    </div>
  );
};

export default AppointmentBooking;
