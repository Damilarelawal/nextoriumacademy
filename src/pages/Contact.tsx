import { useState } from "react";
import { Helmet } from "react-helmet-async";
import AnimatedSection from "@/components/AnimatedSection";
import CTASection from "@/components/CTASection";
import { Mail, Phone, Clock, MapPin, Send, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const contactInfo = [
  { icon: Mail, title: "Email Us", value: "nextoriumacademy@gmail.com", href: "mailto:nextoriumacademy@gmail.com" },
  { icon: Phone, title: "WhatsApp (Nigeria)", value: "+234 704 950 4465", href: "https://wa.me/2347049504465" },
  { icon: Smartphone, title: "USA Contact", value: "Coming soon — reach us on WhatsApp or email in the meantime", href: "" },
  { icon: Clock, title: "Hours", value: "Mon–Sat: 24 hours | Sun: Closed", href: "" },
  { icon: MapPin, title: "Locations", value: "USA • Canada • UK • Europe • Nigeria", href: "" },
];

const inquiryTypes = ["General Inquiry", "Enrollment", "Academic Tutoring", "Test Preparation", "Mentorship", "Future Skills / Coding", "Partnerships", "Other"];

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", type: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    const { error } = await supabase.from("contact_messages").insert({
      name: form.name,
      email: form.email,
      phone: form.phone || null,
      inquiry_type: form.type,
      message: form.message,
    });
    setSending(false);
    if (error) {
      toast({ title: "Something went wrong", description: "Your message could not be sent. Please try again or email us directly.", variant: "destructive" });
      return;
    }
    toast({ title: "Message Sent!", description: "We'll get back to you within 24 hours." });
    setForm({ name: "", email: "", phone: "", type: "", message: "" });
  };

  return (
    <main>
      <Helmet>
        <title>Contact — Nextorium Academy</title>
        <meta name="description" content="Book a free consultation, ask a question, or learn more about Nextorium Academy's tutoring and mentorship programs." />
        <link rel="canonical" href="https://nextorium-future-spark.lovable.app/contact" />
        <meta property="og:title" content="Contact Nextorium — Book a Free Consultation" />
        <meta property="og:description" content="Talk to an advisor, book a free consultation, or reach our team in Nigeria and the USA. Your first 2 weeks are free." />
        <meta property="og:url" content="https://nextorium-future-spark.lovable.app/contact" />
        <meta name="twitter:title" content="Contact Nextorium — Book a Free Consultation" />
        <meta name="twitter:description" content="Talk to an advisor, book a free consultation, or reach our team in Nigeria and the USA." />
      </Helmet>
      <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <div className="container-wide mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <AnimatedSection>
            <div className="max-w-3xl text-primary-foreground">
              <span className="text-accent text-sm font-semibold uppercase tracking-wider">Contact Us</span>
              <h1 className="text-4xl sm:text-5xl font-heading font-bold mt-2 mb-6 leading-[1.1]">
                Contact Us — Book a Free Consultation
              </h1>
              <p className="text-lg text-primary-foreground/80 leading-relaxed max-w-2xl">
                Book your free consultation, ask a question, or learn more about our programs. We'd love to hear from you.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-wide mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-16">
            {contactInfo.map((c, i) => (
              <AnimatedSection key={c.title} delay={i * 0.08}>
                <div className="premium-card text-center h-full">
                  <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-3">
                    <c.icon className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-heading font-semibold text-sm mb-1">{c.title}</h3>
                  {c.href ? (
                    <a href={c.href} className="text-sm text-accent hover:underline break-all">{c.value}</a>
                  ) : (
                    <p className="text-sm text-muted-foreground">{c.value}</p>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>

          <div className="max-w-2xl mx-auto">
            <AnimatedSection>
              <h2 className="text-2xl font-heading font-bold mb-2 text-center">Send Us a Message</h2>
              <p className="text-muted-foreground text-center mb-8">Fill out the form below and we'll respond within 24 hours.</p>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <input
                    required
                    type="text"
                    placeholder="Full Name *"
                    aria-label="Full Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl px-4 py-3 border border-border bg-card text-sm outline-none focus:ring-2 focus:ring-accent/30"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email Address *"
                    aria-label="Email Address"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl px-4 py-3 border border-border bg-card text-sm outline-none focus:ring-2 focus:ring-accent/30"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <input
                    type="tel"
                    placeholder="Phone (Optional)"
                    aria-label="Phone Number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-xl px-4 py-3 border border-border bg-card text-sm outline-none focus:ring-2 focus:ring-accent/30"
                  />
                  <select
                    required
                    aria-label="Inquiry Type"
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="w-full rounded-xl px-4 py-3 border border-border bg-card text-sm outline-none focus:ring-2 focus:ring-accent/30"
                  >
                    <option value="">Inquiry Type *</option>
                    {inquiryTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <textarea
                  required
                  rows={5}
                  placeholder="Your Message *"
                  aria-label="Your Message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-xl px-4 py-3 border border-border bg-card text-sm outline-none focus:ring-2 focus:ring-accent/30 resize-none"
                />
                <Button type="submit" size="lg" disabled={sending} className="w-full bg-accent text-accent-foreground hover:bg-accent/90 rounded-full text-base">
                  {sending ? "Sending…" : "Send Message"} <Send className="ml-2 w-4 h-4" />
                </Button>
              </form>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Social */}
      <section className="py-10 bg-muted/50 text-center">
        <p className="text-lg font-heading font-semibold mb-2">"Every great achievement begins with a single conversation. Let's start yours."</p>
        <p className="text-sm text-muted-foreground mb-4">Find us on social media</p>
        <div className="flex items-center justify-center gap-3">
          {[
            { name: "TikTok", href: "https://www.tiktok.com/@nextoriumacademyconsult" },
            { name: "Instagram", href: "https://www.instagram.com/nextoriumacademyconsult/" },
            { name: "X", href: "https://x.com/Nextorium" },
            { name: "LinkedIn", href: "https://linkedin.com" },
            { name: "YouTube", href: "https://www.youtube.com/channel/UCGIw_WohmM7_Pozf4qdD2KA" },
          ].map((platform) => (
            <a key={platform.name} href={platform.href} target="_blank" rel="noopener noreferrer" className="text-xs font-medium text-accent hover:underline">{platform.name}</a>
          ))}
        </div>
      </section>

      <CTASection />
    </main>
  );
};

export default Contact;
