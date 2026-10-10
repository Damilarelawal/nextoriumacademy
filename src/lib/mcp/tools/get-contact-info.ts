import { defineTool } from "@lovable.dev/mcp-js";

const contact = {
  organization: "Nextorium Academy Consult",
  email: "nextoriumacademy@gmail.com",
  whatsapp_nigeria: "+2347049504465",
  whatsapp_usa: "+12296425934",
  hours: "Monday–Saturday, 24 hours. Sunday: closed.",
  website: "https://nextorium.lovable.app",
  launch_offer: "First 2 weeks free for new enrollees.",
  regions_served: ["USA", "Canada", "UK", "Europe", "Nigeria"],
};

export default defineTool({
  name: "get_contact_info",
  title: "Get Nextorium contact info",
  description: "Return Nextorium Academy Consult's public contact information, hours, current launch offer, and regions served.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: JSON.stringify(contact, null, 2) }],
    structuredContent: contact,
  }),
});