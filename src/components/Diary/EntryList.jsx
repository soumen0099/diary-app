import React, { useState, useEffect } from 'react';
import EntryItem from './EntryItem.jsx';
import SearchBar from '../SearchBar.jsx';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { toast } from 'react-toastify';

const EntryList = () => {
  const [entries, setEntries] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const perPage = 10;

  useEffect(() => {
    const storedEntries = JSON.parse(localStorage.getItem('diaryEntries') || '[]');
    setEntries(storedEntries);
  }, []);

  const filteredEntries = entries.filter(
    entry =>
      entry.title.toLowerCase().includes(search.toLowerCase()) ||
      entry.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase())) ||
      entry.date.includes(search)
  );

  const paginated = filteredEntries.slice((page - 1) * perPage, page * perPage);

  const handleDelete = (id) => {
    try {
      const updatedEntries = entries.filter(entry => entry.id !== id);
      localStorage.setItem('diaryEntries', JSON.stringify(updatedEntries));
      setEntries(updatedEntries);
      toast.info('Entry deleted. 🗑️');
    } catch (err) {
      toast.error('Error deleting entry. ❌');
    }
  };

  const exportPDF = () => {
    try {
      const doc = new jsPDF();
      doc.autoTable({
        head: [['Title', 'Date', 'Mood']],
        body: entries.map(e => [e.title, e.date, e.mood]),
      });
      doc.save('diary.pdf');
      toast.success('Diary exported as PDF! 📄');
    } catch (err) {
      toast.error('Error exporting PDF. ❌');
    }
  };

  return (
    <div>
      <SearchBar onSearch={setSearch} />
      <div className="space-y-4">
        {paginated.length ? (
          paginated.map(entry => (
            <EntryItem key={entry.id} entry={entry} onDelete={handleDelete} />
          ))
        ) : (
          <p className="text-gray-500 dark:text-gray-400">No entries found.</p>
        )}
      </div>
      <div className="flex flex-col sm:flex-row justify-between mt-4 gap-2">
        <button
          onClick={() => setPage(p => Math.max(1, p - 1))}
          disabled={page === 1}
          className="bg-gray-300 dark:bg-gray-600 text-gray-900 dark:text-gray-100 p-2 rounded disabled:opacity-50"
        >
          Previous
        </button>
        <button
          onClick={() => setPage(p => p + 1)}
          disabled={page * perPage >= filteredEntries.length}
          className="bg-gray-300 dark:bg-gray-600 text-gray-900 dark:text-gray-100 p-2 rounded disabled:opacity-50"
        >
          Next
        </button>
        <button
          onClick={exportPDF}
          className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition-colors"
        >
          Export PDF
        </button>
      </div>
    </div>
  );
};

export default EntryList;