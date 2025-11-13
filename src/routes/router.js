import React from 'react';
import { Routes, Route} from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute'; 
import Home from '../pages/Home';
import Dashboard from '../pages/Dashboard';
import About from '../pages/About';
import Login from '../pages/login';

export default function Router() {
  return(
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/about" element={<About />}/>        
        <Route path="/login" element={<Login />}/>        
        <Route 
          path="/dashboard"
          element={
            <ProtectedRoute>
                <Dashboard />
            </ProtectedRoute>
         }/>
      </Routes>
  )
}