import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        
        {/* <Route path="/booking/:trainId" element={<Booking />} /> */}
      </Routes>
    </Router>
  );
}

export default App;