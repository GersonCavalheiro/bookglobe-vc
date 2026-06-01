/**
 * Service to interact with the Open Library API.
 */

const BASE_URL = "https://openlibrary.org";

/**
 * Searches for books by title or general query.
 * @param {string} query - The search query.
 * @returns {Promise<Array>} A promise that resolves to an array of formatted book objects.
 */
export async function searchBooks(query) {
  if (!query || !query.trim()) return [];

  const url = `${BASE_URL}/search.json?q=${encodeURIComponent(query.trim())}&limit=50`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Open Library API responded with status: ${response.status}`);
    }
    
    const data = await response.json();
    if (!data.docs) return [];

    // Map raw doc structure to a clean object schema for the frontend
    return data.docs.map((doc) => {
      const languages = doc.language || [];
      const primaryLanguage = languages[0] || null;
      
      return {
        id: doc.key, // unique identifier e.g., "/works/OL1234W"
        title: doc.title || "Sem título",
        authors: doc.author_name ? doc.author_name.join(", ") : "Autor desconhecido",
        year: doc.first_publish_year || "Ano desconhecido",
        languages: languages,
        primaryLanguage: primaryLanguage,
        coverId: doc.cover_i || null,
        coverUrlMedium: doc.cover_i 
          ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg` 
          : null,
        coverUrlLarge: doc.cover_i 
          ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg` 
          : null,
        // Optional additions: publisher, subject, etc.
        publisher: doc.publisher ? doc.publisher[0] : null,
      };
    });
  } catch (error) {
    console.error("Error searching books in Open Library:", error);
    throw error;
  }
}
