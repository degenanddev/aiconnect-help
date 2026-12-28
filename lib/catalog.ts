import type { HelpArticle } from './helpContent.ts';
import { helpArticles } from './helpContent.ts';
import { formatArticleForTool, getArticleById, searchHelp } from './helpSearch.ts';

export function searchHelpArticles(query: string, limit = 8): string {
  const results = searchHelp(query).slice(0, limit);
  if (results.length === 0) {
    return JSON.stringify({ results: [], hint: 'Try broader terms like wallet, site key, or sign in.' });
  }
  return JSON.stringify({
    results: results.map(({ article, score }) => ({
      id: article.id,
      title: article.title,
      category: article.category,
      summary: article.summary,
      score,
      sourceUrl: article.sourceUrl,
    })),
  });
}

export function getHelpArticle(id: string): string {
  const article = getArticleById(id);
  if (!article) {
    return JSON.stringify({ error: 'Article not found', id });
  }
  return formatArticleForTool(article);
}

export function listHelpArticleIds(): string[] {
  return helpArticles.map((a) => a.id);
}

export type { HelpArticle };