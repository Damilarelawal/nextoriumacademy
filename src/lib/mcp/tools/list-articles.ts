import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { articles } from "../../../data/articles";

export default defineTool({
  name: "list_articles",
  title: "List blog articles",
  description: "List all published Nextorium Academy blog articles with slug, title, summary, author, category, tags, and date. Use to discover available articles before fetching one.",
  inputSchema: {
    category: z.string().optional().describe("Optional category filter (case-insensitive substring match)."),
    tag: z.string().optional().describe("Optional tag filter (case-insensitive exact match)."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ category, tag }) => {
    let items = articles.map(({ content, ...meta }) => meta);
    if (category) {
      const c = category.toLowerCase();
      items = items.filter((a) => a.category.toLowerCase().includes(c));
    }
    if (tag) {
      const t = tag.toLowerCase();
      items = items.filter((a) => a.tags.some((x) => x.toLowerCase() === t));
    }
    return {
      content: [{ type: "text", text: JSON.stringify(items, null, 2) }],
      structuredContent: { count: items.length, articles: items },
    };
  },
});