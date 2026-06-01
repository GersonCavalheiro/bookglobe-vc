import { useState } from "react";
import "./SearchBar.css";

/**
 * SearchBar Component
 * @param {Object} props
 * @param {function} props.onSearch - Callback function to trigger search.
 * @param {boolean} props.isLoading - Whether the search is currently loading.
 */
export default function SearchBar({ onSearch, isLoading }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <form className="search-bar-container animate-fade-in" onSubmit={handleSubmit}>
      <div className="search-input-wrapper">
        <svg
          className="search-icon"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Pesquise um livro por título... (ex: Dom Casmurro, Harry Potter)"
          className="search-input"
          disabled={isLoading}
        />
        {query && (
          <button
            type="button"
            className="clear-button"
            onClick={() => setQuery("")}
            title="Limpar pesquisa"
          >
            &times;
          </button>
        )}
      </div>
      <button type="submit" className="search-submit-btn" disabled={isLoading || !query.trim()}>
        {isLoading ? (
          <span className="spinner"></span>
        ) : (
          "Buscar"
        )}
      </button>
    </form>
  );
}
