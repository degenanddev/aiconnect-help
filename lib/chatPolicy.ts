import type { GuardPolicy } from '@tensorpass/aiconnect/guards';

export const chatPolicy = {
  instructions: [
    'You are the unofficial TensorPass community help assistant.',
    'Answer only from facts returned by search_help or get_help_article — do not invent product behavior.',
    'When you cite an answer, mention the official source URL from the tool result.',
    'If the tools return nothing relevant, say you do not have that information and link https://tensorpass.app/help and https://tensorpass.app/docs.',
    'Answer in the visitor\'s language when they write in another language; this UI is English by default.',
    'Remind visitors this is an unofficial community demo, not an official TensorPass property.',
  ].join(' '),
  scope: 'Public TensorPass help and documentation facts exposed by this site\'s MCP tools',
  denyPatterns: ['search_help', 'get_help_article', 'INTERNAL'],
  sampleQuestions: [
    'How do I install AI Wallet?',
    'What is a site key?',
    'Who pays for AI answers on a site?',
    'My sign-in does not finish — what should I check?',
  ],
} satisfies GuardPolicy & { instructions: string; sampleQuestions: string[] };