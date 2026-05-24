import React, { useState, useRef } from 'react';
import MDEditor from '@uiw/react-md-editor';
import { PenTool, Download, Upload, Hash, X } from 'lucide-react';

export default function Editor({ activeNote, onUpdateNote, onImportNote }) {
  const [tagInput, setTagInput] = useState('');
  const fileInputRef = useRef(null);

  if (!activeNote) {
    return (
      <div className="editor-area">
        <div className="empty-state">
          <PenTool />
          <h2>No Note Selected</h2>
          <p>Select a note from the sidebar or create a new one.</p>
        </div>
      </div>
    );
  }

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
    };
    reader.readAsText(file);
    e.target.value = null; // reset input
  };

  // Calculate statistics
  const text = activeNote.body || '';
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;
  // Average reading speed is ~200 words per minute
  const readingTime = Math.ceil(wordCount / 200);

  return (
    <div className="editor-area">
      <div className="editor-header-wrapper">
        <div className="editor-header">
          <input
            type="text"
            className="title-input"
            value={activeNote.title}
            onChange={onEditTitle}
            placeholder="Note Title..."
          />
          <div className="editor-actions">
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
              placeholder="Add tag..." 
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
        <div className="stat-item">{wordCount} words</div>
        <div className="stat-item">{charCount} characters</div>
        <div className="stat-item">{readingTime} min read</div>
      </div>
    </div>
  );
}
