import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { buildDiagnosticReport, walletPresence } from './diagnostic.ts';

describe('walletPresence', () => {
  it('is unknown while checking', () => {
    assert.equal(walletPresence(false, 'checking'), 'unknown');
    assert.equal(walletPresence(true, 'checking'), 'unknown');
  });

  it('reflects injection after check', () => {
    assert.equal(walletPresence(true, 'disconnected'), 'present');
    assert.equal(walletPresence(false, 'disconnected'), 'absent');
  });
});

describe('buildDiagnosticReport', () => {
  it('pending state while checking', () => {
    const report = buildDiagnosticReport({
      status: 'checking',
      walletInjected: false,
      siteKeyConfigured: false,
    });
    assert.equal(report.readyForChat, false);
    assert.match(report.headline, /checking your setup/i);
    assert.ok(report.steps.some((s) => s.state === 'pending'));
  });

  it('ready when connected with wallet', () => {
    const report = buildDiagnosticReport({
      status: 'connected',
      walletInjected: true,
      providerName: 'ChatGPT',
      siteKeyConfigured: true,
    });
    assert.equal(report.readyForChat, true);
    assert.match(report.headline, /all set/i);
    const conn = report.steps.find((s) => s.id === 'connection');
    assert.equal(conn?.state, 'ok');
  });

  it('action when disconnected with wallet present', () => {
    const report = buildDiagnosticReport({
      status: 'disconnected',
      walletInjected: true,
      siteKeyConfigured: false,
    });
    assert.equal(report.readyForChat, false);
    const conn = report.steps.find((s) => s.id === 'connection');
    assert.equal(conn?.state, 'action');
  });

  it('warns when no wallet and no site key', () => {
    const report = buildDiagnosticReport({
      status: 'disconnected',
      walletInjected: false,
      siteKeyConfigured: false,
    });
    const wallet = report.steps.find((s) => s.id === 'wallet');
    assert.equal(wallet?.state, 'warn');
    assert.match(report.headline, /OpenRouter|AI Wallet/i);
  });
});