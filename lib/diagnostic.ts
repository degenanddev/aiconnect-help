/**
 * Interprets AiConnect connection state for a setup diagnostic UI.
 * Status values match `ConnectionState` from @tensorpass/aiconnect.
 */

import type { ConnectionState } from '@tensorpass/aiconnect';

export type ConnectStatus = ConnectionState['status'];

export type WalletPresence = 'present' | 'absent' | 'unknown';

export type ClientDiagnosticInput = {
  status: ConnectStatus;
  /** True when window.aiwallet is available (injected by AI Wallet). */
  walletInjected: boolean;
  providerName?: string;
  errorMessage?: string;
  siteKeyConfigured: boolean;
};

export type DiagnosticStep = {
  id: string;
  label: string;
  state: 'ok' | 'warn' | 'action' | 'pending';
  detail: string;
};

export type DiagnosticReport = {
  headline: string;
  steps: DiagnosticStep[];
  readyForChat: boolean;
};

export function walletPresence(walletInjected: boolean, status: ConnectStatus): WalletPresence {
  if (status === 'checking' || status === 'connecting' || status === 'signingIn') {
    return 'unknown';
  }
  if (status === 'noWallet') {
    return 'absent';
  }
  return walletInjected ? 'present' : 'absent';
}

function isPendingConnection(status: ConnectStatus): boolean {
  return status === 'checking' || status === 'connecting' || status === 'signingIn';
}

export function buildDiagnosticReport(input: ClientDiagnosticInput): DiagnosticReport {
  const steps: DiagnosticStep[] = [];
  const wallet = walletPresence(input.walletInjected, input.status);

  steps.push({
    id: 'sdk',
    label: 'AI Connect client',
    state: isPendingConnection(input.status) ? 'pending' : input.status === 'error' ? 'warn' : 'ok',
    detail:
      input.status === 'checking'
        ? 'Checking connection with the wallet (server render starts in checking until the browser loads).'
        : input.status === 'error' && input.errorMessage
          ? `Client reported an error: ${input.errorMessage}`
          : 'Client is running in the browser.',
  });

  steps.push({
    id: 'wallet',
    label: 'AI Wallet in this browser',
    state:
      wallet === 'unknown' ? 'pending' : wallet === 'present' ? 'ok' : input.siteKeyConfigured ? 'warn' : 'action',
    detail:
      wallet === 'unknown'
        ? 'Still detecting whether window.aiwallet is present…'
        : wallet === 'present'
          ? 'Wallet provider detected on this page.'
          : input.siteKeyConfigured
            ? 'No wallet detected. You can still use Sign in with OpenRouter or Sign in with TensorPass from the connect window.'
            : 'No wallet detected. Install AI Wallet or sign in with OpenRouter (TensorPass sign-in needs a site key on the site).',
  });

  steps.push({
    id: 'site-key',
    label: 'Site key on this demo',
    state: input.siteKeyConfigured ? 'ok' : 'warn',
    detail: input.siteKeyConfigured
      ? 'NEXT_PUBLIC_TENSORPASS_SITE_KEY is set — free answers and TensorPass sign-in are available.'
      : 'No site key in the environment. Set NEXT_PUBLIC_TENSORPASS_SITE_KEY in .env.local for full TensorPass features (optional for wallet-only use).',
  });

  let connectionStep: DiagnosticStep;
  if (isPendingConnection(input.status)) {
    connectionStep = {
      id: 'connection',
      label: 'Site approval',
      state: 'pending',
      detail:
        input.status === 'signingIn'
          ? 'Signing in to a web account…'
          : input.status === 'connecting'
            ? 'Waiting for approval in the wallet…'
            : 'Waiting for status from the wallet…',
    };
  } else if (input.status === 'connected') {
    connectionStep = {
      id: 'connection',
      label: 'Site approval',
      state: 'ok',
      detail: input.providerName
        ? `Connected — answering with your ${input.providerName} account.`
        : 'Connected — your AI account is approved for this site.',
    };
  } else if (input.status === 'error') {
    connectionStep = {
      id: 'connection',
      label: 'Site approval',
      state: 'warn',
      detail: input.errorMessage ?? 'Connection error. See the chat panel or wallet for details.',
    };
  } else {
    connectionStep = {
      id: 'connection',
      label: 'Site approval',
      state: 'action',
      detail:
        wallet === 'present' || input.siteKeyConfigured
          ? 'Not connected yet. Open the AI help chat and approve this site in the connect window.'
          : 'Not connected. Install AI Wallet or configure a site key, then connect.',
    };
  }
  steps.push(connectionStep);

  const readyForChat = input.status === 'connected';

  let headline: string;
  if (isPendingConnection(input.status)) {
    headline = 'Running setup checks…';
  } else if (readyForChat) {
    headline = 'Ready — you can use the AI help chat.';
  } else if (input.status === 'error') {
    headline = 'Fix the connection issue below, then try again.';
  } else if (wallet === 'absent' && !input.siteKeyConfigured) {
    headline = 'Connect AI Wallet or add a site key to continue.';
  } else {
    headline = 'Almost there — approve this site to start chatting.';
  }

  return { headline, steps, readyForChat };
}