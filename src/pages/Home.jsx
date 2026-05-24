import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Star, Trash2, FileText } from 'lucide-react';
import { format } from 'date-fns';

export default function Home({
  notes,
  onAddNote,
  onDeleteNote,
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  onUpdateNote
}) {
  const navigate = useNavigate();

  const handleAddNote = () => {
    const newId = onAddNote();
    navigate(`/note/${newId}`);
  };

  const handleNoteClick = (id) => {
    navigate(`/note/${id}`);
  };

  const togglePin = (e, note) => {
    e.stopPropagation();
    onUpdateNote({
      ...note,
      isPinned: !note.isPinned
    });
  };

  return (
    <div className="home-page">
      <div className="home-header">
        <div className="home-title-area">
          <h1>My Note</h1>
          <p className="subtitle">{notes.length} catatan tersimpan</p>
        </div>
        
        <div className="home-filters">
          <div className="search-bar home-search">
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Cari catatan atau tag..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <div className="sort-bar home-sort">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="updatedAt">Terbaru Diperbarui</option>
              <option value="createdAt">Tanggal Dibuat</option>
              <option value="title">Alfabetis (A-Z)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="notes-grid">
        <div className="note-card new-note-card" onClick={handleAddNote}>
          <div className="new-note-icon">
            <Plus size={32} />
          </div>
          <h3>Catatan Baru</h3>
          <p>Mulai tulis ide brilian Anda</p>
        </div>

        {notes.length === 0 && searchQuery !== '' ? (
          <div className="empty-state-card">
            <FileText size={48} />
            <p>Tidak ada catatan yang cocok dengan pencarian.</p>
          </div>
        ) : (
          notes.map((note) => (
            <div
              key={note.id}
              className="note-card"
              onClick={() => handleNoteClick(note.id)}
            >
              <div className="note-card-header">
                <h3 className="note-card-title">{note.title || 'Untitled Note'}</h3>
                <button 
                  className={`pin-btn ${note.isPinned ? 'pinned' : ''}`}
                  onClick={(e) => togglePin(e, note)}
                  title={note.isPinned ? "Lepas sematan" : "Sematkan catatan"}
                >
                  <Star size={18} fill={note.isPinned ? "currentColor" : "none"} />
                </button>
              </div>
              
              <div className="note-card-preview">
                {note.body ? note.body : 'Tidak ada isi...'}
              </div>
              
              <div className="note-card-footer">
                {note.tags && note.tags.length > 0 ? (
                  <div className="note-tags-preview">
                    {note.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="tag-badge-small">{tag}</span>
                    ))}
                    {note.tags.length > 2 && <span className="tag-badge-small">+{note.tags.length - 2}</span>}
                  </div>
                ) : (
                  <div></div>
                )}
                
                <div className="note-card-date">
                  {format(new Date(sortBy === 'createdAt' ? note.createdAt : note.updatedAt), 'MMM d, yyyy')}
                </div>
              </div>
              
              <button
                className="delete-note-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteNote(note.id);
                }}
                title="Hapus catatan"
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
