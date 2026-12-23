import guestsData from '../../guests.json';

/**
 * Normalizes any guest invite code to strict lowercase without surrounding whitespace.
 * @param {string} rawCode
 * @returns {string}
 */
export function normalizeCode(rawCode = '') {
  return String(rawCode).toLowerCase().trim();
}

/**
 * Looks up a guest record from guests.json using a strictly lowercase key.
 * @param {string} rawCode
 * @returns {{ code: string, names: string, greeting: string, isGeneral: boolean } | null}
 */
export function lookupGuest(rawCode) {
  const code = normalizeCode(rawCode);
  if (!code) return null;

  const entry = guestsData[code];
  if (!entry) return null;

  const isGeneral = Boolean(entry.isGeneral);
  const names = typeof entry.names === 'string' ? entry.names : '';

  return {
    code,
    names,
    greeting:
      entry.greeting ||
      (isGeneral ? 'Warmest welcome to you!' : `Warmest welcome, ${names || code}!`),
    isGeneral,
  };
}

export { guestsData };
