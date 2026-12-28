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
      'On an iPhone or iPad it comes in the TensorPass app (free on the App Store since 2 December 2026).',
      'On Android it is the same TensorPass app on Google Play (listed at version 0.2.1 as of the official help page).',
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
      'AI Connect is TensorPass’s open-source SDK that lets a site’s AI features run on each visitor’s own AI account through AI Wallet.',
    body: [
      'AI Connect lets the AI features of a site run on the visitor’s own AI account, through the AI Wallet browser extension or the TensorPass app on a phone, tablet, or Mac.',
      'Developers add packages such as @tensorpass/aiconnect to the site; visitors connect with AI Wallet or supported web sign-ins.',
      'A site can expose its own data through tools; the visitor’s model can call those tools during the conversation.',
      'Because inference runs on the visitor’s account, the site owner does not pay for model usage on that path.',
    ].join(' '),
    keywords: ['sdk', 'integration', 'site owner', 'visitor'],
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
      'The Providers page in the official docs lists every account and how sign-in works.',
      'Without AI Wallet in the browser, OpenRouter sign-in is offered on any site; the TensorPass plan sign-in is offered when the site provides a site key (see the web accounts page in the docs).',
      'If you have no AI account, you can create a free ChatGPT or Muse account as you sign in, or pick TensorPass’s monthly plan in the wallet.',
    ].join(' '),
    keywords: ['chatgpt', 'claude', 'gemini', 'openrouter', 'api key', 'providers', 'muse'],
    sourceUrl: 'https://tensorpass.app/docs/providers',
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
      'The wallet opens again with your accounts, and you then choose a new password.',
      'TensorPass holds no copy of your vault or your words.',
      'If you lose your words, we have no means to restore your wallet.',
    ].join(' '),
    keywords: ['password', 'locked', 'recovery', 'restore'],
    sourceUrl: 'https://tensorpass.app/help',
  },
  {
    id: 'stop-site',
    title: 'How do I stop a site from using my AI?',
    category: 'wallet',
    summary:
      'Open the site in the wallet side panel and switch it off.',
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
    title: 'What happens when I use AI on a site?',
    category: 'connect',
    summary:
      'You connect once, approve the site in AI Wallet if asked, then your questions run on the account you chose.',
    body: [
      'The site loads and AI Connect checks whether AI Wallet is available and whether you already approved the site.',
      'If you approved this site on an earlier visit, it connects again without an extra click.',
      'Otherwise you open the connect window and approve the site in AI Wallet (unlock the wallet first if it is locked).',
      'When you ask a question, your request goes to the wallet, which calls your AI provider with your credential and streams the answer back to the page.',
      'If the site offered tools (such as searching its own help or catalog), the model may call them as part of the answer.',
    ].join(' '),
    keywords: ['approve', 'connect', 'first visit', 'flow'],
    sourceUrl: 'https://tensorpass.app/docs',
  },
  {
    id: 'site-key',
    title: 'What is a site key? (for site owners)',
    category: 'developers',
    summary:
      'A public site key enables free answers, Sign in with TensorPass, Explore listing, and related features. Visitors can still use AI Wallet or OpenRouter without it.',
    body: [
      'Every production site needs a site key for free answers, Sign in with TensorPass, listing in Explore, and the connector for Claude and ChatGPT.',
      'Create it with the site-key command from the official docs (npx @tensorpass/aiconnect site-key your.domain).',
      'The key is public and works on localhost immediately once added to the site’s environment.',
      'Without a site key, chat can still work with AI Wallet or Sign in with OpenRouter.',
    ].join(' '),
    keywords: ['site key', 'explore', 'free answers', 'developer', 'owner'],
    sourceUrl: 'https://tensorpass.app/docs/quickstart/nextjs',
  },
  {
    id: 'add-to-site',
    title: 'How do I add AI Connect to my site?',
    category: 'developers',
    summary:
      'Pick the quickstart for your stack and follow the official docs for React, Next.js, JavaScript, Vue, Svelte, Shopify, or WordPress.',
    body: [
      'Pick the quickstart for your stack. The docs include React, Next.js, plain JavaScript, Vue, Svelte, Shopify, and WordPress.',
      'The MCP tools guide shows how to give the AI your site’s data.',
      'The guards page covers prompt injection protections for site owners.',
    ].join(' '),
    keywords: ['quickstart', 'nextjs', 'react', 'wordpress', 'shopify', 'developer'],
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
      'Some providers show a code to approve on their page; others redirect the window to an address where the wallet collects the result.',
      'If ChatGPT asks you to enable device code sign-in, turn it on in ChatGPT’s Security settings, then open the page again from the wallet (the page title is Sign in to Codex with ChatGPT).',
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
      'The number is the wallet’s error code. See the protocol page in the docs for meanings; check the provider’s status page for outages.',
    body: [
      'The number is the wallet’s error code.',
      'The meaning of each code is on the protocol page in the official documentation.',
      'A provider that is down or refuses an account shows its own message—you can check the provider’s status page to see when the service is back.',
    ].join(' '),
    keywords: ['error', 'code', 'unavailable', 'protocol'],
    sourceUrl: 'https://tensorpass.app/help',
  },
  {
    id: 'report-problem',
    title: 'How do I report a problem?',
    category: 'troubleshooting',
    summary:
      'Use Report a problem in AI Wallet Settings, email TensorPass support, or report security issues to security@tensorpass.app.',
    body: [
      'In AI Wallet, Report a problem at the end of Settings sends what you write to TensorPass support.',
      'Write to hello@tensorpass.app about any question the official help page does not cover.',
      'Report a vulnerability in private to security@tensorpass.app.',
      'You can check the status page whether the site, the docs, and email are running.',
    ].join(' '),
    keywords: ['support', 'email', 'security', 'status'],
    sourceUrl: 'https://tensorpass.app/help',
  },
];

