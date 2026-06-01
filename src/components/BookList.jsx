import { getLanguageLabel } from "../utils/languageMap";
import "./BookList.css";

/**
 * BookList Component
 * @param {Object} props
 * @param {Array} props.books - List of books to show.
 * @param {Object|null} props.selectedBook - Currently active book.
 * @param {function} props.onSelectBook - Select book callback.
 * @param {boolean} props.searched - Whether a search has occurred.
 * @param {boolean} props.isLoading - Whether the search is currently loading.
 */
export default function BookList({ books, selectedBook, onSelectBook, searched, isLoading }) {
  if (isLoading) {
    return (
      <div className="book-list-status">
        <div className="skeleton-loader">
          <div className="skeleton-item"></div>
          <div className="skeleton-item"></div>
          <div className="skeleton-item"></div>
        </div>
      </div>
    );
  }

  if (searched && books.length === 0) {
    return (
      <div className="book-list-status error animate-fade-in">
        <svg
          className="status-icon"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
        <p className="status-text">Nenhum livro encontrado</p>
        <p className="status-subtext">Verifique a ortografia ou tente termos mais genéricos.</p>
      </div>
    );
  }

  if (!searched && books.length === 0) {
    return (
      <div className="book-list-status info animate-fade-in">
        <svg
          className="status-icon info-icon"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
          />
        </svg>
        <p className="status-text">Pesquise por uma obra</p>
        <p className="status-subtext">Digite o título de um livro acima para iniciar sua exploração.</p>
      </div>
    );
  }

  return (
    <div className="book-list-panel panel animate-fade-in">
      <h2 className="panel-title">
        <span>Resultados</span>
        <span className="results-count">{books.length}</span>
      </h2>
      <div className="book-items-container">
        {books.map((book) => {
          const isSelected = selectedBook && selectedBook.id === book.id;
          const langLabel = getLanguageLabel(book.primaryLanguage);
          
          return (
            <div
              key={book.id}
              className={`book-item-card ${isSelected ? "selected" : ""}`}
              onClick={() => onSelectBook(book)}
            >
              <div className="book-item-cover-wrapper">
                {book.coverUrlMedium ? (
                  <img
                    src={book.coverUrlMedium}
                    alt={`Capa de ${book.title}`}
                    className="book-item-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="book-item-cover-placeholder">
                    <span>📖</span>
                  </div>
                )}
              </div>
              <div className="book-item-info">
                <h3 className="book-item-title" title={book.title}>
                  {book.title}
                </h3>
                <p className="book-item-author" title={book.authors}>
                  {book.authors}
                </p>
                <div className="book-item-meta">
                  <span className="book-item-year">{book.year}</span>
                  {book.primaryLanguage && (
                    <span className="book-item-lang-badge" title={`Código original: ${book.primaryLanguage}`}>
                      {langLabel}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
