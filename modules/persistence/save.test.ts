import test from 'node:test';
import assert from 'node:assert/strict';
import { SaveManager, MemoryStorage } from './SaveManager';

test('SaveManager persists, migrates, and falls back when storage throws', () => {
  const store = new MemoryStorage();
  store.setItem('g', JSON.stringify({ schemaVersion: 1, data: { highScore: 50 } }));
  const mgr = new SaveManager('g', 2, () => ({ best: 0 }), (_v, raw) => ({ best: (raw as { highScore: number }).highScore }), store);
  assert.deepEqual(mgr.load(), { best: 50 });
  assert.equal(mgr.save({ best: 120 }), true);
  assert.deepEqual(mgr.load(), { best: 120 });

  const broken = {
    getItem() { throw new Error('SecurityError'); },
    setItem() { throw new Error('QuotaExceededError'); },
    removeItem() { throw new Error('SecurityError'); },
  };
  const safeMgr = new SaveManager('g', 1, () => ({ best: 0 }), () => ({ best: 0 }), broken);
  assert.deepEqual(safeMgr.load(), { best: 0 });
  assert.equal(safeMgr.save({ best: 77 }), false);
  assert.deepEqual(safeMgr.load(), { best: 77 });
  assert.equal(safeMgr.isPersistent, false);
});
