import React from 'react';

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
      className={`mb-2 p-3 rounded-lg cursor-pointer transition-all duration-200 bg-gray-50 border-2 ${
        isSelected 
          ? 'bg-gradient-to-br from-primary/10 to-secondary/10 border-primary shadow-md' 
          : 'border-transparent hover:bg-gray-100 hover:translate-x-1 hover:shadow-md'
      }`}
      onClick={onSelect}
    >
      <div className="flex justify-between items-start mb-2">
        <h6 className="text-base font-semibold truncate mr-2 flex-1 mb-0 text-gray-800">
          {note.title || '제목 없음'}
        </h6>
        <button
          className="text-red-500 p-0 w-6 h-6 flex items-center justify-center rounded transition-all duration-200 hover:bg-red-500 hover:text-white flex-shrink-0"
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
      <p className="text-gray-600 text-sm mb-2 line-clamp-2 leading-relaxed">
        {preview || '내용 없음'}
      </p>
      <small className="text-gray-500 text-xs">
        <i className="bi bi-clock mr-1"></i>{formatDate(note.updatedAt || note.createdAt)}
      </small>
    </div>
  );
};

export default NoteItem;

