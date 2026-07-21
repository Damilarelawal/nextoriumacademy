import { defineMcp } from "@lovable.dev/mcp-js";
import listArticles from "./tools/list-articles";
import getArticle from "./tools/get-article";
import listServices from "./tools/list-services";
import getContactInfo from "./tools/get-contact-info";

export default defineMcp({
  name: "nextorium-mcp",
  title: "Nextorium Academy MCP",
  version: "0.1.0",
  instructions:
    "Public tools for Nextorium Academy Consult, a global online tutoring service. Use list_articles and get_article to browse blog content, list_services to see tutoring/test-prep/mentorship offerings, and get_contact_info for contact details, hours, and the current launch offer.",
  tools: [listArticles, getArticle, listServices, getContactInfo],
});