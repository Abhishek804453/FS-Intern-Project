import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import AdminDashboard from './pages/AdminDashboard';
import UserStores from './pages/UserStores';
import OwnerDashboard from './pages/OwnerDashboard';
import { CssBaseline } from '@mui/material';

function App(){
  const token = localStorage.getItem('token');
  return (
    <BrowserRouter>
      <CssBaseline />
      <Routes>
        <Route path='/' element={ token ? <Navigate to='/stores'/> : <Navigate to='/login'/> } />
        <Route path='/login' element={<Login/>} />
        <Route path='/signup' element={<Signup/>} />
        <Route path='/admin' element={<AdminDashboard/>} />
        <Route path='/stores' element={<UserStores/>} />
        <Route path='/owner' element={<OwnerDashboard/>} />
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(<App/>);
