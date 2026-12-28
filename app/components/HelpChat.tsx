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
          <span className="pill">AI Connect</span>
          <h2 id="ai-chat-title">Ask the help assistant</h2>
          <p className="muted">
            Runs on your own AI account via AI Wallet or web sign-in. The assistant must call
            {' '}
            <code>search_help</code>
            {' '}
            /
            {' '}
            <code>get_help_article</code>
            {' '}
            before answering.
          </p>
          {!process.env.NEXT_PUBLIC_TENSORPASS_SITE_KEY ? (
            <p className="muted" role="status">
              No
              {' '}
              <code>NEXT_PUBLIC_TENSORPASS_SITE_KEY</code>
              {' '}
              — install AI Wallet or use Sign in with OpenRouter. Add a site key for TensorPass sign-in and free answers (
              <a href="https://tensorpass.app/docs/quickstart/nextjs">docs</a>
              ).
            </p>
          ) : null}
          <AiChatInline
            mcp="/api/mcp"
            system={chatPolicy.instructions}
            guards={chatPolicy}
            title="TensorPass help"
            suggestions={chatPolicy.sampleQuestions}
            toolLabels={{
              search_help: 'Searching help articles',
              get_help_article: 'Loading article',
            }}
            credit
          />
        </section>
        <DiagnosticPanel />
      </div>
    </AiConnectProvider>
  );
}