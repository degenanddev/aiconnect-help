import { HelpBrowser } from './components/HelpBrowser';
import { HelpChat } from './components/HelpChat';

export default function HomePage() {
  return (
    <main className="layout">
      <header className="hero">
        <h1>TensorPass help &amp; setup checker</h1>
        <p>
          Accurate, source-linked answers about AI Wallet, AI Connect, and getting started — plus a live diagnostic
          and an MCP-backed chat built with the official SDK. English UI; powered by your AI account, not site API keys.
        </p>
      </header>
      <HelpChat />
      <div style={{ marginTop: '1.25rem' }}>
        <HelpBrowser />
      </div>
      <footer className="footer-links">
        <a href="https://tensorpass.app/docs">Official docs</a>
        <a href="https://tensorpass.app/help">Official help</a>
        <a href="https://github.com/tensorpass/aiconnect">AI Connect on GitHub</a>
        <a href="https://www.npmjs.com/package/@tensorpass/aiconnect">npm @tensorpass/aiconnect</a>
      </footer>
    </main>
  );
}