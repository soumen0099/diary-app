import React, { useState } from 'react';
import EntryForm from './EntryForm.jsx';

const EntryItem = ({ entry, onDelete }) => {
  const [editing, setEditing] = useState(false);
  const [showContent, setShowContent] = useState(false);

  if (editing) {
    return <EntryForm entryToEdit={entry} onEditComplete={() => setEditing(false)} />;
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded shadow-md flex flex-col gap-2">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <h3 className="text-xl font-semibold">{entry.title} {entry.mood}</h3>
        <span className="text-gray-500 dark:text-gray-400">{entry.date}</span>
      </div>
      <p className="text-gray-600 dark:text-gray-300">Tags: {entry.tags.join(', ')}</p>
      <button
        onClick={() => setShowContent(!showContent)}
        className="text-blue-500 hover:underline"
      >
        {showContent ? 'Hide' : 'Show'} Content
      </button>
      {showContent && (
        <div
          className="w-full min-h-[40px] bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded p-3 mt-2 text-gray-800 dark:text-gray-100 overflow-x-auto"
          style={{ wordBreak: 'break-word' }}
          dangerouslySetInnerHTML={{ __html: entry.content }}
        />
      )}
      <div className="flex gap-2">
        <button
          onClick={() => setEditing(true)}
          className="bg-yellow-500 text-white p-2 rounded hover:bg-yellow-600 transition-colors"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(entry.id)}
          className="bg-red-500 text-white p-2 rounded hover:bg-red-600 transition-colors"
        >
          Delete
        </button>
      </div>
      <p className="text-gray-500 dark:text-gray-400">
        Word Count: {entry.content.split(/\s+/).filter(word => word.length > 0).length}
      </p>
    </div>
  );
};

export default EntryItem;