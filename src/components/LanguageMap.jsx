import { useEffect } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "./LanguageMap.css";

// Helper component to dynamically change map bounds when countries change
function MapController({ countries, focusedCountry }) {
  const map = useMap();

  // Pan and zoom to focused country when clicked in the list
  useEffect(() => {
    if (focusedCountry) {
      map.setView(focusedCountry.latlng, 5, {
        animate: true,
        duration: 1.0,
      });
    }
  }, [focusedCountry, map]);

  // Adjust bounds to fit all countries when list changes
  useEffect(() => {
    if (countries && countries.length > 0) {
      // Create Leaflet LatLng bounds containing all country points
      const points = countries.map((c) => c.latlng);
      const bounds = L.latLngBounds(points);
      
      // Animate map to fit all markers
      map.fitBounds(bounds, {
        padding: [60, 60],
        maxZoom: 5,
        animate: true,
        duration: 1.2,
      });
    } else {
      // Zoom out to global view if no countries are highlighted
      map.setView([20, 0], 2, {
        animate: true,
        duration: 1.2,
      });
    }
  }, [countries, map]);

  return null;
}

/**
 * LanguageMap Component
 * @param {Object} props
 * @param {Array} props.countries - List of countries to display on the map.
 * @param {Object|null} props.selectedBook - The currently selected book.
 * @param {function} props.onClear - Callback to clear the map/selection.
 * @param {Object|null} props.focusedCountry - The country focused by sidebar click.
 */
export default function LanguageMap({ countries, selectedBook, onClear, focusedCountry }) {
  // Helper to scale circle radius based on country population
  const getRadius = (population) => {
    if (!population) return 8;
    // Square root scaling to avoid huge differences
    const size = Math.sqrt(population / 1000000) * 1.5;
    return Math.max(8, Math.min(22, size + 8));
  };

  return (
    <div className="language-map-wrapper panel animate-fade-in">
      <div className="map-header">
        <h2 className="panel-title">
          <svg
            className="panel-title-icon"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
            />
          </svg>
          Distribuição Geográfica
        </h2>
        {selectedBook && (
          <button className="clear-map-btn" onClick={onClear} title="Limpar seleção e mapa">
            Limpar Mapa
          </button>
        )}
      </div>

      <div className="map-container-outer">
        <MapContainer
          center={[20, 0]}
          zoom={2}
          minZoom={1.5}
          maxZoom={10}
          scrollWheelZoom={true}
          style={{ height: "450px", width: "100%" }}
        >
          {/* Beautiful Dark Matter tile layer by CartoDB */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          
          {/* Custom controller to fit bounds of country points */}
          <MapController countries={countries} />

          {/* Render markers for each speaking country */}
          {countries.map((country) => (
            <CircleMarker
              key={country.cca3}
              center={country.latlng}
              radius={getRadius(country.population)}
              pathOptions={{
                color: "#2dd4bf", // teal border
                fillColor: "#0d9488", // darker teal fill
                fillOpacity: 0.6,
                weight: 2,
              }}
            >
              <Popup>
                <div className="map-popup-card">
                  <div className="popup-title-row">
                    {country.flagUrl && (
                      <img src={country.flagUrl} alt={`Bandeira de ${country.name}`} className="popup-flag" />
                    )}
                    <h3>{country.name}</h3>
                  </div>
                  <div className="popup-details">
                    <p><strong>Capital:</strong> {country.capital}</p>
                    <p><strong>Região:</strong> {country.region} ({country.subregion})</p>
                    <p><strong>População:</strong> {country.population.toLocaleString("pt-BR")}</p>
                    <p className="popup-languages">
                      <strong>Idiomas:</strong> {country.languages.join(", ")}
                    </p>
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
        
        {countries.length === 0 && selectedBook && selectedBook.primaryLanguage && (
          <div className="map-overlay-message warning">
            Nenhum país encontrado para o idioma "{selectedBook.primaryLanguage.toUpperCase()}" na REST Countries API.
          </div>
        )}
        
        {countries.length === 0 && !selectedBook && (
          <div className="map-overlay-message info">
            Selecione um livro na lista para visualizar no mapa.
          </div>
        )}
      </div>
    </div>
  );
}
