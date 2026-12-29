import test from 'node:test';
import assert from 'node:assert/strict';
import { LocaleManager } from './LocaleManager';
import { effectiveGain } from '../audio/VolumeSettings';

test('LocaleManager switches direction and falls back to English', () => {
  const i18n = new LocaleManager({ en: { play: 'Play', pause: 'Pause' }, ar: { play: 'العب' } }, 'ar');
  assert.equal(i18n.dir, 'rtl');
  assert.equal(i18n.t('play'), 'العب');
  assert.equal(i18n.t('pause'), 'Pause');
});

test('effectiveGain obeys master and mute toggles', () => {
  assert.equal(effectiveGain({ master: 0.5, music: 0.8, sfx: 1, muted: false }, 'music'), 0.4);
  assert.equal(effectiveGain({ master: 1, music: 1, sfx: 1, muted: true }, 'sfx'), 0);
});
