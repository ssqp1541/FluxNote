import React from 'react';
import './NoteList.css';
import NoteItem from './NoteItem';

const NoteList = ({ notes, selectedNote, onSelectNote, onDeleteNote }) => {
  return (
    <div className="note-list p-3" style={{ overflowY: 'auto', flex: 1 }}>
      {notes.length === 0 ? (
        <div className="empty-state text-center py-5">
          <i className="bi bi-inbox display-4 text-muted mb-3 d-block"></i>
          <p className="text-muted mb-1">노트가 없습니다</p>
          <p className="text-muted small">새 노트를 작성해보세요!</p>
        </div>
      ) : (
        <div className="note-list-content">
          {notes.map(note => (
            <NoteItem
              key={note.id}
              note={note}
              isSelected={selectedNote && selectedNote.id === note.id}
              onSelect={() => onSelectNote(note)}
              onDelete={() => onDeleteNote(note.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default NoteList;

