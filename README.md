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

### With a built-in word

For about 1,000 common nouns, just pass the count and the singular:

```js
import { plural, pluralize, createPlural } from 'pluralize-pl/words';

pluralize(1, 'plik'); // '1 plik'
pluralize(2, 'plik'); // '2 pliki'
pluralize(5, 'plik'); // '5 plików'
pluralize(5, 'rok');  // '5 lat'

plural(5, 'plik'); // 'plików'

const files = createPlural('plik');
files(22); // '22 pliki'
```

See [`src/word-list.js`](src/word-list.js) for the full list. In TypeScript, your editor suggests the words, and an unknown one is a compile error.

Any other word works too if you pass all three forms:

```js
pluralize(5, 'kwark', 'kwarki', 'kwarków'); // '5 kwarków'
```

### With your own forms

If you don't need the built-in words, import from `pluralize-pl` to leave the word list (about 11 kB compressed) out of your bundle:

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

### `pluralize-pl/words`

Exports the same three functions. Each also accepts a single built-in word in place of the three forms: `plural(n, word)`, `pluralize(n, word)` and `createPlural(word)`.

- Words must be in the lowercase singular, e.g. `'plik'`. A word that isn't built in throws a `RangeError`; its forms are never guessed.
- Nouns for people use the genitive for **few**, e.g. `2 użytkowników` (as in "dwóch użytkowników"). If you prefer `2 użytkownicy`, pass the three forms yourself.

## The rule

- **one** — the count is exactly `1` (or `-1`).
- **few** — the last digit of the count is `2`, `3` or `4`, but the last two digits are **not** `12`, `13` or `14`.
- **many** — everything else, including `0`, `5`–`21`, `25`, `112`.

Negative numbers follow the same rule as their positive counterpart (the sign is ignored when picking the form).

## Limitations

- Only finite integers are supported. Fractional counts (e.g. `2.5`) throw a `TypeError`, because Polish requires a fourth grammatical form for fractions (e.g. `"2,5 pliku"`) that this library does not implement.
- Non-number input (strings, `null`, `NaN`, `Infinity`, etc.) throws a `TypeError`.
- Only the words in the built-in list work on their own, and only with the `pluralize-pl/words` import. For any other word, all three forms are required.
- A missing or non-string form throws a `TypeError`, and an unknown built-in word throws a `RangeError`. `createPlural` checks this immediately, before the returned function is called.

## Adding a built-in word

In a clone of this repository, add a line to [`src/word-list.js`](src/word-list.js) with the singular, the **few** form and the **many** form:

```js
kwark: ['kwarki', 'kwarków'],
```

Then run `npm install` and `npm run build:types` to update the TypeScript types.

## License

MIT. The word list is based on the SGJP dictionary and the KWJP corpus; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
