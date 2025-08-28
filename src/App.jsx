import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Header from './components/Header.jsx';
import Dashboard from './components/Diary/Dashboard.jsx';

function App() {
  return (
    <Router>
  <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-gradient-to-tr from-emerald-400 via-sky-400 to-indigo-500 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-500">
        {/* Animated background blobs */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
          <div className="absolute w-96 h-96 bg-rose-300 opacity-30 rounded-full mix-blend-multiply filter blur-3xl animate-blob left-10 top-10" style={{animationDelay: '0s'}}></div>
          <div className="absolute w-96 h-96 bg-sky-300 opacity-30 rounded-full mix-blend-multiply filter blur-3xl animate-blob left-1/2 top-1/3" style={{animationDelay: '2s'}}></div>
          <div className="absolute w-96 h-96 bg-lime-300 opacity-30 rounded-full mix-blend-multiply filter blur-3xl animate-blob right-10 bottom-10" style={{animationDelay: '4s'}}></div>
        </div>
  <div className="relative z-10 w-full h-full min-h-screen mx-auto p-0 sm:p-0 rounded-none shadow-none bg-gradient-to-br from-yellow-200 via-pink-200 to-purple-300 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 border-none flex flex-col justify-between">
          <Header />
          <main className="flex-1 flex flex-col justify-center items-center w-full mt-6 mb-6">
            <Routes>
              <Route path="/" element={<Dashboard />} />
            </Routes>
          </main>
        </div>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
        {/* Tailwind CSS for blob animation */}
        <style>{`
          @keyframes blob {
            0%, 100% { transform: translateY(0px) scale(1); }
            33% { transform: translateY(-30px) scale(1.1); }
            66% { transform: translateY(20px) scale(0.9); }
          }
          .animate-blob {
            animation: blob 8s infinite ease-in-out;
          }
        `}</style>
      </div>
    </Router>
  );
}

export default App;