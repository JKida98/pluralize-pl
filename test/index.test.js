import { test } from 'node:test';
import assert from 'node:assert/strict';
import { plural, pluralize, createPlural } from '../src/index.js';

const FORMS = ['plik', 'pliki', 'plików'];

test('plural: "one" for exactly 1 and -1', () => {
  assert.equal(plural(1, ...FORMS), 'plik');
  assert.equal(plural(-1, ...FORMS), 'plik');
});

test('plural: "few" for 2, 3, 4', () => {
  assert.equal(plural(2, ...FORMS), 'pliki');
  assert.equal(plural(3, ...FORMS), 'pliki');
  assert.equal(plural(4, ...FORMS), 'pliki');
});

test('plural: "many" for 0 and 5-21', () => {
  assert.equal(plural(0, ...FORMS), 'plików');
  assert.equal(plural(5, ...FORMS), 'plików');
  assert.equal(plural(11, ...FORMS), 'plików');
  assert.equal(plural(12, ...FORMS), 'plików');
  assert.equal(plural(13, ...FORMS), 'plików');
  assert.equal(plural(14, ...FORMS), 'plików');
  assert.equal(plural(21, ...FORMS), 'plików');
});

test('plural: "few" for 22, 23, 24 but "many" for 25', () => {
  assert.equal(plural(22, ...FORMS), 'pliki');
  assert.equal(plural(23, ...FORMS), 'pliki');
  assert.equal(plural(24, ...FORMS), 'pliki');
  assert.equal(plural(25, ...FORMS), 'plików');
});

test('plural: "few" for 102 but "many" for 112-114', () => {
  assert.equal(plural(102, ...FORMS), 'pliki');
  assert.equal(plural(112, ...FORMS), 'plików');
  assert.equal(plural(113, ...FORMS), 'plików');
  assert.equal(plural(114, ...FORMS), 'plików');
});

test('plural: negative numbers follow the same rule as positive', () => {
  assert.equal(plural(-2, ...FORMS), 'pliki');
  assert.equal(plural(-5, ...FORMS), 'plików');
  assert.equal(plural(-22, ...FORMS), 'pliki');
  assert.equal(plural(-12, ...FORMS), 'plików');
});

test('plural: matches Intl.PluralRules for every integer from -10000 to 10000', () => {
  const rules = new Intl.PluralRules('pl');
  for (let n = -10000; n <= 10000; n++) {
    assert.equal(plural(n, 'one', 'few', 'many'), rules.select(n), `n = ${n}`);
  }
});

test('plural: throws TypeError for fractions', () => {
  assert.throws(() => plural(2.5, ...FORMS), TypeError);
  assert.throws(() => plural(-1.5, ...FORMS), TypeError);
});

test('plural: throws TypeError for non-numbers', () => {
  assert.throws(() => plural('5', ...FORMS), TypeError);
  assert.throws(() => plural(null, ...FORMS), TypeError);
  assert.throws(() => plural(undefined, ...FORMS), TypeError);
  assert.throws(() => plural(NaN, ...FORMS), TypeError);
  assert.throws(() => plural(Infinity, ...FORMS), TypeError);
  assert.throws(() => plural({}, ...FORMS), TypeError);
});

test('plural: reports the received type for any non-number', () => {
  const circular = {};
  circular.self = circular;

  const cases = [
    ['5', 'Expected a number, received string: "5"'],
    [null, 'Expected a number, received null'],
    [undefined, 'Expected a number, received undefined'],
    [5n, 'Expected a number, received bigint'],
    [Symbol('x'), 'Expected a number, received symbol'],
    [circular, 'Expected a number, received object'],
  ];
  for (const [value, message] of cases) {
    assert.throws(() => plural(value, ...FORMS), { name: 'TypeError', message });
  }
});

test('plural: throws TypeError for missing or non-string forms, whatever the count', () => {
  const message = 'Expected the "many" form to be a string, received undefined';
  for (const n of [1, 2, 5]) {
    assert.throws(() => plural(n, 'plik', 'pliki'), { name: 'TypeError', message });
    assert.throws(() => pluralize(n, 'plik', 'pliki'), { name: 'TypeError', message });
  }
  assert.throws(() => plural(5, null, 'pliki', 'plików'), {
    name: 'TypeError',
    message: 'Expected the "one" form to be a string, received null',
  });
  assert.throws(() => plural(5, 'plik', 3, 'plików'), {
    name: 'TypeError',
    message: 'Expected the "few" form to be a string, received number',
  });
});

test('pluralize: formats the count with the correct form', () => {
  assert.equal(pluralize(1, ...FORMS), '1 plik');
  assert.equal(pluralize(2, ...FORMS), '2 pliki');
  assert.equal(pluralize(5, ...FORMS), '5 plików');
  assert.equal(pluralize(0, ...FORMS), '0 plików');
});

test('pluralize: throws TypeError for fractions and non-numbers', () => {
  assert.throws(() => pluralize(2.5, ...FORMS), TypeError);
  assert.throws(() => pluralize('5', ...FORMS), TypeError);
});

test('createPlural: returns a bound function with correct results', () => {
  const files = createPlural(...FORMS);
  assert.equal(files(1), '1 plik');
  assert.equal(files(2), '2 pliki');
  assert.equal(files(5), '5 plików');
  assert.equal(files(22), '22 pliki');
  assert.equal(files(112), '112 plików');
});

test('createPlural: returned function throws TypeError for invalid input', () => {
  const files = createPlural(...FORMS);
  assert.throws(() => files(2.5), TypeError);
  assert.throws(() => files('5'), TypeError);
});

test('createPlural: throws TypeError for missing forms before the returned function is called', () => {
  assert.throws(() => createPlural('plik', 'pliki'), {
    name: 'TypeError',
    message: 'Expected the "many" form to be a string, received undefined',
  });
});
