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
      className={`note-item ${isSelected ? 'selected' : ''}`}
      onClick={onSelect}
    >
      <div className="note-item-header">
        <h3 className="note-item-title">{note.title || '제목 없음'}</h3>
        <button
          className="btn-delete-item"
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          aria-label="노트 삭제"
        >
          ×
        </button>
      </div>
      <p className="note-item-preview">{preview || '내용 없음'}</p>
      <span className="note-item-date">{formatDate(note.updatedAt || note.createdAt)}</span>
    </div>
  );
};

export default NoteItem;

