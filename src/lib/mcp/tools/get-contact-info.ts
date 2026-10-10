import { defineTool } from "@lovable.dev/mcp-js";

const contact = {
  organization: "Nextorium Academy Consult",
  email: "nextoriumacademy@gmail.com",
  whatsapp_nigeria: "+234 901 773 4318 (local: 0901 773 4318)",
  whatsapp_nigeria_chat_link: "https://wa.me/2349017734318",
  whatsapp_usa: "+1 229 642 5934",
  whatsapp_usa_chat_link: "https://wa.me/12296425934",
  hours: "Monday–Saturday, 24 hours. Sunday: closed.",
  website: "https://nextoriumacademy.com",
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