import { defineTool } from "@lovable.dev/mcp-js";

const services = [
  { name: "Academic Tutoring", description: "Primary, middle, and high school tutoring across core subjects (math, sciences, English, humanities)." },
  { name: "Test Preparation", description: "Prep for SAT, ACT, PSAT, GCSE, IGCSE, A-Levels, 11+/13+, UKiset, IELTS, TOEFL, JAMB, WAEC, NECO, SSAT, CAEL, CELPIP, GED, GMAT, IB, and AP Exams." },
  { name: "Mentorship & Guidance", description: "Goal setting, career exposure, study habits, and confidence building for students." },
  { name: "Future Skills", description: "Coding (Scratch, Python, JavaScript), web development (HTML/CSS/JS/React), and Web3/DeFi literacy." },
  { name: "Educational Outreach", description: "Workshops and community programs partnering with schools and organizations." },
];

export default defineTool({
  name: "list_services",
  title: "List Nextorium services",
  description: "List the tutoring, test prep, mentorship, and future-skills services offered by Nextorium Academy Consult.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => ({
    content: [{ type: "text", text: services.map((s) => `- ${s.name}: ${s.description}`).join("\n") }],
    structuredContent: { services },
  }),
});