import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, BarChart2, Zap, User } from 'lucide-react';

const BottomNav: React.FC = () => {
  const navItems = [
    { path: '/dashboard', icon: Home, label: 'Home' },
    { path: '/score', icon: BarChart2, label: 'Score' },
    { path: '/boost', icon: Zap, label: 'Boost' },
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  const activeLinkStyle = {
    color: '#2563eb', // A blue color for the active link
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-t-md">
      <div className="flex justify-around max-w-lg mx-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className="flex flex-col items-center justify-center w-full pt-2 pb-1 text-gray-500 hover:text-blue-600 transition-colors"
            style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
          >
            <item.icon size={24} />
            <span className="text-xs mt-1">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
