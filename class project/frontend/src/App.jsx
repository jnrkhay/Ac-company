import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import Campus3DMap from './components/Campus3DMap';
import Marketplace from './components/Marketplace';
import BookingSystem from './components/BookingSystem';
import AIAgent from './components/AIAgent';
import { ThemeProvider } from './context/ThemeContext';
import './styles/globals.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'map':
        return <Campus3DMap />;
      case 'marketplace':
        return <Marketplace />;
      case 'bookings':
        return <BookingSystem />;
      default:
        return <HomePage />;
    }
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen">
        <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
        {renderPage()}
        <AIAgent />
      </div>
    </ThemeProvider>
  );
}

export default App;
