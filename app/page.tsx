import { HelpBrowser } from './components/HelpBrowser';
import { HelpChat } from './components/HelpChat';

export default function HomePage() {
  return (
    <main className="layout">
      <header className="hero">
        <h1>TensorPass help &amp; setup check</h1>
        <p>
          Friendly answers about AI Wallet, AI Connect, and getting started — with a short setup check
          and a help assistant that looks up the same topics. Answers use your own AI account, not the
          site owner’s API keys.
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
      </footer>
    </main>
  );
}