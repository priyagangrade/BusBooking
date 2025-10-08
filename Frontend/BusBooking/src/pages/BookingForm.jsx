import React, { useState } from 'react';
import { bookBus } from '../apiClient';
import "../styles/BookingForm.css"

export default function BookingForm({ bus, wallet, setWallet }) {
  const [msg, setMsg] = useState('');
  const [success, setSuccess] = useState(false);
  const token = sessionStorage.getItem('bus_token');
  const userId = sessionStorage.getItem('bus_userId');

  async function submit() {
    if (wallet < bus.fare) {
      alert('Insufficient balance');
      return;
    }

    console.log("Booking request data:", { userId, busId: bus.busId });

    const res = await bookBus({ userId, busId: bus.busId }, token);

    if (res.booking) {
      setWallet(wallet - bus.fare);
      setMsg('Booking successful: ' + res.booking.bookingId);
      setSuccess(true);
    } else {
      setMsg(res.message || 'Booking failed');
      setSuccess(false);
    }
  }

  return (
    <div className="booking-form">
      <h4>Booking: {bus.name}</h4>
      <p>From: {bus.from} → To: {bus.to}</p>
      <p>Fare: ₹{bus.fare}</p>
      <button onClick={submit}>Confirm Booking</button>
      {msg && (
        <div style={{ marginTop: '8px', color: success ? 'green' : 'red' }}>
          {msg}
        </div>
      )}
    </div>
  );
}




