import React, { useState, useEffect } from 'react';
import './NoteForm.css';

const NoteForm = ({ note, onSave, onCancel }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (note) {
      setTitle(note.title || '');
      setContent(note.content || '');
    } else {
      setTitle('');
      setContent('');
    }
  }, [note]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() || content.trim()) {
      onSave({
        title: title.trim(),
        content: content.trim()
      });
      setTitle('');
      setContent('');
    }
  };

  const handleCancel = () => {
    if (note) {
      setTitle(note.title || '');
      setContent(note.content || '');
    } else {
      setTitle('');
      setContent('');
    }
    onCancel();
  };

  return (
    <div className="note-form">
      <div className="note-form-header">
        <h2>{note ? '노트 수정' : '새 노트 작성'}</h2>
        {note && (
          <div className="note-form-actions">
            <button
              type="button"
              className="btn btn-edit"
              onClick={handleSubmit}
            >
              저장
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={handleCancel}
            >
              취소
            </button>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="note-form-content">
        <div className="form-group">
          <input
            type="text"
            placeholder="제목을 입력하세요..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="form-input form-title"
            autoFocus
          />
        </div>

        <div className="form-group">
          <textarea
            placeholder="내용을 입력하세요..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="form-input form-textarea"
            rows={20}
          />
        </div>

        {!note && (
          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={!title.trim() && !content.trim()}
            >
              저장
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleCancel}
            >
              취소
            </button>
          </div>
        )}
      </form>
    </div>
  );
};

export default NoteForm;

