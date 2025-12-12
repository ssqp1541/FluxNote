import React from 'react';

const SearchBar = ({ searchQuery, onSearchChange }) => {
  return (
    <div className="relative w-full">
      <i className="bi bi-search absolute top-1/2 left-3 transform -translate-y-1/2 text-gray-500"></i>
      <input
        type="text"
        placeholder="제목 또는 내용으로 검색..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        className="w-full pl-10 pr-10 py-2.5 border-2 border-gray-200 rounded-lg text-base transition-all duration-300 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/25 bg-white"
      />
      {searchQuery && (
        <button
          className="absolute top-1/2 right-2 transform -translate-y-1/2 p-0 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded transition-all duration-200 w-6 h-6 flex items-center justify-center"
          onClick={() => onSearchChange('')}
          aria-label="검색어 지우기"
          type="button"
        >
          <i className="bi bi-x-circle text-xl"></i>
        </button>
      )}
    </div>
  );
};

export default SearchBar;

