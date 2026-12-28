/**
 * Interprets AiConnect connection state for a setup diagnostic UI.
 * Status values match `ConnectionState` from @tensorpass/aiconnect.
 */

import type { ConnectionState } from '@tensorpass/aiconnect';

export type ConnectStatus = ConnectionState['status'];

export type WalletPresence = 'present' | 'absent' | 'unknown';

export type ClientDiagnosticInput = {
  status: ConnectStatus;
  /** Whether the AI Wallet browser provider is available on this page. */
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
  const canUseWebSignIn = true; // OpenRouter is offered on every site per TensorPass docs

  steps.push({
    id: 'sdk',
    label: 'Help assistant',
    state: isPendingConnection(input.status) ? 'pending' : input.status === 'error' ? 'warn' : 'ok',
    detail:
      input.status === 'checking'
        ? 'Starting up — this usually takes a moment.'
        : input.status === 'error' && input.errorMessage
          ? `Something went wrong: ${input.errorMessage}`
          : 'Ready on this page.',
  });

  steps.push({
    id: 'wallet',
    label: 'AI Wallet on this device',
    state:
      wallet === 'unknown' ? 'pending' : wallet === 'present' ? 'ok' : canUseWebSignIn ? 'warn' : 'action',
    detail:
      wallet === 'unknown'
        ? 'Looking for AI Wallet…'
        : wallet === 'present'
          ? 'AI Wallet is installed and available in this browser.'
          : input.siteKeyConfigured
            ? 'AI Wallet is not detected here. You can still sign in with OpenRouter or TensorPass from the connect window in the chat.'
            : 'AI Wallet is not detected here. You can install the extension, or sign in with OpenRouter from the connect window in the chat.',
  });

  steps.push({
    id: 'site-key',
    label: 'TensorPass options on this site',
    state: input.siteKeyConfigured ? 'ok' : 'warn',
    detail: input.siteKeyConfigured
      ? 'TensorPass sign-in and free trial answers are enabled for this demo.'
      : 'This demo has no TensorPass site key configured. AI Wallet and OpenRouter still work; TensorPass sign-in needs a key from the site owner.',
  });

  let connectionStep: DiagnosticStep;
  if (isPendingConnection(input.status)) {
    connectionStep = {
      id: 'connection',
      label: 'Your connection',
      state: 'pending',
      detail:
        input.status === 'signingIn'
          ? 'Finishing sign-in…'
          : input.status === 'connecting'
            ? 'Waiting for you to approve this site in AI Wallet…'
            : 'Checking whether you are already connected…',
    };
  } else if (input.status === 'connected') {
    connectionStep = {
      id: 'connection',
      label: 'Your connection',
      state: 'ok',
      detail: input.providerName
        ? `You are connected. Answers use your ${input.providerName} account.`
        : 'You are connected and approved for this site.',
    };
  } else if (input.status === 'error') {
    connectionStep = {
      id: 'connection',
      label: 'Your connection',
      state: 'warn',
      detail: input.errorMessage ?? 'There was a connection problem. Try the connect button in the chat again.',
    };
  } else {
    connectionStep = {
      id: 'connection',
      label: 'Your connection',
      state: 'action',
      detail:
        wallet === 'present' || canUseWebSignIn
          ? 'Not connected yet. Open the chat below, choose Connect, and approve this site (or sign in with OpenRouter).'
          : 'Not connected yet. Install AI Wallet, then connect from the chat below.',
    };
  }
  steps.push(connectionStep);

  const readyForChat = input.status === 'connected';

  let headline: string;
  if (isPendingConnection(input.status)) {
    headline = 'Hang on — we’re checking your setup…';
  } else if (readyForChat) {
    headline = 'You’re all set. Ask a question in the chat.';
  } else if (input.status === 'error') {
    headline = 'We hit a snag. See the notes below, then try connecting again.';
  } else if (wallet === 'absent' && !input.siteKeyConfigured) {
    headline = 'Install AI Wallet or sign in with OpenRouter to use the chat.';
  } else if (wallet === 'absent') {
    headline = 'Install AI Wallet, or sign in with OpenRouter or TensorPass below.';
  } else {
    headline = 'Almost there — connect your AI account to start chatting.';
  }

  return { headline, steps, readyForChat };
}