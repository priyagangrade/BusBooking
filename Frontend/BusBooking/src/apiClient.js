import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api', // backend URL
});


export const postLogin = async (data) => {
  try {
    const res = await API.post('/login', data);
    return res.data;
  } catch (err) {
    return err.response?.data || { message: 'Server error' };
  }
};


export const getBuses = async (token) => {
  try {
    const res = await API.get('/buses', { headers: { Authorization: `Bearer ${token}` } });
    return res.data;
  } catch {
    return [];
  }
};


export const getWallet = async (userId, token) => {
  if (!userId) return { balance: 0 };
  try {
    const res = await API.get(`/wallet/${userId}`, { headers: { Authorization: `Bearer ${token}` } });
    return res.data;
  } catch {
    return { balance: 0 };
  }
};



export const bookBus = async (data, token) => {
  try {
    const res = await API.post('/book', data, { headers: { Authorization: `Bearer ${token}` } });
    return res.data;
  } catch (err) {
    return err.response?.data || { message: 'Booking failed' };
  }
};


export const getBookings = async (userId, token) => {
  try {
    const res = await API.get(`/bookings/${userId}`, { headers: { Authorization: `Bearer ${token}` } });
    return res.data;
  } catch {
    return { bookings: [] };
  }
};