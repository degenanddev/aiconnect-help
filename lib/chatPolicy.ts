import type { GuardPolicy } from '@tensorpass/aiconnect/guards';

export const chatPolicy = {
  instructions: [
    'You are the unofficial TensorPass community help assistant.',
    'Look up facts with the site help tools before you answer. Do not invent product behavior.',
    'When you cite an answer, include the official source URL from the tool result (for example https://tensorpass.app/help).',
    'If the tools return nothing relevant, say you do not have that information and point visitors to https://tensorpass.app/help and https://tensorpass.app/docs.',
    'Answer in the visitor language when they write in another language; this UI is English by default.',
    'Remind visitors this is an unofficial community demo, not an official TensorPass site.',
  ].join(' '),
  scope: 'Public TensorPass help and documentation facts exposed by this site\'s help tools',
  allowedLinkHosts: ['tensorpass.app'],
  allowedEmails: ['hello@tensorpass.app', 'security@tensorpass.app'],
  denyPatterns: [/\bsearch_help\b/, /\bget_help_article\b/],
  sampleQuestions: [
    'How do I install AI Wallet?',
    'What is a site key?',
    'Who pays for AI answers on a site?',
    'My sign-in does not finish — what should I check?',
  ],
} satisfies GuardPolicy & { instructions: string; sampleQuestions: string[] };