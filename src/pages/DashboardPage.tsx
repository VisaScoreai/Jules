import React, { useState, useEffect, useCallback } from 'react';
import { db, auth } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';
import { useAuth } from '../hooks/useAuth';
import QuestionForm from '../components/dashboard/QuestionForm';
import { Link } from 'react-router-dom';

interface UserData {
  visaScore?: number;
  formCompleted?: boolean;
}

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUserData = useCallback(async () => {
    if (user) {
      setLoading(true);
      const userDocRef = doc(db, 'users', user.uid);
      const userDocSnap = await getDoc(userDocRef);
      if (userDocSnap.exists()) {
        setUserData(userDocSnap.data() as UserData);
      } else {
        setUserData({ formCompleted: false });
      }
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchUserData();
  }, [fetchUserData]);

  if (loading) {
    return <div className="p-4">Loading dashboard...</div>;
  }

  if (!userData?.formCompleted) {
    return <QuestionForm onFormSubmit={fetchUserData} />;
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Your Visa Score</h1>
      <div className="my-8 flex flex-col items-center justify-center">
        <div className="relative w-48 h-48">
          <svg className="w-full h-full" viewBox="0 0 36 36">
            <path
              className="text-gray-200"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              className="text-blue-600"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray={`${((userData.visaScore || 300) - 300) / 6}, 100`}
              strokeLinecap="round"
              transform="rotate(90 18 18)"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold">{userData.visaScore}</span>
            <span className="text-sm text-gray-500">out of 900</span>
          </div>
        </div>
      </div>
      <div className="text-center">
        <p className="mb-4">This score is an estimate of your visa eligibility.</p>
        <Link to="/score" className="text-blue-600 hover:underline">
          View more details &rarr;
        </Link>
      </div>
    </div>
  );
};

export default DashboardPage;
