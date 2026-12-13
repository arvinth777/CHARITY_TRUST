import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_LANG, resolveInitialLang, getNextLang } from './i18n';

test('default site language is Tamil (ta)', () => {
  assert.equal(DEFAULT_LANG, 'ta');
  assert.equal(resolveInitialLang(null), 'ta');
  assert.equal(resolveInitialLang(undefined), 'ta');
  assert.equal(resolveInitialLang('fr'), 'ta');
});

test('resolveInitialLang honors saved ta or en preference', () => {
  assert.equal(resolveInitialLang('en'), 'en');
  assert.equal(resolveInitialLang('ta'), 'ta');
});

test('getNextLang toggles cleanly between Tamil and English', () => {
  assert.equal(getNextLang('ta'), 'en');
  assert.equal(getNextLang('en'), 'ta');
});
