import { useState, useEffect, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import Home from './pages/Home';
import EditorPage from './pages/EditorPage';
import './index.css';

function App() {
  const [storageError, setStorageError] = useState(null);

  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('mynote_theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme;
    }
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('mynote_theme', theme);
    } catch {
      // Ignore theme persistence failure if storage is restricted
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('mynote_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (!Array.isArray(parsed)) return [];
        return parsed.map((note) => ({
          ...note,
          isPinned: Boolean(note.isPinned),
          tags: Array.isArray(note.tags) ? note.tags : [],
        }));
      } catch {
        return [];
      }
    }
    return [];
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [sortBy, setSortBy] = useState('updatedAt');

  const persistNotes = (nextNotes) => {
    try {
      localStorage.setItem('mynote_data', JSON.stringify(nextNotes));
    } catch {
      setStorageError('Gagal menyimpan perubahan ke penyimpanan lokal browser.');
    }
  };

  const onAddNote = () => {
    const now = Date.now();
    const newNote = {
      id: uuidv4(),
      title: '',
      body: '',
      isPinned: false,
      tags: [],
      createdAt: now,
      updatedAt: now,
    };
    setNotes((prev) => {
      const next = [newNote, ...prev];
      persistNotes(next);
      return next;
    });
    return newNote.id;
  };

  const onDeleteNote = (id) => {
    setNotes((prev) => {
      const next = prev.filter((note) => note.id !== id);
      persistNotes(next);
      return next;
    });
  };

  const onUpdateNote = (updatedNote, touchUpdatedAt = false) => {
    const finalNote = touchUpdatedAt ? { ...updatedNote, updatedAt: Date.now() } : updatedNote;
    setNotes((prev) => {
      const next = prev.map((note) => (note.id === finalNote.id ? finalNote : note));
      persistNotes(next);
      return next;
    });
  };

  const onImportNote = (importedNote) => {
    const now = Date.now();
    const newNote = {
      ...importedNote,
      id: uuidv4(),
      isPinned: Boolean(importedNote.isPinned),
      tags: Array.isArray(importedNote.tags) ? importedNote.tags : [],
      createdAt: now,
      updatedAt: now,
    };
    setNotes((prev) => {
      const next = [newNote, ...prev];
      persistNotes(next);
      return next;
    });
    return newNote.id;
  };

  const allTags = useMemo(() => {
    const tagSet = new Set();
    notes.forEach((note) => {
      (note.tags || []).forEach((tag) => tagSet.add(tag));
    });
    return Array.from(tagSet).sort((a, b) => a.localeCompare(b));
  }, [notes]);

  const filteredAndSortedNotes = useMemo(() => {
    let result = notes;

    if (selectedTag) {
      result = result.filter((note) => (note.tags || []).includes(selectedTag));
    }

    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (note) =>
          (note.title && note.title.toLowerCase().includes(query)) ||
          (note.body && note.body.toLowerCase().includes(query)) ||
          (note.tags && note.tags.some((tag) => tag.toLowerCase().includes(query)))
      );
    }

    result = [...result].sort((a, b) => {
      if (sortBy === 'updatedAt') return b.updatedAt - a.updatedAt;
      if (sortBy === 'createdAt') return b.createdAt - a.createdAt;
      if (sortBy === 'title') {
        const titleA = a.title || 'Catatan Tanpa Judul';
        const titleB = b.title || 'Catatan Tanpa Judul';
        return titleA.localeCompare(titleB);
      }
      return 0;
    });

    const pinned = result.filter((note) => note.isPinned);
    const unpinned = result.filter((note) => !note.isPinned);

    return [...pinned, ...unpinned];
  }, [notes, searchQuery, selectedTag, sortBy]);

  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                notes={filteredAndSortedNotes}
                totalNotesCount={notes.length}
                allTags={allTags}
                selectedTag={selectedTag}
                setSelectedTag={setSelectedTag}
                onAddNote={onAddNote}
                onDeleteNote={onDeleteNote}
                onImportNote={onImportNote}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                sortBy={sortBy}
                setSortBy={setSortBy}
                onUpdateNote={onUpdateNote}
                theme={theme}
                onToggleTheme={toggleTheme}
                storageError={storageError}
                onDismissError={() => setStorageError(null)}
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
                theme={theme}
                onToggleTheme={toggleTheme}
              />
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
