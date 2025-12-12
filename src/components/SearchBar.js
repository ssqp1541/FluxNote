import React from 'react';
import './SearchBar.css';

const SearchBar = ({ searchQuery, onSearchChange }) => {
  return (
    <div className="search-bar position-relative">
      <i className="bi bi-search position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
      <input
        type="text"
        placeholder="제목 또는 내용으로 검색..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        className="form-control ps-5 pe-5"
      />
      {searchQuery && (
        <button
          className="btn btn-link position-absolute top-50 end-0 translate-middle-y p-0 me-2 text-muted text-decoration-none"
          onClick={() => onSearchChange('')}
          aria-label="검색어 지우기"
          type="button"
        >
          <i className="bi bi-x-circle fs-5"></i>
        </button>
      )}
    </div>
  );
};

export default SearchBar;

