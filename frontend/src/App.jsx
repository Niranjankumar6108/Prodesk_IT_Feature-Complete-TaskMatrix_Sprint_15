import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';
import AuthPage from './pages/AuthPage.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Checkout from './pages/Checkout.jsx';
function Protected({children}){const {user,loading}=useAuth();if(loading)return <div className="loading-screen">Loading TaskMatrix...</div>;return user?children:<Navigate to="/login" replace/>;}
export default function App(){const {user}=useAuth();return <Routes><Route path="/login" element={user?<Navigate to="/"/>:<AuthPage mode="login"/>}/><Route path="/register" element={user?<Navigate to="/"/>:<AuthPage mode="register"/>}/><Route path="/checkout/success" element={<Protected><Checkout success/></Protected>}/><Route path="/checkout/cancel" element={<Protected><Checkout success={false}/></Protected>}/><Route path="/" element={<Protected><Dashboard/></Protected>}/><Route path="*" element={<Navigate to="/"/>}/></Routes>;}
