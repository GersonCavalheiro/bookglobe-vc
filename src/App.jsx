import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import BookList from "./components/BookList";
import BookDetails from "./components/BookDetails";
import LanguageMap from "./components/LanguageMap";
import CountryList from "./components/CountryList";
import { searchBooks } from "./services/openLibraryService";
import { getCountriesByLanguage } from "./services/restCountriesService";
import { getLanguageName } from "./utils/languageMap";
import "./App.css";

export default function App() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [countries, setCountries] = useState([]);
  const [focusedCountry, setFocusedCountry] = useState(null);
  
  // Loading & Error States
  const [isLoadingBooks, setIsLoadingBooks] = useState(false);
  const [isLoadingCountries, setIsLoadingCountries] = useState(false);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);

  // Optional features state: Favorites & Search History
  const [favorites, setFavorites] = useState([]);
  const [searchHistory, setSearchHistory] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);

  // Load favorites and history from localStorage on mount
  useEffect(() => {
    try {
      const storedFavs = localStorage.getItem("bookglobe_favorites");
      if (storedFavs) setFavorites(JSON.parse(storedFavs));

      const storedHistory = localStorage.getItem("bookglobe_history");
      if (storedHistory) setSearchHistory(JSON.parse(storedHistory));
    } catch (e) {
      console.error("Failed to load local storage data:", e);
    }
  }, []);

  // Sync favorites to localStorage
  const saveFavorites = (newFavs) => {
    setFavorites(newFavs);
    localStorage.setItem("bookglobe_favorites", JSON.stringify(newFavs));
  };

  // Sync search history to localStorage
  const saveSearchHistory = (newHistory) => {
    setSearchHistory(newHistory);
    localStorage.setItem("bookglobe_history", JSON.stringify(newHistory));
  };

  // Perform Book Search
  const handleSearch = async (query) => {
    if (!query || !query.trim()) return;
    
    setIsLoadingBooks(true);
    setError(null);
    setSearched(true);
    setSelectedBook(null);
    setCountries([]);
    setFocusedCountry(null);

    try {
      const results = await searchBooks(query);
      setBooks(results);

      // Add to search history (keep top 5 unique searches)
      const cleanQuery = query.trim();
      const updatedHistory = [
        cleanQuery,
        ...searchHistory.filter((item) => item.toLowerCase() !== cleanQuery.toLowerCase()),
      ].slice(0, 5);
      saveSearchHistory(updatedHistory);
    } catch (err) {
      setError("Falha ao se conectar com a Open Library API. Por favor, tente novamente.");
      setBooks([]);
    } finally {
      setIsLoadingBooks(false);
    }
  };

  // Handle Book Selection
  const handleSelectBook = async (book) => {
    setSelectedBook(book);
    setFocusedCountry(null);
    setCountries([]);
    
    if (!book.primaryLanguage) {
      return;
    }

    const languageName = getLanguageName(book.primaryLanguage);
    if (!languageName) {
      return; // Language code not in conversion table
    }

    setIsLoadingCountries(true);
    setError(null);

    try {
      const countriesList = await getCountriesByLanguage(languageName);
      setCountries(countriesList);
    } catch (err) {
      setError("Falha ao recuperar dados geográficos. Verifique sua conexão.");
    } finally {
      setIsLoadingCountries(false);
    }
  };

  // Toggle favorite status of the current selected book
  const toggleFavorite = (book) => {
    const isFav = favorites.some((fav) => fav.id === book.id);
    let updated;
    if (isFav) {
      updated = favorites.filter((fav) => fav.id !== book.id);
    } else {
      updated = [...favorites, book];
    }
    saveFavorites(updated);
  };

  // Handle Country selection in list to focus on map
  const handleCountryClick = (country) => {
    setFocusedCountry(country);
  };

  // Clear Map and Selection
  const handleClearMap = () => {
    setSelectedBook(null);
    setCountries([]);
    setFocusedCountry(null);
  };

  const isSelectedBookFavorite = selectedBook && favorites.some((fav) => fav.id === selectedBook.id);

  return (
    <>
      <header className="animate-fade-in">
        <h1 className="app-title">BookGlobe</h1>
        <p className="app-subtitle">Explore a origem e a distribuição geográfica dos idiomas dos livros</p>
      </header>

      <main>
        {/* Search Bar & Error Alerts */}
        <div className="search-section">
          <SearchBar onSearch={handleSearch} isLoading={isLoadingBooks} />
          
          {error && (
            <div className="alert-message error animate-fade-in">
              <span className="alert-icon">⚠️</span>
              <p>{error}</p>
              <button className="alert-close" onClick={() => setError(null)}>&times;</button>
            </div>
          )}
        </div>

        {/* Quick History / Toggle Favorites Row */}
        <div className="toolbar animate-fade-in">
          {searchHistory.length > 0 && (
            <div className="search-history">
              <span className="toolbar-label">Buscas recentes:</span>
              <div className="history-tags">
                {searchHistory.map((historyQuery, index) => (
                  <button
                    key={index}
                    className="history-tag-btn"
                    onClick={() => handleSearch(historyQuery)}
                  >
                    {historyQuery}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="toolbar-actions">
            <button
              className={`toolbar-btn ${showFavorites ? "active" : ""}`}
              onClick={() => setShowFavorites(!showFavorites)}
            >
              ⭐ Meus Favoritos ({favorites.length})
            </button>
          </div>
        </div>

        {/* Dashboard Grid Container */}
        <div className="dashboard-grid">
          {/* Left Column: List & Details */}
          <div className="dashboard-col-left">
            {showFavorites ? (
              <div className="favorites-panel panel animate-fade-in">
                <h2 className="panel-title">
                  <span>Meus Livros Favoritos</span>
                  <span className="results-count">{favorites.length}</span>
                </h2>
                {favorites.length === 0 ? (
                  <p className="empty-message">Nenhum livro favoritado ainda. Pesquise um livro e clique na estrela!</p>
                ) : (
                  <div className="book-items-container">
                    {favorites.map((book) => {
                      const isSelected = selectedBook && selectedBook.id === book.id;
                      return (
                        <div
                          key={book.id}
                          className={`book-item-card ${isSelected ? "selected" : ""}`}
                          onClick={() => handleSelectBook(book)}
                        >
                          <div className="book-item-cover-wrapper">
                            {book.coverUrlMedium ? (
                              <img src={book.coverUrlMedium} alt={book.title} className="book-item-cover" />
                            ) : (
                              <div className="book-item-cover-placeholder">📖</div>
                            )}
                          </div>
                          <div className="book-item-info">
                            <h3 className="book-item-title">{book.title}</h3>
                            <p className="book-item-author">{book.authors}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <BookList
                books={books}
                selectedBook={selectedBook}
                onSelectBook={handleSelectBook}
                searched={searched}
                isLoading={isLoadingBooks}
              />
            )}

            {selectedBook && (
              <div className="selected-book-container">
                <div className="details-actions">
                  <button
                    className={`favorite-toggle-btn ${isSelectedBookFavorite ? "is-fav" : ""}`}
                    onClick={() => toggleFavorite(selectedBook)}
                  >
                    {isSelectedBookFavorite ? "★ Remover dos Favoritos" : "☆ Favoritar Obra"}
                  </button>
                </div>
                <BookDetails
                  book={selectedBook}
                  isLoadingCountries={isLoadingCountries}
                  countriesCount={countries.length}
                />
              </div>
            )}
          </div>

          {/* Right Column: Map & Country Details */}
          <div className="dashboard-col-right">
            <LanguageMap
              countries={countries}
              selectedBook={selectedBook}
              onClear={handleClearMap}
              focusedCountry={focusedCountry}
            />

            <CountryList
              countries={countries}
              focusedCountry={focusedCountry}
              onCountryClick={handleCountryClick}
            />
          </div>
        </div>
      </main>

      <footer className="animate-fade-in">
        <p>BookGlobe &copy; {new Date().getFullYear()} - Visualizador de Geografia Linguística de Obras Literárias</p>
        <p className="footer-credits">Dados fornecidos pela Open Library API e REST Countries API.</p>
      </footer>
    </>
  );
}
