/**
 * Describes a rejected value for an error message. Never throws, whatever the value.
 *
 * @param {unknown} value - The value to describe.
 * @returns {string} The value's type, plus its content for strings.
 */
function describe(value) {
  if (value === null) {
    return 'null';
  }
  if (typeof value === 'string') {
    return `string: ${JSON.stringify(value)}`;
  }
  return typeof value;
}

/**
 * Validates that a value is usable as a Polish plural count.
 *
 * Only finite integers are supported. Fractional values are rejected
 * because Polish requires a fourth grammatical form for them
 * (e.g. "2,5 pliku"), which this library does not implement.
 *
 * @param {unknown} n - The value to validate.
 * @throws {TypeError} If `n` is not a finite integer.
 */
function assertValidCount(n) {
  if (typeof n !== 'number') {
    throw new TypeError(`Expected a number, received ${describe(n)}`);
  }
  if (Number.isNaN(n) || !Number.isFinite(n)) {
    throw new TypeError(`Expected a finite number, received ${n}`);
  }
  if (!Number.isInteger(n)) {
    throw new TypeError(
      `Expected an integer, received ${n}. Fractional counts require a fourth Polish form ("2,5 pliku") which this library does not support.`
    );
  }
}

/**
 * Validates that all three word forms were provided.
 *
 * @param {unknown} one - The "one" form.
 * @param {unknown} few - The "few" form.
 * @param {unknown} many - The "many" form.
 * @throws {TypeError} If any form is not a string.
 */
function assertValidForms(one, few, many) {
  for (const [name, form] of Object.entries({ one, few, many })) {
    if (typeof form !== 'string') {
      throw new TypeError(
        `Expected the "${name}" form to be a string, received ${describe(form)}`
      );
    }
  }
}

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
export function plural(n, one, few, many) {
  assertValidCount(n);
  assertValidForms(one, few, many);

  const abs = Math.abs(n);

  if (abs === 1) {
    return one;
  }

  const lastDigit = abs % 10;
  const lastTwoDigits = abs % 100;

  if (lastDigit >= 2 && lastDigit <= 4 && !(lastTwoDigits >= 12 && lastTwoDigits <= 14)) {
    return few;
  }

  return many;
}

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
export function pluralize(n, one, few, many) {
  return `${n} ${plural(n, one, few, many)}`;
}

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
export function createPlural(one, few, many) {
  assertValidForms(one, few, many);

  return (n) => pluralize(n, one, few, many);
}
