'use client';

import { useState } from 'react';
import { AiConnect } from '@tensorpass/aiconnect';
import { AiChatInline, AiConnectProvider } from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';
import { chatPolicy } from '../../lib/chatPolicy.ts';
import { DiagnosticPanel } from './DiagnosticPanel';

function createClient() {
  const siteKey = process.env.NEXT_PUBLIC_TENSORPASS_SITE_KEY;
  return new AiConnect({
    ...(siteKey ? { siteKey } : {}),
    signInCallback: '/aiconnect/callback',
  });
}

export function HelpChat() {
  const [client] = useState(createClient);

  return (
    <AiConnectProvider client={client} locale="en">
      <div className="grid-two">
        <section className="card chat-shell" aria-labelledby="ai-chat-title">
          <span className="pill">Help assistant</span>
          <h2 id="ai-chat-title">Ask us anything</h2>
          <p className="muted">
            Answers run on your own AI account (through AI Wallet or a sign-in you choose).
            The assistant looks up official help topics before it replies.
          </p>
          <AiChatInline
            mcp="/api/mcp"
            system={chatPolicy.instructions}
            guards={chatPolicy}
            title="TensorPass help"
            suggestions={chatPolicy.sampleQuestions}
            toolLabels={{
              search_help: 'Searching help articles',
              get_help_article: 'Reading help article',
            }}
            credit
          />
        </section>
        <DiagnosticPanel />
      </div>
    </AiConnectProvider>
  );
}