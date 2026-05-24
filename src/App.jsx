import React, { useState, useEffect, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import Home from './pages/Home';
import EditorPage from './pages/EditorPage';
import './index.css';

function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('mynote_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.map(note => ({
          ...note,
          isPinned: note.isPinned || false,
          tags: note.tags || []
        }));
      } catch (e) {
        console.error('Failed to parse notes from local storage');
        return [];
      }
    }
    return [];
  });
  
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('updatedAt');

  useEffect(() => {
    localStorage.setItem('mynote_data', JSON.stringify(notes));
  }, [notes]);

  const onAddNote = () => {
    const newNote = {
      id: uuidv4(),
      title: 'Untitled Note',
      body: '',
      isPinned: false,
      tags: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setNotes([newNote, ...notes]);
    return newNote.id; // Return ID so Home can navigate to it
  };

  const onDeleteNote = (id) => {
    const updatedNotes = notes.filter((note) => note.id !== id);
    setNotes(updatedNotes);
  };

  const onUpdateNote = (updatedNote) => {
    const updatedNotes = notes.map((note) => {
      if (note.id === updatedNote.id) {
        return updatedNote;
      }
      return note;
    });
    setNotes(updatedNotes);
  };

  const onImportNote = (importedNote) => {
    const newNote = {
      ...importedNote,
      id: uuidv4(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setNotes([newNote, ...notes]);
  };

  // Filter and Sort Logic for Home
  const filteredAndSortedNotes = useMemo(() => {
    let result = notes;

    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (note) =>
          (note.title && note.title.toLowerCase().includes(query)) ||
          (note.body && note.body.toLowerCase().includes(query)) ||
          (note.tags && note.tags.some(tag => tag.toLowerCase().includes(query)))
      );
    }

    result = [...result].sort((a, b) => {
      if (sortBy === 'updatedAt') return b.updatedAt - a.updatedAt;
      if (sortBy === 'createdAt') return b.createdAt - a.createdAt;
      if (sortBy === 'title') {
        const titleA = a.title || '';
        const titleB = b.title || '';
        return titleA.localeCompare(titleB);
      }
      return 0;
    });

    const pinned = result.filter(note => note.isPinned);
    const unpinned = result.filter(note => !note.isPinned);

    return [...pinned, ...unpinned];
  }, [notes, searchQuery, sortBy]);

  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route 
            path="/" 
            element={
              <Home 
                notes={filteredAndSortedNotes}
                onAddNote={onAddNote}
                onDeleteNote={onDeleteNote}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                sortBy={sortBy}
                setSortBy={setSortBy}
                onUpdateNote={onUpdateNote}
              />
            } 
          />
          <Route 
            path="/note/:id" 
            element={
              <EditorPage 
                notes={notes}
                onUpdateNote={onUpdateNote}
                onImportNote={onImportNote}
              />
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
