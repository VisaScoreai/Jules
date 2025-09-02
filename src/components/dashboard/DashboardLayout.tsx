import React from 'react';
import { Outlet } from 'react-router-dom';
import BottomNav from './BottomNav';

const DashboardLayout: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-gray-50">
      <main className="pb-20">
        {/* Page content will be rendered here */}
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
};

export default DashboardLayout;
