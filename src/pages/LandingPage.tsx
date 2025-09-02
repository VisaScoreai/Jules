import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold mb-4">Welcome to Visa Score</h1>
      <p className="text-lg mb-8">Your trusted partner in visa eligibility assessment.</p>
      <Link to="/login">
        <button className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-colors">
          Start
        </button>
      </Link>
    </div>
  );
};

export default LandingPage;
