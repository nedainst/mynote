import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import MDEditor from '@uiw/react-md-editor';
import { Download, Upload, Hash, X, ArrowLeft, Save, Check } from 'lucide-react';

export default function EditorPage({ notes, onUpdateNote, onImportNote }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tagInput, setTagInput] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const fileInputRef = useRef(null);

  const activeNote = notes.find(n => n.id === id);

  useEffect(() => {
    if (notes.length > 0 && !activeNote) {
      navigate('/');
    }
  }, [notes, activeNote, navigate]);

  if (!activeNote) {
    return <div className="editor-page-loading">Memuat...</div>;
  }

  const handleSave = () => {
    // Memaksa penulisan ke localStorage meskipun state sudah otomatis tersimpan
    localStorage.setItem('mynote_data', JSON.stringify(notes));
    
    // Tampilkan indikator visual
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
    }, 2000);
  };

  const onEditTitle = (e) => {
    onUpdateNote({
      ...activeNote,
      title: e.target.value,
      updatedAt: Date.now(),
    });
  };

  const onEditBody = (value) => {
    onUpdateNote({
      ...activeNote,
      body: value,
      updatedAt: Date.now(),
    });
  };

  const handleAddTag = (e) => {
    if (e.key === 'Enter' && tagInput.trim() !== '') {
      const newTag = tagInput.trim().toLowerCase();
      if (!activeNote.tags.includes(newTag)) {
        onUpdateNote({
          ...activeNote,
          tags: [...(activeNote.tags || []), newTag],
          updatedAt: Date.now(),
        });
      }
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    onUpdateNote({
      ...activeNote,
      tags: activeNote.tags.filter(tag => tag !== tagToRemove),
      updatedAt: Date.now(),
    });
  };

  const handleExport = () => {
    const element = document.createElement("a");
    const file = new Blob([activeNote.body], { type: 'text/markdown' });
    element.href = URL.createObjectURL(file);
    element.download = `${activeNote.title || 'Untitled_Note'}.md`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target.result;
      const title = file.name.replace(/\.md$/, '');
      
      onImportNote({
        title,
        body: content,
        isPinned: false,
        tags: ['imported'],
      });
      navigate('/');
    };
    reader.readAsText(file);
    e.target.value = null;
  };

  const text = activeNote.body || '';
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;
  const readingTime = Math.ceil(wordCount / 200);

  return (
    <div className="editor-page">
      <div className="editor-page-container">
        
        <div className="editor-top-nav">
          <button className="back-btn" onClick={() => navigate('/')}>
            <ArrowLeft size={18} />
            <span>Kembali ke Beranda</span>
          </button>
        </div>

        <div className="editor-area full-screen-editor">
          <div className="editor-header-wrapper">
            <div className="editor-header">
              <input
                type="text"
                className="title-input"
                value={activeNote.title}
                onChange={onEditTitle}
                placeholder="Judul Catatan..."
              />
              <div className="editor-actions">
                <button 
                  className="icon-btn save-btn" 
                  onClick={handleSave} 
                  title="Simpan Catatan"
                  style={{ 
                    backgroundColor: isSaved ? 'rgba(16, 185, 129, 0.2)' : 'rgba(99, 102, 241, 0.2)',
                    borderColor: isSaved ? 'rgba(16, 185, 129, 0.5)' : 'rgba(99, 102, 241, 0.5)',
                    color: isSaved ? '#34d399' : '#a5b4fc',
                    width: 'auto',
                    padding: '0.6rem 1rem',
                    gap: '0.5rem',
                    fontWeight: '600'
                  }}
                >
                  {isSaved ? <Check size={18} /> : <Save size={18} />}
                  <span>{isSaved ? 'Tersimpan' : 'Simpan'}</span>
                </button>
                
                <div style={{ width: '1px', background: 'var(--glass-border)', margin: '0 0.5rem' }}></div>
                
                <button className="icon-btn" onClick={handleExport} title="Export as Markdown">
                  <Download size={18} />
                </button>
                <button className="icon-btn" onClick={() => fileInputRef.current.click()} title="Import Markdown">
                  <Upload size={18} />
                </button>
                <input 
                  type="file" 
                  accept=".md" 
                  ref={fileInputRef} 
                  style={{ display: 'none' }} 
                  onChange={handleImport}
                />
              </div>
            </div>
            
            <div className="tags-container">
              <Hash size={16} className="tag-icon" />
              <div className="tags-list">
                {(activeNote.tags || []).map(tag => (
                  <span key={tag} className="tag-badge">
                    {tag}
                    <button onClick={() => handleRemoveTag(tag)}><X size={12}/></button>
                  </span>
                ))}
                <input 
                  type="text" 
                  className="tag-input" 
                  placeholder="Tambah tag..." 
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleAddTag}
                />
              </div>
            </div>
          </div>
          
          <div className="editor-content" data-color-mode="dark">
            <MDEditor
              value={activeNote.body}
              onChange={onEditBody}
              height="100%"
              visibleDragbar={false}
              preview="live"
            />
          </div>

          <div className="editor-footer">
            <div className="stat-item">{wordCount} kata</div>
            <div className="stat-item">{charCount} karakter</div>
            <div className="stat-item">{readingTime} mnt baca</div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
