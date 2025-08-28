import React from 'react';

const SearchBar = ({ onSearch }) => {
  return (
    <input
      type="text"
      onChange={(e) => onSearch(e.target.value)}
      placeholder="Search by title, tags, or date..."
      className="w-full mb-4 p-2 border rounded dark:bg-gray-700 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  );
};

export default SearchBar;