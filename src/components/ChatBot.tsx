import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  role: "user" | "bot";
  content: string;
}

const quickPrompts = [
  "What programs do you offer?",
  "Which exams do you support?",
  "How does the first 2 weeks free offer work?",
  "Tell me about pricing",
  "How do I enroll my child?",
  "Do you offer coding or web development?",
];

const knowledgeBase: Record<string, string> = {
  "programs|offer|services|what do you": `We offer a comprehensive range of programs:\n\n📚 **Academic Tutoring** — Primary, middle & high school across all core subjects\n📝 **Test Preparation** — SAT, ACT, GCSE, A-Levels, IELTS, JAMB & more\n🧭 **Mentorship & Guidance** — Goal setting, career exposure, confidence building\n💻 **Future Skills** — Coding, web development, Web3/DeFi literacy\n🌍 **Educational Outreach** — Workshops & community programs\n\nWould you like to know more about any specific program?`,
  "exam|test|sat|act|gcse|ielts|jamb|prep": `We support a wide range of exams across regions:\n\n🇺🇸 **USA:** PSAT, SAT, ACT, HSPT, AP Exams, GED\n🇬🇧 **UK:** GCSE, IGCSE, A-Levels, 11+, 13+, UKiset, IELTS\n🇨🇦 **Canada:** SSAT, CAEL, CELPIP, GED, SAT/ACT\n🌍 **International:** WAEC, NECO, JAMB, GMAT, TOEFL, IB\n\nAll prep includes personalized study plans and practice materials.`,
  "first month|first 2 weeks|two weeks|free|launch offer|promotion|discount": `🎉 **Launch Offer: Your First 2 Weeks are FREE!**\n\nAs a new enrollee, your first 2 weeks of tutoring are completely free — no strings attached.\n\nWe also offer:\n• Sibling discounts\n• Multi-subject discounts\n• Referral rewards\n\nReady to get started? Book a free consultation and we'll create a personalized plan for your child.`,
  "pricing|cost|price|how much|fee|rate": `Here's our guide pricing (varies by region):\n\n**1-on-1 Tutoring (per hour):**\n• USA: $10–$20 | UK: £5–£15\n• Canada: CAD 10–20 | Europe: €10–€20\n\n**Small Group (per student/hour):**\n• USA: $20–$35 | UK: £12–£20\n• Canada: CAD 20–30 | Europe: €10–€15\n\n**Exam Prep Packages (6–12 weeks):**\n• USA: $150–$300 | UK: £100–£200\n• Canada: CAD 200–400 | Europe: €150–€300\n\n**Monthly Packages:**\n🥉 Bronze: 4 hrs/month\n🥈 Silver: 8 hrs/month\n🥇 Gold: 12–16 hrs/month\n\n💡 Don't forget: your **first 2 weeks are free**! Plus sibling discounts, multi-subject discounts & referral rewards.\n\nWant a personalized quote? Book a free consultation!`,
  "enroll|register|sign up|get started|how do i": `Enrolling is simple — just 3 steps:\n\n1️⃣ **Share Your Goals** — Tell us about your child's needs\n2️⃣ **Get a Personalized Plan** — We design a tailored learning roadmap\n3️⃣ **Book Your Free Consultation** — Meet with our advisors\n\n🎉 Remember, your first 2 weeks are free!\n\nVisit our Contact page or click "Book a Free Consultation" to begin.`,
  "coding|programming|web development|web3|defi|future skill": `Yes! We offer future-ready skills training:\n\n💻 **Coding for Kids & Teens** — Scratch, Python, JavaScript\n🌐 **Web Development** — HTML, CSS, JS, React basics\n🔗 **Web3 & DeFi Education** — Blockchain literacy, digital finance awareness\n🧠 **Critical Thinking & Communication** — Essential soft skills\n\nThese are available as standalone courses or alongside academic tutoring.`,
  "contact|reach|email|phone|hours": `📧 **Email:** nextoriumacademy@gmail.com\n📱 **Nigeria WhatsApp:** [0901 773 4318](https://wa.me/2349017734318)\n🇺🇸 **USA WhatsApp:** [+1 229 642 5934](https://wa.me/12296425934)\n⏰ **Hours:** Monday–Saturday, 24 hours | Sunday: Closed\n\nTap either number to open WhatsApp, or reach us through our Contact page.\n\nWe'd love to hear from you! 😊`,
  "about|who are you|nextorium": `**Nextorium Academy Consult** is a global online tutoring organization serving students across the USA, Canada, UK, and Europe.\n\nOur mission is to empower students with the knowledge, skills, and confidence to excel academically and achieve their future goals.\n\n🌟 Our name combines "Next" (what's ahead) with "Orium" (a place of growth) — a forward-looking learning community.\n\n**Core Values:** Excellence • Mentorship • Innovation • Accessibility • Community Impact`,
};

