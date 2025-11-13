import React from 'react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { logout } = useAuth();
  const { user } = useAuth();


  return (
    <div style={{ padding: '20px' }}>
      <h1>Welcome to Dashboard</h1>
      <p>You are successfully logged in!</p>
      <p>User: {user.name}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Dashboard;