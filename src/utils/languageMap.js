// Mapping ISO-639-2 (3-letter codes) to English language names used by REST Countries API.
export const languageMap = {
  // Common codes returned by Open Library
  por: "portuguese",
  eng: "english",
  spa: "spanish",
  fre: "french",
  fra: "french",
  ger: "german",
  deu: "german",
  ita: "italian",
  chi: "chinese",
  zho: "chinese",
  jpn: "japanese",
  rus: "russian",
  lat: "latin",
  gre: "greek",
  ell: "greek",
  dut: "dutch",
  nld: "dutch",
  pol: "polish",
  swe: "swedish",
  nor: "norwegian",
  dan: "danish",
  fin: "finnish",
  tur: "turkish",
  ara: "arabic",
  heb: "hebrew",
  hin: "hindi",
  kor: "korean",
  vie: "vietnamese",
  ukr: "ukrainian",
  cat: "catalan",
  glg: "galician",
  eus: "basque",
  baq: "basque",
  rum: "romanian",
  ron: "romanian",
  cze: "czech",
  ces: "czech",
  hun: "hungarian",
  slv: "slovenian",
  hrv: "croatian",
  srp: "serbian",
  bul: "bulgarian",
  slk: "slovak",
  slo: "slovak",
  est: "estonian",
  lav: "latvian",
  lit: "lithuanian",
  tha: "thai",
  ind: "indonesian",
  msa: "malay",
  may: "malay",
  ben: "bengali",
  per: "persian",
  fas: "persian",
  san: "sanskrit",
  tam: "tamil",
  tel: "telugu",
  mal: "malayalam",
  kan: "kannada",
  guj: "gujarati",
  pan: "punjabi",
};

/**
 * Normalizes language codes to lower case, trims and resolves to the country-api-friendly language name.
 * @param {string} code - The language code (typically 3-letter)
 * @returns {string|null} The language name or null if not mapped.
 */
export function getLanguageName(code) {
  if (!code) return null;
  const normalized = code.toLowerCase().trim();
  return languageMap[normalized] || null;
}

/**
 * Returns a user-friendly label for a language code.
 * @param {string} code - The language code
 * @returns {string} User-friendly language name or code if not found.
 */
export function getLanguageLabel(code) {
  if (!code) return "Desconhecido";
  const name = getLanguageName(code);
  if (name) {
    // Capitalize first letter
    return name.charAt(0).toUpperCase() + name.slice(1);
  }
  return code.toUpperCase();
}
