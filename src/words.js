import {
  plural as pluralFromForms,
  pluralize as pluralizeFromForms,
  createPlural as createFromForms,
} from './index.js';
import { WORDS } from './word-list.js';

/** @typedef {keyof typeof WORDS} Word A noun from the built-in list, in the singular. */

/**
 * Returns all three forms, looking them up when only the singular was given.
 *
 * @param {string} one - The singular.
 * @param {string} [few] - The "few" form.
 * @param {string} [many] - The "many" form.
 * @returns {[one: string, few: string, many: string]} The three forms.
 * @throws {TypeError} If a single word was given and it is not a string.
 * @throws {RangeError} If a single word was given and it is not in the built-in list.
 */
function resolveForms(one, few, many) {
  if (few !== undefined || many !== undefined) {
    // Incomplete forms are rejected by the functions in index.js.
    return [one, /** @type {string} */ (few), /** @type {string} */ (many)];
  }
  if (typeof one !== 'string') {
    throw new TypeError(
      `Expected the word to be a string, received ${one === null ? 'null' : typeof one}`
    );
  }
  if (!Object.hasOwn(WORDS, one)) {
    throw new RangeError(
      `Unknown word ${JSON.stringify(one)}. Use the lowercase singular of a built-in word, or pass all three forms: 'plik', 'pliki', 'plików'.`
    );
  }
  const [knownFew, knownMany] = WORDS[/** @type {Word} */ (one)];
  return [one, knownFew, knownMany];
}

/**
 * Picks the correct Polish plural form for a given count.
 *
 * Pass a built-in word on its own, or all three forms for any other word.
 *
 * @overload
 * @param {number} n - The count. Must be a finite integer (negative allowed).
 * @param {Word} word - A built-in word, in the lowercase singular.
 * @returns {string} The matching word form.
 */
/**
 * @overload
 * @param {number} n - The count. Must be a finite integer (negative allowed).
 * @param {string} one - The form used when `n` is exactly 1 or -1.
 * @param {string} few - The form used for "few" counts (2, 3, 4, 22, 23, 24, ...).
 * @param {string} many - The form used for "many" counts (0, 5-21, 25, ...).
 * @returns {string} The matching word form.
 */
/**
 * @param {number} n
 * @param {string} one
 * @param {string} [few]
 * @param {string} [many]
 * @returns {string}
 */
export function plural(n, one, few, many) {
  return pluralFromForms(n, ...resolveForms(one, few, many));
}

/**
 * Formats a count together with its correct Polish plural form, e.g. "5 plików".
 *
 * Pass a built-in word on its own, or all three forms for any other word.
 *
 * @overload
 * @param {number} n - The count. Must be a finite integer (negative allowed).
 * @param {Word} word - A built-in word, in the lowercase singular.
 * @returns {string} The count followed by the matching word form.
 */
/**
 * @overload
 * @param {number} n - The count. Must be a finite integer (negative allowed).
 * @param {string} one - The form used when `n` is exactly 1 or -1.
 * @param {string} few - The form used for "few" counts (2, 3, 4, 22, 23, 24, ...).
 * @param {string} many - The form used for "many" counts (0, 5-21, 25, ...).
 * @returns {string} The count followed by the matching word form.
 */
/**
 * @param {number} n
 * @param {string} one
 * @param {string} [few]
 * @param {string} [many]
 * @returns {string}
 */
export function pluralize(n, one, few, many) {
  return pluralizeFromForms(n, ...resolveForms(one, few, many));
}

/**
 * Creates a reusable function that formats a count with one specific word.
 *
 * Pass a built-in word on its own, or all three forms for any other word.
 *
 * @overload
 * @param {Word} word - A built-in word, in the lowercase singular.
 * @returns {(n: number) => string} A function that formats a count with the correct form.
 */
/**
 * @overload
 * @param {string} one - The form used when the count is exactly 1 or -1.
 * @param {string} few - The form used for "few" counts (2, 3, 4, 22, 23, 24, ...).
 * @param {string} many - The form used for "many" counts (0, 5-21, 25, ...).
 * @returns {(n: number) => string} A function that formats a count with the correct form.
 */
/**
 * @param {string} one
 * @param {string} [few]
 * @param {string} [many]
 * @returns {(n: number) => string}
 */
export function createPlural(one, few, many) {
  return createFromForms(...resolveForms(one, few, many));
}
