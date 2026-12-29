import test from 'node:test';
import assert from 'node:assert/strict';
import { detectLanguageFromText, normalizeMathForSpeech } from './speechText';

test('Indonesian math speech normalizer converts fractions, roots, powers, and symbols cleanly', () => {
  const out = normalizeMathForSpeech('{{root:4|5{{var:p}} − 4}} = 3 dan {{frac:2{{var:a}}|3}} + {{pow:x|2}}', 'id');
  assert.ok(out.includes('akar pangkat 4 dari'));
  assert.ok(out.includes('pecahan 2a per 3'));
  assert.ok(out.includes('x pangkat 2'));
  assert.ok(out.includes('sama dengan'));
  assert.ok(!out.includes('{{'));
});

test('Language detector distinguishes Indonesian and English prompts', () => {
  assert.equal(
    detectLanguageFromText('Jika kurva memotong sumbu y di titik tertentu, manakah pernyataan yang benar?'),
    'id'
  );
  assert.equal(
    detectLanguageFromText('Given the following equation of a triangle, which statement is parallel to the line?'),
    'en'
  );
});
