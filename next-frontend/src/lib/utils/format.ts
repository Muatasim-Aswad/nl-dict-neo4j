/**
 * Text formatting and manipulation utilities
 */

/**
 * Capitalizes the first letter of a string
 */
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * Converts camelCase or PascalCase to readable text
 */
export function camelToReadable(str: string): string {
  return str
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (str) => str.toUpperCase())
    .trim();
}

/**
 * Formats a word type for display
 */
export function formatWordType(type: string): string {
  return type
    .split("_")
    .map((word) => capitalize(word))
    .join(" ");
}

/**
 * Formats a relationship type for display
 */
export function formatRelationshipType(type: string): string {
  return type
    .replace(/_/g, " ")
    .replace(/OF$/i, "")
    .toLowerCase()
    .split(" ")
    .map((word) => capitalize(word))
    .join(" ");
}

/**
 * Truncates text to a specified length with ellipsis
 */
export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trim() + "...";
}

/**
 * Highlights search terms in text
 */
export function highlightText(text: string, searchTerm: string): string {
  if (!searchTerm) return text;

  const regex = new RegExp(`(${searchTerm})`, "gi");
  return text.replace(regex, "<mark>$1</mark>");
}

/**
 * Removes diacritics from text for search comparison
 */
export function removeDiacritics(text: string): string {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

/**
 * Formats a number with proper locale formatting
 */
export function formatNumber(num: number, locale: string = "en-US"): string {
  return new Intl.NumberFormat(locale).format(num);
}

/**
 * Pluralizes a word based on count
 */
export function pluralize(word: string, count: number, plural?: string): string {
  if (count === 1) return word;
  return plural || `${word}s`;
}

/**
 * Generates initials from a name or text
 */
export function getInitials(text: string, maxLength: number = 2): string {
  return text
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase())
    .slice(0, maxLength)
    .join("");
}

/**
 * Converts text to slug format (URL-friendly)
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Checks if text contains Dutch characters
 */
export function containsDutchChars(text: string): boolean {
  const dutchChars = /[àáâãäåæçèéêëìíîïðñòóôõöøùúûüýþÿ]/i;
  return dutchChars.test(text);
}

/**
 * Validates Dutch word format
 */
export function isValidDutchWord(word: string): boolean {
  // Basic validation: only letters, hyphens, and apostrophes
  const dutchWordPattern =
    /^[a-zA-ZàáâãäåæçèéêëìíîïðñòóôõöøùúûüýþÿÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖØÙÚÛÜÝÞŸ\-']+$/;
  return dutchWordPattern.test(word.trim());
}
