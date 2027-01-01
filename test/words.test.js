import { test } from 'node:test';
import assert from 'node:assert/strict';
import { plural, pluralize, createPlural } from 'pluralize-pl/words';
import { pluralize as pluralizeFromForms } from 'pluralize-pl';

test('words: a count and a built-in word are enough', () => {
  assert.equal(pluralize(1, 'plik'), '1 plik');
  assert.equal(pluralize(2, 'plik'), '2 pliki');
  assert.equal(pluralize(5, 'plik'), '5 plików');
  assert.equal(pluralize(0, 'plik'), '0 plików');
  assert.equal(pluralize(22, 'plik'), '22 pliki');
  assert.equal(pluralize(112, 'plik'), '112 plików');
  assert.equal(plural(5, 'plik'), 'plików');
});

test('words: createPlural binds a built-in word', () => {
  const files = createPlural('plik');
  assert.equal(files(1), '1 plik');
  assert.equal(files(2), '2 pliki');
  assert.equal(files(5), '5 plików');
});

test('words: irregular nouns', () => {
  const cases = [
    ['rok', 'lata', 'lat'],
    ['dzień', 'dni', 'dni'],
    ['tydzień', 'tygodnie', 'tygodni'],
    ['miesiąc', 'miesiące', 'miesięcy'],
    ['dziecko', 'dzieci', 'dzieci'],
    ['pies', 'psy', 'psów'],
    ['noc', 'noce', 'nocy'],
    ['rzecz', 'rzeczy', 'rzeczy'],
    ['procent', 'procent', 'procent'],
    ['e-mail', 'e-maile', 'e-maili'],
    ['ręka', 'ręce', 'rąk'],
    ['imię', 'imiona', 'imion'],
    ['okno', 'okna', 'okien'],
    ['sieć', 'sieci', 'sieci'],
    ['koc', 'koce', 'koców'],
  ];
  for (const [word, few, many] of cases) {
    assert.equal(plural(1, word), word);
    assert.equal(plural(2, word), few);
    assert.equal(plural(5, word), many);
  }
});

test('words: nouns for people use the genitive for "few"', () => {
  assert.equal(pluralize(1, 'użytkownik'), '1 użytkownik');
  assert.equal(pluralize(2, 'użytkownik'), '2 użytkowników');
  assert.equal(pluralize(22, 'użytkownik'), '22 użytkowników');
  assert.equal(pluralize(2, 'człowiek'), '2 ludzi');
  assert.equal(pluralize(2, 'osoba'), '2 osoby');
});

test('words: three forms work as in the main module', () => {
  for (const n of [0, 1, 2, 5, 22, -3]) {
    const forms = ['kwark', 'kwarki', 'kwarków'];
    assert.equal(pluralize(n, ...forms), pluralizeFromForms(n, ...forms));
  }
  // Given forms win over the built-in ones.
  assert.equal(pluralize(2, 'użytkownik', 'użytkownicy', 'użytkowników'), '2 użytkownicy');
  assert.equal(createPlural('kwark', 'kwarki', 'kwarków')(5), '5 kwarków');
});

test('words: throws RangeError for unknown words instead of guessing', () => {
  for (const word of ['kwark', 'pilot', 'Plik', 'pliki', '', 'toString', '__proto__']) {
    assert.throws(() => plural(1, word), {
      name: 'RangeError',
      message: new RegExp(`^Unknown word ${JSON.stringify(word)}\\.`),
    });
    assert.throws(() => pluralize(5, word), RangeError);
    assert.throws(() => createPlural(word), RangeError);
  }
});

test('words: throws TypeError for non-string words, incomplete forms and invalid counts', () => {
  assert.throws(() => plural(5), {
    name: 'TypeError',
    message: 'Expected the word to be a string, received undefined',
  });
  assert.throws(() => plural(5, null), {
    name: 'TypeError',
    message: 'Expected the word to be a string, received null',
  });
  assert.throws(() => pluralize(5, 'plik', 'pliki'), {
    name: 'TypeError',
    message: 'Expected the "many" form to be a string, received undefined',
  });
  assert.throws(() => pluralize(2.5, 'plik'), TypeError);
  assert.throws(() => pluralize('5', 'plik'), TypeError);
  assert.throws(() => createPlural('plik')(2.5), TypeError);
});
