import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Plus,
  Search,
  Pin,
  Trash2,
  FileText,
  Upload,
  Sun,
  Moon,
  X,
  AlertCircle,
} from 'lucide-react';
import { format } from 'date-fns';

function stripMarkdownPreview(text) {
  if (!text) return '';
  return text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/!\[.*?\]\(.*?\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[*_~>-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function NoteCard({
  note,
  sortBy,
  onTogglePin,
  onDeleteNote,
  confirmDeleteId,
  setConfirmDeleteId,
}) {
  const isConfirmingDelete = confirmDeleteId === note.id;
  const previewText = stripMarkdownPreview(note.body);
  const displayDate = format(
    new Date(sortBy === 'createdAt' ? note.createdAt : note.updatedAt),
    'd MMM yyyy'
  );

  return (
    <article className={`note-card ${note.isPinned ? 'is-pinned' : ''}`}>
      <div className="note-card-top">
        <Link to={`/note/${note.id}`} className="note-card-link">
          {note.title?.trim() || 'Catatan Tanpa Judul'}
        </Link>

        <div className="note-card-actions">
          <button
            type="button"
            className={`card-action-btn ${note.isPinned ? 'pin-active' : ''}`}
            onClick={() => onTogglePin(note)}
            aria-label={note.isPinned ? 'Lepas sematan catatan' : 'Sematkan catatan'}
            aria-pressed={note.isPinned}
            title={note.isPinned ? 'Lepas sematan' : 'Sematkan'}
          >
            <Pin size={16} aria-hidden="true" />
          </button>

          {isConfirmingDelete ? (
            <button
              type="button"
              className="card-action-btn delete-confirm"
              onClick={() => {
                onDeleteNote(note.id);
                setConfirmDeleteId(null);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setConfirmDeleteId(null);
              }}
              onBlur={() => setConfirmDeleteId(null)}
              aria-label="Konfirmasi hapus catatan"
            >
              Hapus?
            </button>
          ) : (
            <button
              type="button"
              className="card-action-btn delete-hover"
              onClick={() => setConfirmDeleteId(note.id)}
              aria-label={`Hapus catatan ${note.title || 'tanpa judul'}`}
              title="Hapus catatan"
            >
              <Trash2 size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <p className={`note-card-preview ${!previewText ? 'is-empty' : ''}`}>
        {previewText || 'Catatan masih kosong.'}
      </p>

      <div className="note-card-footer">
        <div className="note-card-tags">
          {(note.tags || []).slice(0, 2).map((tag) => (
            <span key={tag} className="tag-chip">
              #{tag}
            </span>
          ))}
          {note.tags && note.tags.length > 2 && (
            <span className="tag-chip">+{note.tags.length - 2}</span>
          )}
        </div>

        <time
          className="note-card-date"
          dateTime={new Date(
            sortBy === 'createdAt' ? note.createdAt : note.updatedAt
          ).toISOString()}
        >
          {displayDate}
        </time>
      </div>
    </article>
  );
}

export default function Home({
  notes,
  totalNotesCount,
  allTags,
  selectedTag,
  setSelectedTag,
  onAddNote,
  onDeleteNote,
  onImportNote,
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  onUpdateNote,
  theme,
  onToggleTheme,
  storageError,
  onDismissError,
}) {
  const navigate = useNavigate();
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [importError, setImportError] = useState(null);
  const fileInputRef = useRef(null);

  const handleAddNote = () => {
    const newId = onAddNote();
    navigate(`/note/${newId}`);
  };

  const handleTogglePin = (note) => {
    onUpdateNote({
      ...note,
      isPinned: !note.isPinned,
    });
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImportError(null);
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = typeof event.target?.result === 'string' ? event.target.result : '';
      const title = file.name.replace(/\.(md|markdown|txt)$/i, '');
      const newId = onImportNote({
        title,
        body: content,
        isPinned: false,
        tags: ['impor'],
      });
      navigate(`/note/${newId}`);
    };
    reader.onerror = () => {
      setImportError('Gagal membaca file Markdown yang dipilih.');
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedTag('');
  };

  const pinnedNotes = notes.filter((note) => note.isPinned);
  const unpinnedNotes = notes.filter((note) => !note.isPinned);
  const hasActiveFilter = searchQuery.trim() !== '' || selectedTag !== '';
  const activeError = storageError || importError;

  return (
    <div className="home-shell">
      <header className="home-topbar">
        <div className="brand-group">
          <h1 className="brand-title">My Note</h1>
          <p className="brand-meta">
            {totalNotesCount === 0
              ? 'Belum ada catatan tersimpan di perangkat ini'
              : `${totalNotesCount} catatan tersimpan lokal`}
          </p>
        </div>

        <div className="topbar-actions">
          <button
            type="button"
            className="btn btn-secondary btn-icon"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            aria-pressed={theme === 'dark'}
            title={theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
          >
            {theme === 'dark' ? (
              <Sun size={18} aria-hidden="true" />
            ) : (
              <Moon size={18} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={17} aria-hidden="true" />
            <span>Impor .md</span>
          </button>
          <input
            type="file"
            accept=".md,.markdown,.txt"
            ref={fileInputRef}
            className="sr-only"
            onChange={handleImport}
          />

          <button type="button" className="btn btn-primary" onClick={handleAddNote}>
            <Plus size={18} aria-hidden="true" />
            <span>Catatan Baru</span>
          </button>
        </div>
      </header>

      <main>
        {activeError && (
          <div className="status-banner" role="alert">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <AlertCircle size={18} aria-hidden="true" />
              {activeError}
            </span>
            <button
              type="button"
              className="card-action-btn"
              onClick={() => {
                setImportError(null);
                onDismissError();
              }}
              aria-label="Tutup pesan kesalahan"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        )}

        {totalNotesCount > 0 && (
          <section className="toolbar" aria-label="Pencarian dan filter catatan">
            <div className="toolbar-row">
              <div className="search-field">
                <label htmlFor="note-search" className="sr-only">
                  Cari catatan berdasarkan judul, isi, atau tag
                </label>
                <Search size={18} className="search-field-icon" aria-hidden="true" />
                <input
                  id="note-search"
                  type="search"
                  placeholder="Cari judul, isi, atau tag..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="search-clear-btn"
                    onClick={() => setSearchQuery('')}
                    aria-label="Hapus kata kunci pencarian"
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
                )}
              </div>

              <div>
                <label htmlFor="note-sort" className="sr-only">
                  Urutkan catatan
                </label>
                <select
                  id="note-sort"
                  className="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="updatedAt">Terbaru Diperbarui</option>
                  <option value="createdAt">Tanggal Dibuat</option>
                  <option value="title">Alfabetis (A-Z)</option>
                </select>
              </div>
            </div>

            {allTags.length > 0 && (
              <div className="tag-filter-row" role="group" aria-label="Filter berdasarkan tag">
                <button
                  type="button"
                  className="tag-filter-btn"
                  aria-pressed={selectedTag === ''}
                  onClick={() => setSelectedTag('')}
                >
                  Semua
                </button>
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className="tag-filter-btn"
                    aria-pressed={selectedTag === tag}
                    onClick={() => setSelectedTag(selectedTag === tag ? '' : tag)}
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            )}
          </section>
        )}

        {totalNotesCount === 0 ? (
          <section className="empty-state" aria-label="Belum ada catatan">
            <div className="empty-state-icon">
              <FileText size={24} aria-hidden="true" />
            </div>
            <h2>Mulai catatan pertama Anda</h2>
            <p>
              Semua catatan tersimpan langsung di browser Anda dan dapat diekspor ke file Markdown
              kapan saja.
            </p>
            <div className="empty-state-actions">
              <button type="button" className="btn btn-primary" onClick={handleAddNote}>
                <Plus size={18} aria-hidden="true" />
                <span>Buat Catatan Pertama</span>
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={17} aria-hidden="true" />
                <span>Impor File .md</span>
              </button>
            </div>
          </section>
        ) : notes.length === 0 && hasActiveFilter ? (
          <section className="empty-state" aria-label="Hasil filter kosong">
            <div className="empty-state-icon">
              <Search size={22} aria-hidden="true" />
            </div>
            <h2>Tidak ada catatan yang cocok</h2>
            <p>
              Tidak ditemukan catatan untuk filter saat ini. Coba kata kunci lain atau hapus filter
              yang aktif.
            </p>
            <div className="empty-state-actions">
              <button type="button" className="btn btn-secondary" onClick={handleResetFilters}>
                Reset Filter
              </button>
            </div>
          </section>
        ) : (
          <>
            {pinnedNotes.length > 0 && (
              <section className="notes-section" aria-labelledby="pinned-heading">
                <h2 id="pinned-heading" className="section-heading">
                  <Pin size={14} aria-hidden="true" />
                  <span>Disematkan ({pinnedNotes.length})</span>
                </h2>
                <div className="notes-grid">
                  {pinnedNotes.map((note) => (
                    <NoteCard
                      key={note.id}
                      note={note}
                      sortBy={sortBy}
                      onTogglePin={handleTogglePin}
                      onDeleteNote={onDeleteNote}
                      confirmDeleteId={confirmDeleteId}
                      setConfirmDeleteId={setConfirmDeleteId}
                    />
                  ))}
                </div>
              </section>
            )}

            {unpinnedNotes.length > 0 && (
              <section className="notes-section" aria-labelledby="all-notes-heading">
                {pinnedNotes.length > 0 && (
                  <h2 id="all-notes-heading" className="section-heading">
                    Catatan Lainnya ({unpinnedNotes.length})
                  </h2>
                )}
                <div className="notes-grid">
                  {unpinnedNotes.map((note) => (
                    <NoteCard
                      key={note.id}
                      note={note}
                      sortBy={sortBy}
                      onTogglePin={handleTogglePin}
                      onDeleteNote={onDeleteNote}
                      confirmDeleteId={confirmDeleteId}
                      setConfirmDeleteId={setConfirmDeleteId}
                    />
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </main>
    </div>
  );
}
