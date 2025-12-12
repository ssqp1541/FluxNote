import React from 'react';
import NoteItem from './NoteItem';

const NoteList = ({ notes, selectedNote, onSelectNote, onDeleteNote }) => {
  return (
    <div className="p-3 overflow-y-auto flex-1">
      {notes.length === 0 ? (
        <div className="text-center py-12 px-4">
          <i className="bi bi-inbox text-5xl text-gray-400 mb-3 block"></i>
          <p className="text-gray-600 mb-1">노트가 없습니다</p>
          <p className="text-gray-500 text-sm">새 노트를 작성해보세요!</p>
        </div>
      ) : (
        <div className="p-2">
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

