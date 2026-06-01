import "./CountryList.css";

/**
 * CountryList Component
 * @param {Object} props
 * @param {Array} props.countries - List of highlighted countries.
 * @param {Object|null} props.focusedCountry - Currently focused country.
 * @param {function} props.onCountryClick - Callback when country is clicked.
 */
export default function CountryList({ countries, focusedCountry, onCountryClick }) {
  if (countries.length === 0) {
    return null; // Don't render anything if there are no countries to show
  }

  // Sort countries alphabetically by name
  const sortedCountries = [...countries].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="country-list-panel panel animate-fade-in">
      <h2 className="panel-title">
        <span>Países do Idioma</span>
        <span className="countries-count">{countries.length}</span>
      </h2>
      <div className="countries-scroll-container">
        {sortedCountries.map((country) => {
          const isFocused = focusedCountry && focusedCountry.cca3 === country.cca3;
          
          return (
            <div
              key={country.cca3}
              className={`country-card ${isFocused ? "focused" : ""}`}
              onClick={() => onCountryClick(country)}
              title="Clique para centralizar no mapa"
            >
              {country.flagUrl ? (
                <img
                  src={country.flagUrl}
                  alt={`Bandeira de ${country.name}`}
                  className="country-flag-icon"
                />
              ) : (
                <span className="country-flag-emoji">🏳️</span>
              )}
              <div className="country-card-info">
                <h3 className="country-card-name">{country.name}</h3>
                <div className="country-card-sub">
                  <span><strong>Cap:</strong> {country.capital}</span>
                  <span><strong>Pop:</strong> {country.population.toLocaleString("pt-BR")}</span>
                </div>
              </div>
              <div className="focus-indicator">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  className="arrow-icon"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
