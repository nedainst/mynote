import React from 'react';
import { Plus, Trash2, FileText, Search, Star, Clock, Calendar, Type } from 'lucide-react';
import { format } from 'date-fns';

export default function Sidebar({
  notes,
  activeNoteId,
  onAddNote,
  onDeleteNote,
  onSelectNote,
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  onUpdateNote
}) {
  const togglePin = (e, note) => {
    e.stopPropagation();
    onUpdateNote({
      ...note,
      isPinned: !note.isPinned
    });
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h1>My Note</h1>
        <button className="add-note-btn" onClick={onAddNote}>
          <Plus size={18} />
          <span>New Note</span>
        </button>
      </div>
      
      <div className="sidebar-filters">
        <div className="search-bar">
          <Search size={16} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search notes or tags..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="sort-bar">
          <span className="sort-label">Sort by:</span>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="updatedAt">Recently Updated</option>
            <option value="createdAt">Date Created</option>
            <option value="title">Alphabetical (A-Z)</option>
          </select>
        </div>
      </div>

      <div className="notes-list">
        {notes.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem 1rem', color: 'var(--text-secondary)' }}>
            <FileText size={32} style={{ margin: '0 auto 1rem', opacity: 0.5, display: 'block' }} />
            <p style={{ fontSize: '0.85rem' }}>No notes found.</p>
          </div>
        ) : (
          notes.map((note) => (
            <div
              key={note.id}
              className={`note-item ${note.id === activeNoteId ? 'active' : ''}`}
              onClick={() => onSelectNote(note.id)}
            >
              <div className="note-item-header">
                <div className="note-item-title">{note.title || 'Untitled Note'}</div>
                <button 
                  className={`pin-btn ${note.isPinned ? 'pinned' : ''}`}
                  onClick={(e) => togglePin(e, note)}
                  title={note.isPinned ? "Unpin note" : "Pin note"}
                >
                  <Star size={16} fill={note.isPinned ? "currentColor" : "none"} />
                </button>
              </div>
              
              <div className="note-item-preview">
                {note.body ? note.body.substring(0, 50) + (note.body.length > 50 ? '...' : '') : 'No content...'}
              </div>
              
              {note.tags && note.tags.length > 0 && (
                <div className="note-tags-preview">
                  {note.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="tag-badge-small">{tag}</span>
                  ))}
                  {note.tags.length > 3 && <span className="tag-badge-small">+{note.tags.length - 3}</span>}
                </div>
              )}
              
              <div className="note-item-date">
                {format(new Date(sortBy === 'createdAt' ? note.createdAt : note.updatedAt), 'MMM d, yyyy h:mm a')}
              </div>
              
              <button
                className="delete-note-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteNote(note.id);
                }}
                title="Delete note"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
