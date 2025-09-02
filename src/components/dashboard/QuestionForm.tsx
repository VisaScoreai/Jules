import React, { useState } from 'react';
import { db, auth } from '../../firebase';
import { doc, setDoc } from 'firebase/firestore';

const QuestionForm: React.FC<{ onFormSubmit: () => void }> = ({ onFormSubmit }) => {
  const [purpose, setPurpose] = useState('student');
  const [income, setIncome] = useState(50000);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser) {
      console.error("No user is signed in.");
      return;
    }

    // Dummy score calculation
    const score = 300 + Math.floor(income / 1000) + (purpose === 'student' ? 50 : 100);
    const finalScore = Math.min(score, 900); // Cap score at 900

    try {
      const userDocRef = doc(db, 'users', auth.currentUser.uid);
      await setDoc(userDocRef, {
        visaScore: finalScore,
        purpose,
        income,
        formCompleted: true,
      }, { merge: true });

      onFormSubmit(); // Notify parent component to re-fetch data
    } catch (error) {
      console.error("Error saving user data: ", error);
    }
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-md max-w-lg mx-auto mt-4">
      <h2 className="text-2xl font-bold mb-4 text-center">Let's Calculate Your Score</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="purpose" className="block text-sm font-medium text-gray-700">
            Purpose of Visit
          </label>
          <select
            id="purpose"
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            <option value="student">Student</option>
            <option value="business">Business</option>
            <option value="tourism">Tourism</option>
          </select>
        </div>
        <div className="mb-6">
          <label htmlFor="income" className="block text-sm font-medium text-gray-700">
            Annual Income (in INR)
          </label>
          <input
            type="number"
            id="income"
            value={income}
            onChange={(e) => setIncome(Number(e.target.value))}
            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>
        <button
          type="submit"
          className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-colors"
        >
          Calculate My Score
        </button>
      </form>
    </div>
  );
};

export default QuestionForm;
