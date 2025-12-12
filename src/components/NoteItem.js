import React from 'react';
import './NoteItem.css';

const NoteItem = ({ note, isSelected, onSelect, onDelete }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      return '오늘';
    } else if (diffDays === 2) {
      return '어제';
    } else if (diffDays <= 7) {
      return `${diffDays - 1}일 전`;
    } else {
      return date.toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    }
  };

  const preview = note.content.length > 100 
    ? note.content.substring(0, 100) + '...' 
    : note.content;

  return (
    <div 
      className={`card mb-2 note-item ${isSelected ? 'border-primary shadow-sm' : ''}`}
      onClick={onSelect}
      style={{ cursor: 'pointer', transition: 'all 0.2s ease' }}
      onMouseEnter={(e) => {
        if (!isSelected) {
          e.currentTarget.style.transform = 'translateX(4px)';
          e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
        }
      }}
      onMouseLeave={(e) => {
        if (!isSelected) {
          e.currentTarget.style.transform = 'translateX(0)';
          e.currentTarget.style.boxShadow = '';
        }
      }}
    >
      <div className="card-body p-3">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h6 className="card-title mb-0 fw-semibold text-truncate me-2" style={{ flex: 1 }}>
            {note.title || '제목 없음'}
          </h6>
          <button
            className="btn btn-sm btn-link text-danger p-0"
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            aria-label="노트 삭제"
            type="button"
          >
            <i className="bi bi-x-circle"></i>
          </button>
        </div>
        <p className="card-text text-muted small mb-2" style={{ 
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {preview || '내용 없음'}
        </p>
        <small className="text-muted">
          <i className="bi bi-clock me-1"></i>{formatDate(note.updatedAt || note.createdAt)}
        </small>
      </div>
    </div>
  );
};

export default NoteItem;

