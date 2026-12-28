import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { checkToolResult, createChatGuard, validateAnswer } from '@tensorpass/aiconnect/guards';
import { getHelpArticle, searchHelpArticles } from './catalog.ts';
import { chatPolicy } from './chatPolicy.ts';

describe('help guard policy', () => {
  it('allows realistic tool results from help search', () => {
    const search = searchHelpArticles('install AI Wallet extension');
    assert.equal(checkToolResult(search, chatPolicy).ok, true);

    const article = getHelpArticle('what-is-ai-wallet');
    assert.equal(checkToolResult(article, chatPolicy).ok, true);
  });

  it('does not block answers that use the word internal', () => {
    const answer =
      'This is an unofficial community site, not an internal TensorPass support channel. '
      + 'For official help visit https://tensorpass.app/help.';
    const verdict = validateAnswer(answer, {
      policy: chatPolicy,
      origin: 'http://localhost:3000',
      salt: '',
      visitorText: '',
      toolResults: [],
    });
    assert.equal(verdict.ok, true);
  });

  it('allows answers that cite tensorpass.app when tools returned source URLs', () => {
    const toolPayload = getHelpArticle('who-pays');
    const guard = createChatGuard(chatPolicy);
    guard.remember([{ role: 'tool', content: toolPayload, tool_call_id: 'tc_1' }]);

    const answer =
      'You pay with your own plan or credits, the same way you do in the provider\'s app. '
      + 'Read more at https://tensorpass.app/help.';
    const verdict = guard.checkAnswer(answer);
    assert.equal(verdict.ok, true);
  });

  it('allows support email addresses listed in policy', () => {
    const answer =
      'You can email hello@tensorpass.app if this page does not cover your question.';
    const verdict = validateAnswer(answer, {
      policy: chatPolicy,
      origin: 'http://localhost:3000',
      salt: '',
      visitorText: '',
      toolResults: [],
    });
    assert.equal(verdict.ok, true);
  });

  it('still hides raw tool names from visitor-facing answers', () => {
    const answer = 'I called search_help to find that for you.';
    const verdict = validateAnswer(answer, {
      policy: chatPolicy,
      origin: 'http://localhost:3000',
      salt: '',
      visitorText: '',
      toolResults: [],
    });
    assert.equal(verdict.ok, false);
    if (!verdict.ok) {
      assert.equal(verdict.reason, 'denied');
    }
  });
});