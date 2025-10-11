import React, { useEffect, useState } from 'react';
import { getBookings } from '../apiClient';
import "../styles/Bookings.css"

export default function Bookings() {
  const token = sessionStorage.getItem('bus_token');
const userId = sessionStorage.getItem('bus_userId');
  const [list, setList] = useState([]);

  useEffect(() => {
    getBookings(userId, token).then(r => setList(r.bookings || []));
  }, []);

  return (
    <div className='page-wrap'>
      <h2>Booking History</h2>
      <table className='simpletbl'>
        <thead>
          <tr>
            <th>Booking ID</th>
            <th>Bus Name</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {list.map(r => (
            <tr key={r.bookingId}>
              <td>{r.bookingId}</td>
              <td>{r.busName}</td>
              <td>₹{r.amount}</td>
              <td>{r.status}</td>
              <td>{new Date(r.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}