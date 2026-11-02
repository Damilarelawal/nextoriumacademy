import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { articles } from "../../../data/articles";

export default defineTool({
  name: "get_article",
  title: "Get blog article",
  description: "Fetch the full markdown content of a Nextorium Academy blog article by its slug.",
  inputSchema: {
    slug: z.string().min(1).describe("The article slug, e.g. how-to-ace-the-digital-sat-2025."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ slug }) => {
    const article = articles.find((a) => a.slug === slug);
    if (!article) {
      return { content: [{ type: "text", text: `No article found for slug "${slug}".` }], isError: true };
    }
    return {
      content: [{ type: "text", text: `# ${article.title}\n\n${article.summary}\n\n${article.content}` }],
      structuredContent: { article: JSON.parse(JSON.stringify(article)) },
    };
  },
});