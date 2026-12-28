/** Curated help articles grounded in TensorPass public docs and help page. */

export type HelpArticle = {
  id: string;
  title: string;
  category: 'wallet' | 'connect' | 'billing' | 'troubleshooting' | 'developers';
  summary: string;
  body: string;
  keywords: string[];
  sourceUrl: string;
};

export const HELP_SOURCE = {
  docs: 'https://tensorpass.app/docs',
  help: 'https://tensorpass.app/help',
  repo: 'https://github.com/tensorpass/aiconnect',
} as const;

export const helpArticles: HelpArticle[] = [
  {
    id: 'what-is-ai-wallet',
    title: 'What is AI Wallet and how do I get it?',
    category: 'wallet',
    summary:
      'AI Wallet stores your AI accounts in an encrypted vault on your device and runs site requests on the account you choose.',
    body: [
      'AI Wallet stores your AI accounts in an encrypted vault on your device.',
      'On a computer, add the extension for Chrome, Edge, Brave, Opera, or Firefox.',
      'On iPhone or iPad it ships inside the TensorPass app (App Store). On Android it is in the same TensorPass app on Google Play.',
      'A site built with AI Connect sends its AI requests to the wallet. After you approve the site, the wallet runs them on the account you pick.',
    ].join(' '),
    keywords: ['install', 'extension', 'browser', 'iphone', 'android', 'tensorpass app', 'download'],
    sourceUrl: 'https://tensorpass.app/help',
  },
  {
    id: 'what-is-ai-connect',
    title: 'What is AI Connect?',
    category: 'connect',
    summary:
      'AI Connect is TensorPass’s open-source SDK that lets your site’s AI features run on each visitor’s own AI account through AI Wallet.',
    body: [
      'AI Connect lets the AI features of your site run on your visitor’s own AI account, through the AI Wallet browser extension or the TensorPass app.',
      'Packages include @tensorpass/aiconnect (core client), @tensorpass/aiconnect-react (React provider and chat UI), and @tensorpass/aiconnect-elements (Web Components).',
      'Your site can expose its own tools as an MCP server; the visitor’s model calls those tools from the page through the SDK.',
      'Because inference runs on the visitor’s account, your site does not pay for model usage.',
    ].join(' '),
    keywords: ['sdk', 'mcp', 'packages', 'npm', 'react', 'integration'],
    sourceUrl: 'https://tensorpass.app/docs',
  },
  {
    id: 'supported-accounts',
    title: 'Which AI accounts can I connect?',
    category: 'wallet',
    summary:
      'You can sign in to ChatGPT, Claude, Gemini, OpenRouter, and other supported providers, or paste an API key.',
    body: [
      'You sign in to ChatGPT, Claude, Gemini, OpenRouter, and other supported providers as in their own apps.',
      'You can paste an API key instead.',
      'The providers page in the official docs lists every account and how sign-in works.',
      'Visitors with no AI account can create a free ChatGPT or Muse account while signing in, or pick TensorPass’s monthly plan in the wallet when the site passes a site key.',
    ].join(' '),
    keywords: ['chatgpt', 'claude', 'gemini', 'openrouter', 'api key', 'providers', 'muse'],
    sourceUrl: 'https://tensorpass.app/help',
  },
  {
    id: 'who-pays',
    title: 'Who pays for answers?',
    category: 'billing',
    summary:
      'You pay with your own plan or credits, like in the provider’s app. Free accounts count against the provider’s free limits.',
    body: [
      'You pay with your own plan or credits, the same way you do in the provider’s app.',
      'A provider bills an API key to its owner.',
      'The stripe on each account card in the wallet shows the room left.',
      'On Auto, the wallet moves your requests to your next account when one runs out.',
      'Answers on a free account count against the free limits its provider sets.',
    ].join(' '),
    keywords: ['billing', 'credits', 'plan', 'auto', 'limits', 'cost'],
    sourceUrl: 'https://tensorpass.app/help',
  },
  {
    id: 'keys-and-privacy',
    title: 'Are my keys safe? What does a site see?',
    category: 'wallet',
    summary:
      'Sign-ins and keys stay in the vault. Sites receive answers, tool calls, and the display name of the account in use—not your keys.',
    body: [
      'Your sign-ins and keys stay in the vault.',
      'The wallet encrypts them under a key derived from your 12 recovery words.',
      'A site receives the answers and the tool calls the model makes for it, and the name of the account in use.',
      'The wallet offers the site no method to read a key.',
      'Provider sign-ins and keys belong to the wallet; the SDK contains no sign-in or key handling.',
    ].join(' '),
    keywords: ['security', 'vault', 'recovery words', 'credentials', 'privacy'],
    sourceUrl: 'https://tensorpass.app/help',
  },
  {
    id: 'forgot-password',
    title: 'I forgot my wallet password',
    category: 'wallet',
    summary:
      'Restore with your 12 recovery words on the lock screen, then set a new password. TensorPass cannot recover a lost vault.',
    body: [
      'Choose the restore option on the lock screen and type your 12 recovery words.',
      'The wallet opens again with your accounts, and you choose a new password.',
      'TensorPass holds no copy of your vault or your words.',
      'If you lose your words, there is no means to restore your wallet.',
    ].join(' '),
    keywords: ['password', 'locked', 'recovery', 'restore'],
    sourceUrl: 'https://tensorpass.app/help',
  },
  {
    id: 'stop-site',
    title: 'How do I stop a site from using my AI?',
    category: 'wallet',
    summary:
      'Open the site in the wallet side panel and switch it off. You can also disconnect from the site’s connect UI.',
    body: [
      'Open the site in the side panel and switch it off.',
      'The wallet stops the site’s answer in progress.',
      'When the site sends its next request, the wallet shows the approval prompt again.',
      'Pressing Stop in the side panel ends one answer without removing the site’s approval.',
    ].join(' '),
    keywords: ['revoke', 'disconnect', 'approval', 'stop'],
    sourceUrl: 'https://tensorpass.app/help',
  },
  {
    id: 'visit-flow',
    title: 'How does a visit work with AI Connect?',
    category: 'connect',
    summary:
      'The page loads, the SDK checks wallet status, you approve the site once, then chat runs through the wallet on your account.',
    body: [
      'The page loads. AI Wallet places window.aiwallet in the page before your scripts run.',
      'The AiConnect client checks for the wallet and calls status, which returns the site’s state.',
      'If you already approved the site, status returns connected and the account name.',
      'Otherwise you open the connect window and approve the site in the wallet.',
      'Questions go to the wallet through chat; the wallet calls the provider with your credential and streams the answer back.',
      'When the model requests a tool, the SDK calls your MCP server, adds the result, and continues until plain text is returned.',
    ].join(' '),
    keywords: ['status', 'connect', 'approve', 'chat', 'flow', 'window.aiwallet'],
    sourceUrl: 'https://tensorpass.app/docs',
  },
  {
    id: 'site-key',
    title: 'What is a site key and do I need one?',
    category: 'developers',
    summary:
      'A public site key enables free answers, Sign in with TensorPass, Explore listing, and related features. Chat can still work via AI Wallet or OpenRouter without one.',
    body: [
      'Every production site needs a site key for free answers, Sign in with TensorPass, listing in Explore, and the connector for Claude and ChatGPT.',
      'Create it with: npx @tensorpass/aiconnect site-key your.domain (after signing in to TensorPass in the browser the command opens).',
      'Put the key in an environment variable such as NEXT_PUBLIC_TENSORPASS_SITE_KEY=tpk_... — the key is public and works on localhost immediately.',
      'Without a site key, chat still works with AI Wallet or Sign in with OpenRouter; the SDK may warn that the key is missing.',
    ].join(' '),
    keywords: ['site key', 'tpk_', 'env', 'NEXT_PUBLIC', 'explore', 'free answers'],
    sourceUrl: 'https://tensorpass.app/docs/quickstart/nextjs',
  },
  {
    id: 'add-to-site',
    title: 'How do I add AI Connect to my site?',
    category: 'developers',
    summary:
      'Pick the quickstart for your stack (React, Next.js, JavaScript, Vue, Svelte, Shopify, WordPress) and expose your data through MCP tools.',
    body: [
      'Pick the quickstart for your stack in the official docs.',
      'Install @tensorpass/aiconnect and, for React, @tensorpass/aiconnect-react.',
      'Wrap your UI in AiConnectProvider with an AiConnect client.',
      'Serve an MCP server on your own origin (for example /api/mcp) so the visitor’s browser can call your tools.',
      'The guards page covers prompt injection; the MCP guide shows how to give the AI your site’s data.',
    ].join(' '),
    keywords: ['quickstart', 'nextjs', 'react', 'wordpress', 'shopify', 'mcp', 'developer'],
    sourceUrl: 'https://tensorpass.app/help',
  },
  {
    id: 'supported-browsers',
    title: 'Which browsers are supported?',
    category: 'wallet',
    summary:
      'AI Wallet runs in Chrome, Edge, Brave, Opera, and Firefox on desktop. Mobile Safari uses the TensorPass app; Mac Safari offers Add to Safari from the connect window.',
    body: [
      'AI Wallet runs in Chrome, Edge, Brave, Opera, and Firefox on a computer.',
      'It serves pages on HTTPS and on http://localhost and http://127.0.0.1 for development.',
      'Safari on iPhone or iPad runs the wallet through the TensorPass app.',
      'In Safari on a Mac, the connect window offers Add to Safari, which opens the AI Wallet page.',
      'Visitors without the extension can sign in with OpenRouter, or with the TensorPass plan when the site passes a site key.',
    ].join(' '),
    keywords: ['chrome', 'firefox', 'safari', 'localhost', 'https', 'mobile'],
    sourceUrl: 'https://tensorpass.app/docs',
  },
  {
    id: 'trouble-sign-in',
    title: 'A sign-in does not finish',
    category: 'troubleshooting',
    summary:
      'Check the side panel reason, reopen the provider window, and follow provider-specific steps such as enabling device code sign-in for ChatGPT.',
    body: [
      'If a check fails, the side panel shows the reason.',
      'A button in the panel opens the provider’s window again.',
      'Some providers show a code; others redirect so the wallet can collect the result.',
      'If ChatGPT asks you to enable device code sign-in, turn it on in ChatGPT Security settings, then open the page again from the wallet.',
    ].join(' '),
    keywords: ['sign in', 'login', 'chatgpt', 'oauth', 'stuck'],
    sourceUrl: 'https://tensorpass.app/help',
  },
  {
    id: 'trouble-reload-after-update',
    title: 'Reload after a wallet update',
    category: 'troubleshooting',
    summary:
      'Chrome disconnects the wallet from tabs that were open during an extension update. Reload the page to reconnect.',
    body: [
      'Chrome cuts the wallet off from pages that were open when the extension updated or reloaded.',
      'After you reload the page, the site connects to the wallet again.',
    ].join(' '),
    keywords: ['update', 'reload', 'extension', 'chrome', 'disconnected'],
    sourceUrl: 'https://tensorpass.app/help',
  },
  {
    id: 'trouble-error-code',
    title: 'AI unavailable or an error with a number',
    category: 'troubleshooting',
    summary:
      'The number is the wallet error code. See the protocol docs for meanings; check the provider’s status page for outages.',
    body: [
      'The number is the wallet’s error code.',
      'The meaning of each code is on the wallet protocol page in the official docs.',
      'A provider that is down or refuses an account shows its own message—check the provider’s status page.',
      'The SDK also maps failure codes such as plan_inactive, account_signed_out, wallet_locked, and free_used for display in the UI.',
    ].join(' '),
    keywords: ['error', 'code', 'unavailable', 'wallet_locked', 'protocol'],
    sourceUrl: 'https://tensorpass.app/help',
  },
  {
    id: 'report-problem',
    title: 'How do I report a problem?',
    category: 'troubleshooting',
    summary:
      'Use Report a problem in AI Wallet Settings, email hello@tensorpass.app, or security@tensorpass.app for vulnerabilities.',
    body: [
      'In AI Wallet, Report a problem at the end of Settings sends what you write to TensorPass support.',
      'Email hello@tensorpass.app for questions this help page does not cover.',
      'Report vulnerabilities privately to security@tensorpass.app.',
      'Check the status page whether the site, docs, and email are running.',
    ].join(' '),
    keywords: ['support', 'email', 'security', 'status'],
    sourceUrl: 'https://tensorpass.app/help',
  },
];

