import React from 'react';
import EntryForm from './EntryForm.jsx';
import EntryList from './EntryList.jsx';
import SearchBar from '../SearchBar.jsx';


const Dashboard = () => {
  return (
    <div className="w-full flex flex-col gap-8 items-center justify-center">
      <div className="w-full max-w-2xl bg-white/90 dark:bg-gray-900/90 rounded-2xl shadow-xl p-6 sm:p-10 border border-white/40 dark:border-gray-700/60 backdrop-blur-xl">
        <h2 className="text-3xl font-extrabold text-center mb-2 tracking-tight bg-gradient-to-r from-fuchsia-500 via-cyan-400 to-blue-600 bg-clip-text text-transparent">My Diary</h2>
        <p className="text-center text-gray-500 dark:text-gray-400 mb-6">Capture your thoughts, memories, and moods every day.</p>
        <div className="border-b border-gray-200 dark:border-gray-700 mb-6"></div>
        <EntryForm />
        <div className="border-b border-gray-200 dark:border-gray-700 my-6"></div>
        <EntryList />
      </div>
    </div>
  );
};

export default Dashboard;