export const troubleshootingSteps = [
  {
    title: 'AI Wallet does not show up',
    problem: 'The setup checker says AI Wallet is not on this browser.',
    steps: [
      'Install AI Wallet for Chrome, Edge, Brave, Opera, or Firefox—or use the TensorPass app on iPhone, iPad, or Android.',
      'Use a secure connection (HTTPS), or http://localhost when you are developing locally.',
      'Reload the page after installing or updating the extension.',
      'No extension? In the chat, choose Sign in with OpenRouter (available on any site).',
    ],
    sourceUrl: 'https://tensorpass.app/help',
  },
  {
    title: 'The site is not connected yet',
    problem: 'You have AI Wallet but the assistant still asks you to connect.',
    steps: [
      'In the chat panel, tap Connect and approve this site in the wallet window.',
      'Unlock AI Wallet if it is locked.',
      'If you turned this site off before, approve it again when prompted.',
    ],
    sourceUrl: 'https://tensorpass.app/docs',
  },
  {
    title: 'Sign-in never finishes',
    problem: 'A provider sign-in spins or fails.',
    steps: [
      'Read the reason in the wallet side panel.',
      'Use the button there to open the provider window again.',
      'For ChatGPT device sign-in, enable it in ChatGPT Security settings if you are asked.',
    ],
    sourceUrl: 'https://tensorpass.app/help',
  },
  {
    title: 'Reload after updating AI Wallet',
    problem: 'The site stopped talking to the wallet right after an extension update.',
    steps: [
      'Reload this tab once (Chrome disconnects open tabs when the extension updates).',
      'Connect again from the chat if needed.',
    ],
    sourceUrl: 'https://tensorpass.app/help',
  },
  {
    title: 'Error code or “AI unavailable”',
    problem: 'You see a numbered error or a message that AI is unavailable.',
    steps: [
      'Note the error number—the wallet protocol docs explain each code.',
      'If your provider is down, check that provider’s status page.',
      'Still stuck? Use Report a problem in AI Wallet Settings or email hello@tensorpass.app.',
    ],
    sourceUrl: 'https://tensorpass.app/help',
  },
];