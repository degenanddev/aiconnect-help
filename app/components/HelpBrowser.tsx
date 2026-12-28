'use client';

import { useMemo, useState } from 'react';
import { helpArticles, troubleshootingSteps } from '../../lib/helpContent.ts';
import { getArticleById, searchHelp } from '../../lib/helpSearch.ts';

export function HelpBrowser() {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(helpArticles[0]?.id ?? '');

  const results = useMemo(() => searchHelp(query), [query]);
  const displayed = query.trim() ? results : results;
  const selected = getArticleById(selectedId) ?? helpArticles[0];

  return (
    <section className="card" aria-labelledby="help-browser-title">
      <span className="pill">Help center</span>
      <h2 id="help-browser-title">Browse answers</h2>
      <p className="muted">
        Short answers drawn from TensorPass’s public help and docs. Each topic links to the official page if you want
        the full detail.
      </p>
      <label className="muted" htmlFor="help-search">
        Search
      </label>
      <input
        id="help-search"
        className="search-input"
        placeholder="Try “install wallet”, “who pays”, or “sign in stuck”"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <ul className="article-list">
        {displayed.map(({ article }) => (
          <li key={article.id}>
            <button
              type="button"
              aria-current={selected?.id === article.id}
              onClick={() => setSelectedId(article.id)}
            >
              {article.title}
              <span className="meta">
                {article.category}
              </span>
            </button>
          </li>
        ))}
        {query.trim() && displayed.length === 0 ? (
          <li className="muted">No articles matched. Try fewer or different words.</li>
        ) : null}
      </ul>
      {selected ? (
        <article className="article-body">
          <h3>{selected.title}</h3>
          <p>{selected.body}</p>
          <p className="muted">
            Source:
            {' '}
            <a href={selected.sourceUrl} rel="noopener noreferrer">
              {selected.sourceUrl}
            </a>
          </p>
        </article>
      ) : null}
      <h3 style={{ marginTop: '1.5rem' }}>Common setup issues</h3>
      <ul className="trouble-list">
        {troubleshootingSteps.map((item) => (
          <li key={item.title}>
            <strong>{item.title}</strong>
            {' — '}
            {item.problem}
            <ul>
              {item.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}