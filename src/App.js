import React, { useState, useEffect } from 'react';
import './App.css';
import NoteList from './components/NoteList';
import NoteForm from './components/NoteForm';
import SearchBar from './components/SearchBar';

function App() {
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  // 로컬 스토리지에서 노트 불러오기
  useEffect(() => {
    const savedNotes = localStorage.getItem('notes');
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  // 노트가 변경될 때마다 로컬 스토리지에 저장
  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  // 새 노트 생성
  const handleCreateNote = () => {
    setSelectedNote(null);
    setIsEditing(true);
  };

  // 노트 선택
  const handleSelectNote = (note) => {
    setSelectedNote(note);
    setIsEditing(false);
  };

  // 노트 저장
  const handleSaveNote = (noteData) => {
    if (selectedNote) {
      // 기존 노트 수정
      setNotes(notes.map(note => 
        note.id === selectedNote.id 
          ? { ...note, ...noteData, updatedAt: new Date().toISOString() }
          : note
      ));
    } else {
      // 새 노트 생성
      const newNote = {
        id: Date.now().toString(),
        ...noteData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setNotes([...notes, newNote]);
    }
    setSelectedNote(null);
    setIsEditing(false);
  };

  // 노트 삭제
  const handleDeleteNote = (noteId) => {
    if (window.confirm('이 노트를 삭제하시겠습니까?')) {
      setNotes(notes.filter(note => note.id !== noteId));
      if (selectedNote && selectedNote.id === noteId) {
        setSelectedNote(null);
        setIsEditing(false);
      }
    }
  };

  // 노트 수정 모드로 전환
  const handleEditNote = () => {
    setIsEditing(true);
  };

  // 검색 필터링
  const filteredNotes = notes.filter(note => {
    const query = searchQuery.toLowerCase();
    return (
      note.title.toLowerCase().includes(query) ||
      note.content.toLowerCase().includes(query)
    );
  });

  return (
    <div className="app">
      <header className="app-header bg-white shadow-sm border-bottom">
        <div className="container-fluid">
          <h1 className="display-5 fw-bold text-primary mb-2">
            <i className="bi bi-journal-text me-2"></i>FluxNote
          </h1>
          <p className="text-muted mb-0">반응형 메모 앱</p>
        </div>
      </header>
      
      <div className="app-container container-fluid py-4">
        <div className="row g-3 h-100">
          <aside className="col-lg-4 col-md-5 sidebar">
            <div className="sidebar-header p-3 border-bottom">
              <SearchBar 
                searchQuery={searchQuery} 
                onSearchChange={setSearchQuery} 
              />
              <button 
                className="btn btn-primary w-100 mt-3 d-flex align-items-center justify-content-center"
                onClick={handleCreateNote}
              >
                <i className="bi bi-plus-circle me-2"></i>새 노트
              </button>
            </div>
            
            <NoteList
              notes={filteredNotes}
              selectedNote={selectedNote}
              onSelectNote={handleSelectNote}
              onDeleteNote={handleDeleteNote}
            />
          </aside>

          <main className="col-lg-8 col-md-7 main-content">
            {isEditing || selectedNote ? (
              <NoteForm
                note={selectedNote}
                onSave={handleSaveNote}
                onCancel={() => {
                  setIsEditing(false);
                  if (!selectedNote) {
                    setSelectedNote(null);
                  }
                }}
              />
            ) : (
              <div className="welcome-message d-flex flex-column align-items-center justify-content-center h-100 text-center">
                <i className="bi bi-journal-plus display-1 text-muted mb-4"></i>
                <h2 className="text-primary mb-3">노트를 선택하거나 새로 작성하세요</h2>
                <p className="text-muted fs-5">왼쪽에서 노트를 선택하거나 "새 노트" 버튼을 클릭하세요.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;

