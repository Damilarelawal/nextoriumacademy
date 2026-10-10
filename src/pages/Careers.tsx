import { useState } from "react";
import { Helmet } from "react-helmet-async";
import AnimatedSection from "@/components/AnimatedSection";
import CTASection from "@/components/CTASection";
import { Heart, Globe, Lightbulb, Users, BookOpen, Send, Award, Clock, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const whyJoin = [
  { icon: Globe, title: "Global Impact", desc: "Make a difference in students' lives across four continents." },
  { icon: Lightbulb, title: "Innovative Environment", desc: "Work with cutting-edge tools and modern educational approaches." },
  { icon: Heart, title: "Meaningful Work", desc: "Every session you lead shapes a student's future." },
  { icon: Clock, title: "Flexible Schedule", desc: "Work from anywhere with scheduling that fits your life." },
  { icon: TrendingUp, title: "Professional Growth", desc: "Continuous development opportunities and mentorship." },
  { icon: Award, title: "Competitive Compensation", desc: "Fair pay that reflects your expertise and dedication." },
];

const qualities = [
  "Passion for education and student development",
  "Strong subject matter expertise",
  "Excellent communication skills",
  "Patience and adaptability",
  "Experience with online learning platforms",
  "Commitment to diversity and inclusion",
];

const roles = ["Tutor", "Mentor", "Content Developer", "Program Coordinator", "Other"];

const Careers = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", role: "", experience: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Application Received!", description: "We'll review your application and get back to you soon." });
    setForm({ name: "", email: "", role: "", experience: "", message: "" });
  };

  return (
    <main>
      <Helmet>
        <title>Careers — Nextorium Academy</title>
        <meta name="description" content="Join the Nextorium team. Explore tutoring, mentorship, and content development roles with a global online education leader." />
        <link rel="canonical" href="https://nextoriumacademy.com/careers" />
        <meta property="og:title" content="Careers at Nextorium — Join Our Global Teaching Team" />
        <meta property="og:description" content="Tutor, mentor, content developer, and program roles at a global online education leader serving students across four continents." />
        <meta property="og:url" content="https://nextoriumacademy.com/careers" />
        <meta name="twitter:title" content="Careers at Nextorium — Join Our Global Teaching Team" />
        <meta name="twitter:description" content="Tutor, mentor, content developer, and program roles at a global online education leader." />
      </Helmet>
      <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <div className="container-wide mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <AnimatedSection>
            <div className="max-w-3xl text-primary-foreground">
              <span className="text-accent text-sm font-semibold uppercase tracking-wider">Careers</span>
              <h1 className="text-4xl sm:text-5xl font-heading font-bold mt-2 mb-6 leading-[1.1]">
                Careers at Nextorium — Join Our Team
              </h1>
              <p className="text-lg text-primary-foreground/80 leading-relaxed max-w-2xl">
                Join a team of passionate educators, mentors, and innovators dedicated to empowering students across the globe.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Why Join */}
      <section className="section-padding bg-background">
        <div className="container-wide mx-auto">
          <AnimatedSection>
            <div className="text-center mb-8 sm:mb-14">
              <span className="text-accent text-sm font-semibold uppercase tracking-wider">Why Join Us</span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold mt-2 mb-4">Build Your Career With Nextorium</h2>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
            {whyJoin.map((item, i) => (
              <AnimatedSection key={item.title} delay={i * 0.08}>
                <div className="premium-card h-full hover:-translate-y-1 group p-3 sm:p-8 flex flex-col items-start">
                  <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-accent/10 flex items-center justify-center shrink-0 group-hover:bg-accent transition-colors">
                    <item.icon className="w-4 h-4 sm:w-5 sm:h-5 text-accent group-hover:text-accent-foreground transition-colors" />
                  </div>
                  <div className="mt-2 sm:mt-4">
                    <h3 className="font-heading font-semibold text-sm sm:text-lg mb-1 sm:mb-2">{item.title}</h3>
                    <p className="text-[11px] sm:text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Qualities */}
      <section className="section-padding bg-muted/50">
        <div className="container-narrow mx-auto">
          <AnimatedSection>
            <div className="text-center mb-10">
              <h2 className="text-2xl font-heading font-bold mb-2">What We Look For</h2>
              <p className="text-muted-foreground">The ideal Nextorium team member brings…</p>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-2 sm:gap-3 max-w-2xl mx-auto">
            {qualities.map((q, i) => (
              <AnimatedSection key={q} delay={i * 0.05}>
                <div className="flex items-center gap-2 sm:gap-3 bg-card rounded-lg sm:rounded-xl p-2.5 sm:p-4 border border-border h-full">
                  <Users className="w-4 h-4 sm:w-5 sm:h-5 text-accent shrink-0" />
                  <span className="text-[11px] sm:text-sm font-medium leading-snug">{q}</span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Application */}
      <section className="section-padding bg-background">
        <div className="container-narrow mx-auto max-w-2xl">
          <AnimatedSection>
            <h2 className="text-2xl font-heading font-bold mb-2 text-center">Apply to Join Our Team</h2>
            <p className="text-muted-foreground text-center mb-8">Tell us about yourself and how you'd like to contribute.</p>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <input required type="text" placeholder="Full Name *" aria-label="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-xl px-4 py-3 border border-border bg-card text-sm outline-none focus:ring-2 focus:ring-accent/30" />
                <input required type="email" placeholder="Email Address *" aria-label="Email Address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-xl px-4 py-3 border border-border bg-card text-sm outline-none focus:ring-2 focus:ring-accent/30" />
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <select required aria-label="Interested Role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="w-full rounded-xl px-4 py-3 border border-border bg-card text-sm outline-none focus:ring-2 focus:ring-accent/30">
                  <option value="">Interested Role *</option>
                  {roles.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
                <input type="text" placeholder="Years of Experience" aria-label="Years of Experience" value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} className="w-full rounded-xl px-4 py-3 border border-border bg-card text-sm outline-none focus:ring-2 focus:ring-accent/30" />
              </div>
              <textarea required rows={5} placeholder="Tell us about yourself and your teaching philosophy *" aria-label="Tell us about yourself and your teaching philosophy" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full rounded-xl px-4 py-3 border border-border bg-card text-sm outline-none focus:ring-2 focus:ring-accent/30 resize-none" />
              <Button type="submit" size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 rounded-full text-base">
                Submit Application <Send className="ml-2 w-4 h-4" />
              </Button>
            </form>
          </AnimatedSection>
        </div>
      </section>

      {/* Closing */}
      <section className="py-12 bg-muted/50">
        <div className="container-narrow mx-auto text-center">
          <AnimatedSection>
            <p className="text-lg font-heading font-semibold text-foreground mb-2">At Nextorium, you don't just teach — you transform lives.</p>
            <p className="text-muted-foreground text-sm">Join us in building a world where every learner has the tools and mentorship to reach their full potential.</p>
          </AnimatedSection>
        </div>
      </section>

      <CTASection headline="Not Ready to Apply? Let's Talk." description="Have questions about working with Nextorium? Reach out and we'll be happy to chat." primaryCta="Contact Us" secondaryCta="Learn More About Us" secondaryHref="/about" />
    </main>
  );
};

export default Careers;
