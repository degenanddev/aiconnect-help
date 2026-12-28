import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import {
  WebStandardStreamableHTTPServerTransport,
} from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { checkToolResult } from '@tensorpass/aiconnect/guards';
import { z } from 'zod';
import { getHelpArticle, searchHelpArticles } from '../../../lib/catalog.ts';
import { chatPolicy } from '../../../lib/chatPolicy.ts';
import { createRateLimit, tooManyRequests, visitorAddress } from '../../../lib/rateLimit.mjs';

const MAX_BODY_BYTES = 16_384;
const READ_ONLY = { readOnlyHint: true, openWorldHint: false };
const rateLimit = createRateLimit({ limit: 60, windowMs: 60_000 });

const text = (value: string, isError = false) => ({ content: [{ type: 'text' as const, text: value }], isError });

const checked = (value: string) => (checkToolResult(value, chatPolicy).ok
  ? text(value)
  : text('This result is not available.', true));

function helpServer(): McpServer {
  const server = new McpServer({ name: 'tensorpass-help', version: '0.1.0' });
  server.registerTool('search_help', {
    title: 'Search help articles',
    description:
      'Search unofficial community help articles sourced from TensorPass public docs. Returns JSON with id, title, summary, score, and sourceUrl.',
    inputSchema: {
      query: z.string().min(1).describe('Visitor question or keywords'),
    },
    annotations: READ_ONLY,
  }, async ({ query }) => checked(searchHelpArticles(query)));

  server.registerTool('get_help_article', {
    title: 'Get one help article',
    description: 'Load the full text of a help article by id from search_help results. Returns JSON with body and sourceUrl.',
    inputSchema: {
      id: z.string().min(1).describe('Article id, such as what-is-ai-wallet'),
    },
    annotations: READ_ONLY,
  }, async ({ id }) => checked(getHelpArticle(id)));

  return server;
}

export async function POST(request: Request): Promise<Response> {
  const allowed = rateLimit(visitorAddress(request.headers, 'x-real-ip'));
  if (!allowed.ok) {
    return tooManyRequests(allowed.retryAfterSeconds);
  }
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    maxRequestBodySize: MAX_BODY_BYTES,
  });
  await helpServer().connect(transport);
  return transport.handleRequest(request);
}

function methodNotAllowed(): Response {
  return Response.json({ error: 'Method not allowed' }, { status: 405, headers: { Allow: 'POST' } });
}

export const GET = methodNotAllowed;
export const DELETE = methodNotAllowed;