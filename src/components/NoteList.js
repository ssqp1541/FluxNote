import React from 'react';
import './NoteList.css';
import NoteItem from './NoteItem';

const NoteList = ({ notes, selectedNote, onSelectNote, onDeleteNote }) => {
  return (
    <div className="note-list">
      {notes.length === 0 ? (
        <div className="empty-state">
          <p>노트가 없습니다</p>
          <p className="empty-hint">새 노트를 작성해보세요!</p>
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

