import React, { useState, useEffect } from 'react';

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
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-6 pb-4 border-b-2 border-gray-200 md:flex-row flex-col md:items-center items-start gap-4">
        <h2 className="text-2xl font-bold text-primary mb-0">
          <i className={`bi ${note ? 'bi-pencil-square' : 'bi-file-earmark-plus'} mr-2`}></i>
          {note ? '노트 수정' : '새 노트 작성'}
        </h2>
        {note && (
          <div className="flex gap-2 w-full md:w-auto">
            <button
              type="button"
              className="bg-gradient-primary hover:bg-gradient-primary-hover text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg shadow-md flex-1 md:flex-none"
              onClick={handleSubmit}
            >
              <i className="bi bi-check-circle mr-1"></i>저장
            </button>
            <button
              type="button"
              className="bg-gray-600 hover:bg-gray-700 text-white font-medium py-2 px-4 rounded-lg transition-all duration-300 flex-1 md:flex-none"
              onClick={handleCancel}
            >
              <i className="bi bi-x-circle mr-1"></i>취소
            </button>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col flex-grow-1">
        <div className="mb-4">
          <label htmlFor="note-title" className="block font-semibold mb-2 text-gray-700">제목</label>
          <input
            id="note-title"
            type="text"
            placeholder="제목을 입력하세요..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 text-lg border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/25 transition-all duration-300"
            autoFocus
          />
        </div>

        <div className="mb-4 flex-grow-1 flex flex-column">
          <label htmlFor="note-content" className="block font-semibold mb-2 text-gray-700">내용</label>
          <textarea
            id="note-content"
            placeholder="내용을 입력하세요..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/25 transition-all duration-300 resize-y flex-grow-1 min-h-[400px] md:min-h-[400px]"
            rows={20}
          />
        </div>

        {!note && (
          <div className="flex gap-2 mt-auto pt-4 flex-col md:flex-row">
            <button
              type="submit"
              className="bg-gradient-primary hover:bg-gradient-primary-hover text-white font-medium py-2.5 px-4 rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg shadow-md disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none disabled:hover:shadow-md flex-1 md:flex-none"
              disabled={!title.trim() && !content.trim()}
            >
              <i className="bi bi-save mr-1"></i>저장
            </button>
            <button
              type="button"
              className="bg-gray-600 hover:bg-gray-700 text-white font-medium py-2.5 px-4 rounded-lg transition-all duration-300 flex-1 md:flex-none"
              onClick={handleCancel}
            >
              <i className="bi bi-x-circle mr-1"></i>취소
            </button>
          </div>
        )}
      </form>
    </div>
  );
};

export default NoteForm;