export const troubleshootingSteps = [
  {
    title: 'Wallet not detected on this page',
    problem: 'Diagnostic shows no wallet provider and status stays disconnected after checking.',
    steps: [
      'Install AI Wallet (Chrome Web Store or Firefox Add-ons) or use the TensorPass app on mobile.',
      'Use HTTPS or http://localhost — the wallet does not inject into insecure remote origins.',
      'Reload after installing or updating the extension.',
      'Without a wallet, use Sign in with OpenRouter or Sign in with TensorPass when the site has a site key configured.',
    ],
    sourceUrl: 'https://tensorpass.app/docs',
  },
  {
    title: 'Site not connected',
    problem: 'Wallet is present but status is disconnected.',
    steps: [
      'Click Connect in this site’s AI panel and approve the host in the wallet window.',
      'If the wallet is locked, unlock it first.',
      'If you previously revoked the site, approve it again when prompted.',
    ],
    sourceUrl: 'https://tensorpass.app/docs',
  },
  {
    title: 'Missing site key (developers)',
    problem: 'TensorPass sign-in or free answers are unavailable; console warns about a missing key.',
    steps: [
      'Run npx @tensorpass/aiconnect site-key your.domain and add NEXT_PUBLIC_TENSORPASS_SITE_KEY to .env.local.',
      'Restart the dev server after changing env vars.',
      'For production, publish tensorpass-key=tpk_... at /.well-known/tensorpass-site.txt or as a DNS TXT record.',
    ],
    sourceUrl: 'https://tensorpass.app/docs/quickstart/nextjs',
  },
  {
    title: 'MCP or tools failing',
    problem: 'Chat connects but tool calls time out or return errors.',
    steps: [
      'Serve MCP on the same origin as the page (for example /api/mcp) so the browser needs no extra CORS setup.',
      'Ensure long-running tools send MCP progress notifications at least once per minute.',
      'Check server logs for rate limits or guard policy rejections on tool output.',
    ],
    sourceUrl: 'https://tensorpass.app/docs/quickstart/nextjs',
  },
];