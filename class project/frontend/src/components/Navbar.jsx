import React from 'react';
import { Menu, Sun, Moon, Home, MapPin, ShoppingCart, Calendar } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Navbar = ({ currentPage, setCurrentPage }) => {
  const { isDark, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'map', label: 'Campus Map', icon: MapPin },
    { id: 'marketplace', label: 'Marketplace', icon: ShoppingCart },
    { id: 'bookings', label: 'Bookings', icon: Calendar }
  ];

  return (
    <nav className={`${isDark ? 'bg-gray-900 text-white' : 'bg-white text-black'} shadow-lg sticky top-0 z-40`}>
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="text-2xl font-bold text-wine-500 flex items-center gap-2">
            🏫 Smart Campus Twin
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg transition ${
                  currentPage === item.id
                    ? 'bg-wine-500 text-white'
                    : isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
                }`}
              >
                <item.icon size={18} />
                <span className="hidden lg:inline">{item.label}</span>
              </button>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition ${
                isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'
              }`}
              title={isDark ? 'Light Mode' : 'Dark Mode'}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Mobile Menu */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="md:hidden mt-4 space-y-2 border-t border-gray-200 pt-4">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  setMenuOpen(false);
                }}
                className={`w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg ${
                  currentPage === item.id
                    ? 'bg-wine-500 text-white'
                    : isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-100'
                }`}
              >
                <item.icon size={18} />
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
