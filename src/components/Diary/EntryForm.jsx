import React, { useState, useRef } from 'react';
import ReactQuill from 'react-quill-new';
import 'quill/dist/quill.snow.css';
import moment from 'moment';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';
import ErrorBoundary from '../ErrorBoundary.jsx';

const EntryForm = ({ entryToEdit, onEditComplete }) => {
  const [title, setTitle] = useState(entryToEdit?.title || '');
  const [content, setContent] = useState(entryToEdit?.content || '');
  const [tags, setTags] = useState(entryToEdit?.tags?.join(',') || '');
  const [mood, setMood] = useState(entryToEdit?.mood || '😊');
  const quillRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const entry = {
      id: entryToEdit?.id || uuidv4(),
      title,
      content,
      tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      mood,
      date: moment().format('YYYY-MM-DD'),
    };

    try {
      const entries = JSON.parse(localStorage.getItem('diaryEntries') || '[]');
      if (entryToEdit) {
        const updatedEntries = entries.map(e => (e.id === entry.id ? entry : e));
        localStorage.setItem('diaryEntries', JSON.stringify(updatedEntries));
        toast.success('Entry updated successfully! 🎉');
        onEditComplete();
      } else {
        entries.push(entry);
        localStorage.setItem('diaryEntries', JSON.stringify(entries));
        toast.success('New entry created! 📝');
      }
      setTitle('');
      setContent('');
      setTags('');
      setMood('😊');
    } catch (err) {
      console.error(err);
      toast.error('Error saving entry. ❌');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8 bg-white dark:bg-gray-800 p-4 rounded shadow-md">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter a catchy title for your diary entry..."
        className="w-full mb-3 h-14 px-4 text-lg border-2 border-blue-400 rounded-lg dark:bg-gray-700 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-blue-50"
        required
      />
      <ErrorBoundary>
        <ReactQuill
          ref={quillRef}
          value={content}
          onChange={setContent}
          className="mb-2 bg-white dark:bg-gray-700"
          theme="snow"
          modules={{
            toolbar: [
              [{ 'header': [1, 2, false] }],
              ['bold', 'italic', 'underline', 'strike'],
              [{ 'list': 'ordered' }, { 'list': 'bullet' }],
              ['link', 'image'],
              ['clean']
            ]
          }}
        />
      </ErrorBoundary>
      <input
        type="text"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        placeholder="Add tags (e.g. travel, happy, thoughts) separated by commas"
        className="w-full mb-3 h-14 px-4 text-lg border-2 border-blue-400 rounded-lg dark:bg-gray-700 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-blue-50"
      />
      <select
        value={mood}
        onChange={(e) => setMood(e.target.value)}
        className="mb-3 h-14 px-4 text-lg border-2 border-blue-400 rounded-lg dark:bg-gray-700 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-blue-50"
      >
        <option value="😊">😊 Happy</option>
        <option value="😢">😢 Sad</option>
        <option value="😡">😡 Angry</option>
        <option value="😎">😎 Cool</option>
      </select>
      <button
        type="submit"
        className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-blue-500 to-green-400 text-white rounded-lg shadow-md hover:from-blue-600 hover:to-green-500 transition-colors"
      >
        {entryToEdit ? 'Update' : 'Create'} Entry
      </button>
    </form>
  );
};

export default EntryForm;