function getBotResponse(input: string): string {
  const lower = input.toLowerCase();
  for (const [pattern, response] of Object.entries(knowledgeBase)) {
    const keywords = pattern.split("|");
    if (keywords.some((k) => {
      // Whole-word match so "contact" doesn't trigger the "act" exam keyword
      const escaped = k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const lead = /^\w/.test(k) ? "\\b" : "";
      const trail = /\w$/.test(k) ? "(?:s|es)?\\b" : "\\b";
      return new RegExp(lead + escaped + trail).test(lower);
    })) return response;
  }
  return `Thank you for your question! I'd love to help you with that.\n\nFor the most accurate answer, I'd recommend:\n• **Book a free consultation** — our advisors can help personally\n• **Email us** at nextoriumacademy@gmail.com\n• **Visit our Contact page** for more options\n\nIs there anything else I can help with? Try asking about our programs, pricing, or exams we support!`;
}

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [bubbleDismissed, setBubbleDismissed] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", content: "Hi there! 👋 I'm your Nextorium assistant. How can I help you today?\n\nYou can ask me about our programs, pricing, exams, or how to enroll. Your **first 2 weeks are free** for new students!" },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Welcome bubble popup after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen && !bubbleDismissed) {
        setShowBubble(true);
      }
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  // Auto-hide bubble after 8 seconds
  useEffect(() => {
    if (showBubble) {
      const hide = setTimeout(() => setShowBubble(false), 8000);
      return () => clearTimeout(hide);
    }
  }, [showBubble]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "bot", content: getBotResponse(text) }]);
    }, 600);
  };

  return (
    <>
      {/* Welcome Bubble */}
      <AnimatePresence>
        {showBubble && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="fixed bottom-[100px] right-6 z-50 max-w-[240px] bg-card border border-border rounded-2xl rounded-br-md shadow-xl px-4 py-3 cursor-pointer"
            onClick={() => { setShowBubble(false); setBubbleDismissed(true); setIsOpen(true); }}
          >
            <button
              onClick={(e) => { e.stopPropagation(); setShowBubble(false); setBubbleDismissed(true); }}
              className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-muted border border-border flex items-center justify-center text-muted-foreground hover:text-foreground"
            >
              <X className="w-3 h-3" />
            </button>
            <p className="text-sm text-foreground leading-snug">
              👋 Hi! Need help with programs, pricing, or enrollment? <span className="text-accent font-semibold">Chat with me!</span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => { setShowBubble(false); setBubbleDismissed(true); setIsOpen(true); }}
            className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-accent text-accent-foreground shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center"
            aria-label="Open chat"
          >
            <MessageCircle className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] h-[520px] max-h-[calc(100vh-6rem)] bg-card border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-primary text-primary-foreground px-4 py-3 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                  <Bot className="w-4 h-4 text-accent-foreground" />
                </div>
                <div>
                  <p className="font-heading font-semibold text-sm">Nextorium Assistant</p>
                  <p className="text-[10px] text-primary-foreground/60">Always here to help</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} aria-label="Close" className="p-1 hover:opacity-70">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
              {messages.map((msg, i) => (
                <div key={i} className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  {msg.role === "bot" && (
                    <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-1">
                      <Bot className="w-3 h-3 text-accent" />
                    </div>
                  )}
                  <div className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === "user"
                      ? "bg-accent text-accent-foreground rounded-br-md"
                      : "bg-muted text-foreground rounded-bl-md"
                  }`}>
                    {msg.content.split(/(\*\*.*?\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, j) => {
                      const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
                      if (linkMatch) {
                        return (
                          <a key={j} href={linkMatch[2]} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline break-all">
                            {linkMatch[1]}
                          </a>
                        );
                      }
                      return part.startsWith("**") && part.endsWith("**")
                        ? <strong key={j}>{part.slice(2, -2)}</strong>
                        : part;
                    })}
                  </div>
                  {msg.role === "user" && (
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                      <User className="w-3 h-3 text-primary" />
                    </div>
                  )}
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Quick Prompts */}
            {messages.length <= 1 && (
              <div className="px-4 pb-2 flex flex-wrap gap-1.5">
                {quickPrompts.map((p) => (
                  <button
                    key={p}
                    onClick={() => sendMessage(p)}
                    className="text-[11px] bg-muted hover:bg-accent/10 text-foreground rounded-full px-2.5 py-1 transition-colors"
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="border-t border-border p-3 flex gap-2 shrink-0">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
                placeholder="Ask me anything..."
                className="flex-1 bg-muted rounded-full px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-accent/30"
              />
              <Button
                size="sm"
                onClick={() => sendMessage(input)}
                aria-label="Send message"
                className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 w-9 h-9 p-0"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;
