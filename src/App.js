import React, { useState, useEffect } from 'react';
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
    <div className="min-h-screen flex flex-col bg-gradient-app">
      <header className="bg-white shadow-sm border-b border-gray-200 py-6">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-primary mb-2">
            <i className="bi bi-journal-text mr-2"></i>FluxNote
          </h1>
          <p className="text-gray-600 mb-0">반응형 메모 앱</p>
        </div>
      </header>
      
      <div className="container mx-auto px-4 py-4 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-12 gap-4 h-full">
          <aside className="lg:col-span-1 md:col-span-5 bg-white rounded-xl shadow-lg flex flex-col overflow-hidden h-[calc(100vh-200px)] min-h-[500px]">
            <div className="p-3 border-b border-gray-200">
              <SearchBar 
                searchQuery={searchQuery} 
                onSearchChange={setSearchQuery} 
              />
              <button 
                className="w-full mt-3 flex items-center justify-center bg-gradient-primary hover:bg-gradient-primary-hover text-white font-medium py-2.5 px-4 rounded-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg shadow-md"
                onClick={handleCreateNote}
              >
                <i className="bi bi-plus-circle mr-2"></i>새 노트
              </button>
            </div>
            
            <NoteList
              notes={filteredNotes}
              selectedNote={selectedNote}
              onSelectNote={handleSelectNote}
              onDeleteNote={handleDeleteNote}
            />
          </aside>

          <main className="lg:col-span-2 md:col-span-7 bg-white rounded-xl shadow-lg p-8 overflow-y-auto h-[calc(100vh-200px)] min-h-[500px]">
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
              <div className="flex flex-col items-center justify-center h-full text-center min-h-[400px]">
                <i className="bi bi-journal-plus text-6xl text-gray-400 mb-4"></i>
                <h2 className="text-primary text-2xl mb-3 font-semibold">노트를 선택하거나 새로 작성하세요</h2>
                <p className="text-gray-600 text-lg">왼쪽에서 노트를 선택하거나 "새 노트" 버튼을 클릭하세요.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;

