import React from 'react';
import ThemeToggle from './ThemeToggle.jsx';

const Header = () => {
  return (
    <header className="bg-blue-500 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold">Virtual Diary</h1>
      <ThemeToggle />
    </header>
  );
};

export default Header;