import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { helpArticles } from './helpContent.ts';
import { getArticleById, searchHelp } from './helpSearch.ts';

describe('searchHelp', () => {
  it('returns all articles with zero score for empty query', () => {
    const results = searchHelp('');
    assert.equal(results.length, helpArticles.length);
    assert.ok(results.every((r) => r.score === 0));
  });

  it('ranks wallet install questions highly', () => {
    const results = searchHelp('install AI Wallet chrome extension');
    assert.ok(results.length > 0);
    assert.equal(results[0].article.id, 'what-is-ai-wallet');
    assert.ok(results[0].score > 0);
  });

  it('finds site key developer content', () => {
    const results = searchHelp('site key TensorPass explore');
    const ids = results.map((r) => r.article.id);
    assert.ok(ids.includes('site-key'));
  });

  it('getArticleById returns a single article', () => {
    const article = getArticleById('who-pays');
    assert.ok(article);
    assert.match(article.title, /pay/i);
  });
});