import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import SignIn from './components/SignIn';
import SignUp from './components/SignUp';
import Dashboard from './components/Dashboard';
import Wallet from './components/Wallet';
import Withdraw from './components/Withdraw';
import Deposit from './components/Deposit';
import SupportTicket from './components/SupportTicket';
import ChangePhoneNumber from './components/ChangePhoneNumber';

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/dashboard" element={
          <Sidebar>
            <Dashboard />
          </Sidebar>
        } />
        <Route path="/wallet" element={
          <Sidebar>
            <Wallet />
          </Sidebar>
        } />
        <Route path="/withdraw" element={
          <Sidebar>
            <Withdraw />
          </Sidebar>
        } />
        <Route path="/deposit" element={
          <Sidebar>
            <Deposit />
          </Sidebar>
        } />
        <Route path="/support" element={
          <Sidebar>
            <SupportTicket />
          </Sidebar>
        } />
        <Route path="/change-phone" element={
          <Sidebar>
            <ChangePhoneNumber />
          </Sidebar>
        } />
        <Route path="/" element={<Navigate to="/signin" replace />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
