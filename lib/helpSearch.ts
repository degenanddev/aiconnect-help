import type { HelpArticle } from './helpContent.ts';
import { helpArticles } from './helpContent.ts';

export type SearchResult = {
  article: HelpArticle;
  score: number;
  matchedTerms: string[];
};

function tokenize(query: string): string[] {
  return query
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1);
}

function scoreArticle(article: HelpArticle, terms: string[]): { score: number; matched: string[] } {
  if (terms.length === 0) {
    return { score: 0, matched: [] };
  }

  const haystack = [
    article.title,
    article.summary,
    article.body,
    article.category,
    ...article.keywords,
  ]
    .join(' ')
    .toLowerCase();

  let score = 0;
  const matched: string[] = [];

  for (const term of terms) {
    if (article.title.toLowerCase().includes(term)) {
      score += 10;
      matched.push(term);
    } else if (article.keywords.some((k) => k.includes(term))) {
      score += 6;
      matched.push(term);
    } else if (haystack.includes(term)) {
      score += 3;
      matched.push(term);
    }
  }

  if (matched.length === terms.length) {
    score += 5;
  }

  return { score, matched };
}

export function searchHelp(query: string, articles: HelpArticle[] = helpArticles): SearchResult[] {
  const trimmed = query.trim();
  if (!trimmed) {
    return articles.map((article) => ({ article, score: 0, matchedTerms: [] }));
  }

  const terms = tokenize(trimmed);
  const results: SearchResult[] = [];

  for (const article of articles) {
    const { score, matched } = scoreArticle(article, terms);
    if (score > 0) {
      results.push({ article, score, matchedTerms: matched });
    }
  }

  return results.sort((a, b) => b.score - a.score || a.article.title.localeCompare(b.article.title));
}

export function getArticleById(id: string, articles: HelpArticle[] = helpArticles): HelpArticle | undefined {
  return articles.find((a) => a.id === id);
}

export function formatArticleForTool(article: HelpArticle): string {
  return JSON.stringify({
    id: article.id,
    title: article.title,
    category: article.category,
    summary: article.summary,
    body: article.body,
    sourceUrl: article.sourceUrl,
  });
}