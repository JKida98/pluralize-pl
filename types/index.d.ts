/**
 * Picks the correct Polish plural form for a given count.
 *
 * Polish grammar uses three forms depending on the count:
 * - "one": exactly 1 (e.g. "plik")
 * - "few": the last digit is 2, 3 or 4, but the last two digits are not 12, 13 or 14 (e.g. "pliki")
 * - "many": everything else, including 0, 5-21, 25, 112 (e.g. "plików")
 *
 * Negative numbers use the same rule as their positive counterpart.
 *
 * @param {number} n - The count. Must be a finite integer (negative allowed).
 * @param {string} one - The form used when `n` is exactly 1 or -1.
 * @param {string} few - The form used for "few" counts (2, 3, 4, 22, 23, 24, ...).
 * @param {string} many - The form used for "many" counts (0, 5-21, 25, ...).
 * @returns {string} The matching word form.
 * @throws {TypeError} If `n` is not a finite integer, or any form is not a string.
 * @example
 * plural(1, 'plik', 'pliki', 'plików'); // 'plik'
 * plural(2, 'plik', 'pliki', 'plików'); // 'pliki'
 * plural(5, 'plik', 'pliki', 'plików'); // 'plików'
 */
export declare function plural(n: number, one: string, few: string, many: string): string;
/**
 * Formats a count together with its correct Polish plural form.
 *
 * @param {number} n - The count. Must be a finite integer (negative allowed).
 * @param {string} one - The form used when `n` is exactly 1 or -1.
 * @param {string} few - The form used for "few" counts (2, 3, 4, 22, 23, 24, ...).
 * @param {string} many - The form used for "many" counts (0, 5-21, 25, ...).
 * @returns {string} The count followed by the matching word form, e.g. "5 plików".
 * @throws {TypeError} If `n` is not a finite integer, or any form is not a string.
 * @example
 * pluralize(5, 'plik', 'pliki', 'plików'); // '5 plików'
 */
export declare function pluralize(n: number, one: string, few: string, many: string): string;
/**
 * Creates a reusable pluralizer function bound to a specific word's forms.
 *
 * @param {string} one - The form used when the count is exactly 1 or -1.
 * @param {string} few - The form used for "few" counts (2, 3, 4, 22, 23, 24, ...).
 * @param {string} many - The form used for "many" counts (0, 5-21, 25, ...).
 * @returns {(n: number) => string} A function that formats a count with the correct form.
 * @throws {TypeError} If any form is not a string. The returned function throws if its count is not a finite integer.
 * @example
 * const files = createPlural('plik', 'pliki', 'plików');
 * files(1); // '1 plik'
 * files(5); // '5 plików'
 */
export declare function createPlural(one: string, few: string, many: string): (n: number) => string;
