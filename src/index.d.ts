/**
 * Picks the correct Polish plural form for a given count.
 *
 * - "one": exactly 1 (e.g. "plik")
 * - "few": last digit 2-4, except when the last two digits are 12-14 (e.g. "pliki")
 * - "many": everything else, including 0 (e.g. "plików")
 *
 * @param n - The count. Must be a finite integer (negative allowed).
 * @param one - The form used when `n` is exactly 1 or -1.
 * @param few - The form used for "few" counts.
 * @param many - The form used for "many" counts.
 * @throws {TypeError} If `n` is not a finite integer, or any form is not a string.
 */
export declare function plural(n: number, one: string, few: string, many: string): string;

/**
 * Formats a count together with its correct Polish plural form, e.g. "5 plików".
 *
 * @param n - The count. Must be a finite integer (negative allowed).
 * @param one - The form used when `n` is exactly 1 or -1.
 * @param few - The form used for "few" counts.
 * @param many - The form used for "many" counts.
 * @throws {TypeError} If `n` is not a finite integer, or any form is not a string.
 */
export declare function pluralize(n: number, one: string, few: string, many: string): string;

/**
 * Creates a reusable pluralizer function bound to a specific word's forms.
 *
 * @param one - The form used when the count is exactly 1 or -1.
 * @param few - The form used for "few" counts.
 * @param many - The form used for "many" counts.
 * @throws {TypeError} If any form is not a string. The returned function throws if its count is not a finite integer.
 */
export declare function createPlural(one: string, few: string, many: string): (n: number) => string;
