import { getLanguageLabel, getLanguageName } from "../utils/languageMap";
import "./BookDetails.css";

/**
 * BookDetails Component
 * @param {Object} props
 * @param {Object|null} props.book - Selected book.
 * @param {boolean} props.isLoadingCountries - Whether country loading is active.
 * @param {number} props.countriesCount - Number of countries speaking this language.
 */
export default function BookDetails({ book, isLoadingCountries, countriesCount }) {
  if (!book) {
    return null; // Don't show if nothing is selected
  }

  const langLabel = getLanguageLabel(book.primaryLanguage);
  const langName = getLanguageName(book.primaryLanguage);

  return (
    <div className="book-details-panel panel animate-fade-in">
      <div className="details-header">
        <h2 className="panel-title">Obra Selecionada</h2>
      </div>
      
      <div className="details-content">
        <div className="details-cover-container">
          {book.coverUrlLarge ? (
            <img
              src={book.coverUrlLarge}
              alt={`Capa ampliada de ${book.title}`}
              className="details-cover-img"
            />
          ) : (
            <div className="details-cover-placeholder">
              <span>📖</span>
            </div>
          )}
        </div>
        
        <div className="details-info-section">
          <h3 className="details-title">{book.title}</h3>
          <p className="details-author">Por <span>{book.authors}</span></p>
          
          <div className="details-grid">
            <div className="details-grid-item">
              <span className="grid-label">Publicação</span>
              <span className="grid-value">{book.year}</span>
            </div>
            
            {book.publisher && (
              <div className="details-grid-item">
                <span className="grid-label">Editora</span>
                <span className="grid-value" title={book.publisher}>
                  {book.publisher}
                </span>
              </div>
            )}
            
            <div className="details-grid-item">
              <span className="grid-label">Idioma do Livro</span>
              <span className="grid-value lang-value">
                {langLabel} {book.primaryLanguage && `(${book.primaryLanguage.toUpperCase()})`}
              </span>
            </div>
          </div>
          
          <div className="details-language-analysis">
            <h4 className="analysis-heading">Análise de Distribuição</h4>
            {isLoadingCountries ? (
              <p className="analysis-text loading">Buscando países associados...</p>
            ) : !book.primaryLanguage ? (
              <p className="analysis-text warning">Sem informações de idioma para esta obra.</p>
            ) : !langName ? (
              <p className="analysis-text warning">
                Idioma <strong>{book.primaryLanguage.toUpperCase()}</strong> não mapeado nesta demonstração.
              </p>
            ) : countriesCount > 0 ? (
              <p className="analysis-text success">
                O idioma <strong>{langLabel}</strong> é falado oficialmente em <strong>{countriesCount}</strong> {countriesCount === 1 ? "país" : "países"} destacados no mapa.
              </p>
            ) : (
              <p className="analysis-text warning">
                Nenhum país encontrado para o idioma <strong>{langLabel}</strong> na REST Countries API.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
