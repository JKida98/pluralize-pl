# pluralize-pl

Pick the correct Polish plural form of a word based on a count — no dependencies, ES modules, built-in TypeScript types.

Polish nouns have three plural forms depending on the count (unlike English, which only has two):

| Count | Form  | Example        |
| ----- | ----- | -------------- |
| 1     | one   | `1 plik`       |
| 2, 3, 4, 22, 23, 24, ... | few | `2 pliki`, `22 pliki` |
| 0, 5–21, 25, 112, ...    | many | `5 plików`, `112 plików` |

## Install

```sh
npm install pluralize-pl
```

## Usage

```js
import { plural, pluralize, createPlural } from 'pluralize-pl';

plural(1, 'plik', 'pliki', 'plików'); // 'plik'
plural(2, 'plik', 'pliki', 'plików'); // 'pliki'
plural(5, 'plik', 'pliki', 'plików'); // 'plików'

pluralize(1, 'plik', 'pliki', 'plików'); // '1 plik'
pluralize(2, 'plik', 'pliki', 'plików'); // '2 pliki'
pluralize(5, 'plik', 'pliki', 'plików'); // '5 plików'

// Bind the word forms once and reuse the resulting function:
const files = createPlural('plik', 'pliki', 'plików');
files(1);   // '1 plik'
files(22);  // '22 pliki'
files(112); // '112 plików'
```

## API

### `plural(n, one, few, many)`

Returns just the matching word form (no number).

### `pluralize(n, one, few, many)`

Returns the count and the matching word form, e.g. `'5 plików'`.

### `createPlural(one, few, many)`

Returns a function `(n) => string` bound to the given word forms, equivalent to calling `pluralize(n, one, few, many)` each time.

## The rule

- **one** — the count is exactly `1` (or `-1`).
- **few** — the last digit of the count is `2`, `3` or `4`, but the last two digits are **not** `12`, `13` or `14`.
- **many** — everything else, including `0`, `5`–`21`, `25`, `112`.

Negative numbers follow the same rule as their positive counterpart (the sign is ignored when picking the form).

## Limitations

- Only finite integers are supported. Fractional counts (e.g. `2.5`) throw a `TypeError`, because Polish requires a fourth grammatical form for fractions (e.g. `"2,5 pliku"`) that this library does not implement.
- Non-number input (strings, `null`, `NaN`, `Infinity`, etc.) throws a `TypeError`.
- All three word forms are required. A missing or non-string form throws a `TypeError`; `createPlural` checks this immediately, before the returned function is called.

## License

MIT
