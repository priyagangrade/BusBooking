import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getWallet, getBuses } from '../apiClient';
import BookingForm from './BookingForm';
import "../styles/Dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const token = sessionStorage.getItem('bus_token');
  const userId = sessionStorage.getItem('bus_userId');
  const [wallet, setWallet] = useState(0);
  const [buses, setBuses] = useState([]);
  const [selectedBus, setSelectedBus] = useState(null);

  useEffect(() => {
    if (!userId || !token) return;

    getWallet(userId, token).then(r => setWallet(r.balance || 0));
    getBuses(token).then(setBuses);
  }, [userId, token]);

  return (
    <div className='page-wrap'>
      <h2>Dashboard</h2>
      <div className='wallet'>Wallet Balance: ₹{wallet}</div>

     

      <h3>Available Buses</h3>
      <ul>
        {buses.map(b => (
          <li key={b.busId}>
            {b.name} ({b.from} → {b.to}) - ₹{b.fare}
            <button onClick={() => setSelectedBus(b)}>Book Now</button>
          </li>
        ))}
      </ul>

   

      {selectedBus && (
        <BookingForm bus={selectedBus} wallet={wallet} setWallet={setWallet} />
      )}


         <button className="view-history-btn" onClick={() => navigate('/history')}>
        View Booking History
      </button>
    </div>
  );
}
