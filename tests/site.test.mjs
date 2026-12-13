import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
const text = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');

test('identity, hero, and canonical metadata are present', () => {
  assert.match(html, /<title>Andi Rayka — Senior Mobile Engineer<\/title>/);
  assert.match(html, /<link rel="canonical" href="https:\/\/andirayka\.netlify\.app\/"/);
  assert.match(html, /property="og:title"/);
  assert.match(text, /unreliable networks/);
  assert.match(text, /7 years of experience/);
});

test('four flagship chapters and the archive ledger render', () => {
  for (const name of ['Hyperscal', 'ABBA', 'Songstats', 'Mabaat']) {
    assert.match(text, new RegExp(name), name);
  }
  assert.match(text, /~7 minutes to ~20 seconds/);
  assert.match(text, /Maideasy/);
  assert.match(text, /Politeknik Elektronika Negeri Surabaya/);
});

test('required contact links are exact and external links are safe', () => {
  for (const href of [
    'https://github.com/andirayka',
    'https://www.linkedin.com/in/andirayka/',
    'https://docs.google.com/document/d/1Ax7kl511fckpd-HKFmZGoxAjrS9SAg8m/edit',
    'mailto:andi.rayka@gmail.com',
  ]) {
    assert.ok(html.includes(`href="${href}"`), href);
  }
  for (const href of ['https://github.com/andirayka', 'https://www.linkedin.com/in/andirayka/']) {
    assert.match(html, new RegExp(`href="${href.replaceAll('/', '\\/')}"[^>]*target="_blank"[^>]*rel="noopener noreferrer"`), href);
  }
  assert.doesNotMatch(html, /href="tel:/);
});

test('no phone number or invented claims anywhere', () => {
  const forbiddenNumber = ['0', '8997', '145164'].join('');
  const forbiddenPlace = ['Eu', 'rope'].join('');
  assert.equal(html.includes(forbiddenNumber), false);
  assert.equal(html.includes(forbiddenPlace), false);
});

test('phone emulator ships with screens, dock, and side buttons', () => {
  for (const id of ['hyperscal', 'abba', 'songstats', 'mabaat', 'home']) {
    assert.match(html, new RegExp(`data-screen="${id}"`), id);
  }
  for (const label of ['Home', 'Interact', 'X-Ray', 'Auto-Test']) {
    assert.match(text, new RegExp(label), label);
  }
  assert.match(html, /Auto · ~20s/);
  assert.equal(html.includes('Auto-Dispatch · ~20s'), false);
  assert.match(html, /id="btn-action"/);
  assert.match(html, /id="btn-power"/);
  assert.match(html, /id="lockscreen"/);
});

test('fonts are self-hosted (no third-party font requests)', () => {
  assert.doesNotMatch(html, /fonts\.googleapis\.com|fonts\.gstatic\.com/);
});
