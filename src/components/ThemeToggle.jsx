import React, { useEffect, useState } from 'react';

const getInitialTheme = () => {
  if (typeof window === 'undefined') return false;
  
  const storedTheme = window.localStorage.getItem('theme');
  if (storedTheme) return storedTheme === 'dark';
  
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
};

const ThemeToggle = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // Only run on client-side after mount
    setIsMounted(true);
    setDarkMode(getInitialTheme());
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    // Apply theme
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }

    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemThemeChange = (e) => {
      const newTheme = e.matches;
      setDarkMode(newTheme);
      localStorage.setItem('theme', newTheme ? 'dark' : 'light');
    };

    mediaQuery.addEventListener('change', handleSystemThemeChange);

    return () => {
      mediaQuery.removeEventListener('change', handleSystemThemeChange);
    };
  }, [darkMode, isMounted]);

  // Prevent rendering until mounted to avoid hydration mismatch
  if (!isMounted) return null;

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-2xl 
        hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors 
        focus:outline-none focus:ring-2 focus:ring-offset-2 
        focus:ring-blue-500"
      title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {darkMode ? '☀️' : '🌙'}
    </button>
  );
};

export default ThemeToggle;