/**
 * Service to interact with the REST Countries API.
 */

const BASE_URL = "https://restcountries.com/v3.1";

/**
 * Fetches countries that speak a specific language.
 * @param {string} languageName - The name of the language in English (e.g., "portuguese").
 * @returns {Promise<Array>} A promise that resolves to an array of formatted country objects.
 */
export async function getCountriesByLanguage(languageName) {
  if (!languageName || !languageName.trim()) return [];

  const url = `${BASE_URL}/lang/${encodeURIComponent(languageName.trim().toLowerCase())}`;
  
  try {
    const response = await fetch(url);
    
    // REST Countries returns a 404 if no countries match the query
    if (response.status === 404) {
      return [];
    }
    
    if (!response.ok) {
      throw new Error(`REST Countries API responded with status: ${response.status}`);
    }
    
    const data = await response.json();
    if (!Array.isArray(data)) return [];

    return data.map((country) => {
      // Map to a clean country object
      return {
        cca3: country.cca3,
        name: country.name?.common || "Desconhecido",
        officialName: country.name?.official || "Desconhecido",
        capital: country.capital ? country.capital.join(", ") : "Sem capital",
        region: country.region || "Desconhecida",
        subregion: country.subregion || "",
        latlng: country.latlng || [0, 0], // coordinates [lat, lng]
        flagUrl: country.flags?.svg || country.flags?.png || null,
        population: country.population || 0,
        languages: country.languages ? Object.values(country.languages) : [],
      };
    });
  } catch (error) {
    console.error(`Error fetching countries for language ${languageName}:`, error);
    throw error;
  }
}
