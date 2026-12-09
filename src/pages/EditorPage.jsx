import { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import MDEditor from '@uiw/react-md-editor';
import {
  Download,
  Upload,
  Hash,
  X,
  ArrowLeft,
  Save,
  Check,
  Pin,
  Sun,
  Moon,
  AlertCircle,
} from 'lucide-react';
import { format } from 'date-fns';

export default function EditorPage({ notes, onUpdateNote, onImportNote, theme, onToggleTheme }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tagInput, setTagInput] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const [editorError, setEditorError] = useState(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const fileInputRef = useRef(null);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const activeNote = notes.find((n) => n.id === id);

  if (!activeNote) {
    return (
      <div className="editor-page-loading">
        <p>Catatan tidak ditemukan.</p>
        <button type="button" className="btn btn-primary" onClick={() => navigate('/')}>
          <ArrowLeft size={17} aria-hidden="true" />
          <span>Kembali ke Beranda</span>
        </button>
      </div>
    );
  }

  const handleSave = () => {
    try {
      localStorage.setItem('mynote_data', JSON.stringify(notes));
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2000);
    } catch {
      setEditorError('Gagal menyimpan ke penyimpanan lokal browser.');
    }
  };

  const onEditTitle = (e) => {
    onUpdateNote(
      {
        ...activeNote,
        title: e.target.value,
      },
      true
    );
  };

  const onEditBody = (value) => {
    onUpdateNote(
      {
        ...activeNote,
        body: value || '',
      },
      true
    );
  };

  const handleTogglePin = () => {
    onUpdateNote({
      ...activeNote,
      isPinned: !activeNote.isPinned,
    });
  };

  const handleAddTag = (e) => {
    if (e.key === 'Enter' && tagInput.trim() !== '') {
      e.preventDefault();
      const newTag = tagInput.trim().toLowerCase().replace(/^#/, '');
      if (newTag && !(activeNote.tags || []).includes(newTag)) {
        onUpdateNote(
          {
            ...activeNote,
            tags: [...(activeNote.tags || []), newTag],
          },
          true
        );
      }
      setTagInput('');
    } else if (e.key === 'Backspace' && tagInput === '' && (activeNote.tags || []).length > 0) {
      const nextTags = activeNote.tags.slice(0, -1);
      onUpdateNote(
        {
          ...activeNote,
          tags: nextTags,
        },
        true
      );
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    onUpdateNote(
      {
        ...activeNote,
        tags: (activeNote.tags || []).filter((tag) => tag !== tagToRemove),
      },
      true
    );
  };

  const handleExport = () => {
    const element = document.createElement('a');
    const file = new Blob([activeNote.body || ''], { type: 'text/markdown' });
    const url = URL.createObjectURL(file);
    element.href = url;
    const safeTitle = (activeNote.title || 'Catatan_Tanpa_Judul').replace(/[^\w\- ]+/g, '_');
    element.download = `${safeTitle}.md`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setEditorError(null);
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
      setEditorError('Gagal membaca file Markdown yang dipilih.');
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const text = activeNote.body || '';
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));
  const updatedTimeStr = format(new Date(activeNote.updatedAt), 'd MMM yyyy, HH:mm');

  return (
    <div className="editor-shell">
      <header className="editor-topbar">
        <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>
          <ArrowLeft size={17} aria-hidden="true" />
          <span>Semua Catatan</span>
        </button>

        <div className="editor-topbar-right">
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
            className={`btn btn-secondary btn-icon ${activeNote.isPinned ? 'btn-pin-active' : ''}`}
            onClick={handleTogglePin}
            aria-label={activeNote.isPinned ? 'Lepas sematan' : 'Sematkan catatan'}
            aria-pressed={activeNote.isPinned}
            title={activeNote.isPinned ? 'Lepas sematan' : 'Sematkan'}
          >
            <Pin size={17} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="btn btn-secondary btn-icon"
            onClick={handleExport}
            aria-label="Ekspor catatan sebagai Markdown"
            title="Ekspor .md"
          >
            <Download size={17} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="btn btn-secondary btn-icon"
            onClick={() => fileInputRef.current?.click()}
            aria-label="Impor file Markdown"
            title="Impor .md"
          >
            <Upload size={17} aria-hidden="true" />
          </button>
          <input
            type="file"
            accept=".md,.markdown,.txt"
            ref={fileInputRef}
            className="sr-only"
            onChange={handleImport}
          />

          <button
            type="button"
            className={`btn btn-primary ${isSaved ? 'save-pill-saved' : ''}`}
            onClick={handleSave}
          >
            {isSaved ? <Check size={17} aria-hidden="true" /> : <Save size={17} aria-hidden="true" />}
            <span>{isSaved ? 'Tersimpan' : 'Simpan'}</span>
          </button>
        </div>
      </header>

      {editorError && (
        <div className="status-banner" role="alert">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertCircle size={18} aria-hidden="true" />
            {editorError}
          </span>
          <button
            type="button"
            className="card-action-btn"
            onClick={() => setEditorError(null)}
            aria-label="Tutup pesan kesalahan"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      )}

      <main className="editor-surface">
        <div className="editor-head">
          <div>
            <label htmlFor="note-title-input" className="sr-only">
              Judul Catatan
            </label>
            <input
              id="note-title-input"
              type="text"
              className="title-input"
              value={activeNote.title}
              onChange={onEditTitle}
              placeholder="Judul catatan..."
            />
          </div>

          <div className="tags-row">
            <Hash size={15} className="tags-row-icon" aria-hidden="true" />
            {(activeNote.tags || []).map((tag) => (
              <span key={tag} className="tag-badge">
                <span>{tag}</span>
                <button
                  type="button"
                  className="tag-remove-btn"
                  onClick={() => handleRemoveTag(tag)}
                  aria-label={`Hapus tag ${tag}`}
                >
                  <X size={12} aria-hidden="true" />
                </button>
              </span>
            ))}
            <label htmlFor="note-tag-input" className="sr-only">
              Tambah tag baru lalu tekan Enter
            </label>
            <input
              id="note-tag-input"
              type="text"
              className="tag-input"
              placeholder="Tambah tag (Enter)..."
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleAddTag}
            />
          </div>
        </div>

        <div className="editor-body" data-color-mode={theme}>
          <MDEditor
            value={activeNote.body}
            onChange={onEditBody}
            height="100%"
            visibleDragbar={false}
            preview={isMobile ? 'edit' : 'live'}
          />
        </div>

        <footer className="editor-statusbar">
          <div className="statusbar-stats">
            <span>{wordCount} kata</span>
            <span>{charCount} karakter</span>
            <span>{wordCount === 0 ? '0 mnt baca' : `${readingTime} mnt baca`}</span>
          </div>
          <span>Diperbarui {updatedTimeStr}</span>
        </footer>
      </main>
    </div>
  );
}
