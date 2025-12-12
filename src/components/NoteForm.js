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
    <div className="note-form h-100 d-flex flex-column">
      <div className="note-form-header d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom">
        <h2 className="h3 fw-bold text-primary mb-0">
          <i className={`bi ${note ? 'bi-pencil-square' : 'bi-file-earmark-plus'} me-2`}></i>
          {note ? '노트 수정' : '새 노트 작성'}
        </h2>
        {note && (
          <div className="d-flex gap-2">
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleSubmit}
            >
              <i className="bi bi-check-circle me-1"></i>저장
            </button>
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={handleCancel}
            >
              <i className="bi bi-x-circle me-1"></i>취소
            </button>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="note-form-content d-flex flex-column flex-grow-1">
        <div className="mb-3">
          <label htmlFor="note-title" className="form-label fw-semibold">제목</label>
          <input
            id="note-title"
            type="text"
            placeholder="제목을 입력하세요..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="form-control form-control-lg"
            autoFocus
          />
        </div>

        <div className="mb-3 flex-grow-1 d-flex flex-column">
          <label htmlFor="note-content" className="form-label fw-semibold">내용</label>
          <textarea
            id="note-content"
            placeholder="내용을 입력하세요..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="form-control flex-grow-1"
            rows={20}
            style={{ minHeight: '400px', resize: 'vertical' }}
          />
        </div>

        {!note && (
          <div className="form-actions d-flex gap-2 mt-auto pt-3">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={!title.trim() && !content.trim()}
            >
              <i className="bi bi-save me-1"></i>저장
            </button>
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={handleCancel}
            >
              <i className="bi bi-x-circle me-1"></i>취소
            </button>
          </div>
        )}
      </form>
    </div>
  );
};

export default NoteForm;

