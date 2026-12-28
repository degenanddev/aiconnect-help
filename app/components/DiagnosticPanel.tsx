'use client';

import { useEffect, useMemo, useState } from 'react';
import { useAiConnect } from '@tensorpass/aiconnect-react';
import { buildDiagnosticReport } from '../../lib/diagnostic.ts';

function readWalletInjected(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  return Boolean((window as Window & { aiwallet?: unknown }).aiwallet);
}

export function DiagnosticPanel() {
  const { state } = useAiConnect();
  const [walletInjected, setWalletInjected] = useState(false);

  useEffect(() => {
    setWalletInjected(readWalletInjected());
    const timer = window.setInterval(() => setWalletInjected(readWalletInjected()), 2000);
    return () => window.clearInterval(timer);
  }, []);

  const siteKeyConfigured = Boolean(process.env.NEXT_PUBLIC_TENSORPASS_SITE_KEY);

  const report = useMemo(
    () =>
      buildDiagnosticReport({
        status: state.status,
        walletInjected,
        providerName: state.status === 'connected' ? state.providerName : undefined,
        errorMessage: state.status === 'error' ? state.message : undefined,
        siteKeyConfigured,
      }),
    [state, walletInjected, siteKeyConfigured],
  );

  return (
    <section className="card" aria-labelledby="diagnostic-title">
      <span className="pill">Setup diagnostic</span>
      <h2 id="diagnostic-title">AI Connect status</h2>
      <p className="diagnostic-headline">{report.headline}</p>
      <ul className="diagnostic-steps">
        {report.steps.map((step) => (
          <li key={step.id}>
            <span className={`status-dot ${step.state}`} aria-hidden />
            <div>
              <strong>{step.label}</strong>
              <p className="muted" style={{ margin: '0.25rem 0 0' }}>
                {step.detail}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <p className="muted" style={{ marginTop: '0.75rem' }}>
        Status values come from
        {' '}
        <code>useAiConnect()</code>
        {' '}
        / client state (
        <code>checking</code>
        ,
        {' '}
        <code>connected</code>
        ,
        {' '}
        <code>disconnected</code>
        ). Wallet detection uses
        {' '}
        <code>window.aiwallet</code>
        {' '}
        as described in the
        {' '}
        <a href="https://tensorpass.app/docs/protocol/wallet-provider">wallet protocol</a>
        .
      </p>
    </section>
  );
}