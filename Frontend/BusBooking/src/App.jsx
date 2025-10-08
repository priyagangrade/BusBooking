import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import History from './pages/Bookings'
import "./styles.css"
function RequireAuth({ children }) {
  const t = sessionStorage.getItem('bus_token'); 
  if (!t) return <Navigate to='/login' />;
  return children;
}

export default function App(){ return (
  <Routes>
    <Route path='/login' element={<Login/>}/>
    <Route path='/' element={<RequireAuth><Dashboard/></RequireAuth>}/>
    <Route path='/history' element={<RequireAuth><History/></RequireAuth>}/>
    <Route path='*' element={<Navigate to='/'/>}/>
  </Routes>
)}