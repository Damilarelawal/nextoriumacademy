import AnimatedSection from "@/components/AnimatedSection";
import CTASection from "@/components/CTASection";
import { BookOpen, Target, Users, Heart, Code, Globe, ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useState } from "react";
import blogHeroImg from "@/assets/blog-hero.jpg";
import { motion } from "framer-motion";

const categories = [
  { icon: BookOpen, title: "Study Tips & Learning Strategies", desc: "Proven methods to boost academic performance and build lasting study habits." },
  { icon: Target, title: "Test Preparation Guides", desc: "Expert advice for acing SAT, GCSE, A-Levels, and other major exams." },
  { icon: Users, title: "Mentorship & Personal Growth", desc: "Stories and insights on building confidence, setting goals, and personal development." },
  { icon: Heart, title: "Parenting & Educational Support", desc: "Resources for parents navigating their child's educational journey." },
  { icon: Code, title: "Coding & Future Skills", desc: "Guides to coding, web development, technology literacy, and innovation." },
  { icon: Globe, title: "Outreach & Impact Stories", desc: "How we're making a difference in communities around the world." },
];

const featuredPosts = [
  { title: "How to Ace the Digital SAT — 2025 Edition", category: "Test Preparation", date: "Mar 20, 2026", readTime: "7 min read" },
  { title: "SAT vs. ACT — Which Test Is Right for You?", category: "Test Preparation", date: "Mar 18, 2026", readTime: "6 min read" },
  { title: "Why Every Student Needs a Mentor", category: "Mentorship", date: "Mar 15, 2026", readTime: "5 min read" },
  { title: "How to Prepare for the IELTS in 8 Weeks", category: "Test Preparation", date: "Mar 12, 2026", readTime: "8 min read" },
  { title: "Mastering IGCSE Science: What Every Student Should Know", category: "Study Tips", date: "Mar 10, 2026", readTime: "6 min read" },
  { title: "Creating a Learning-Friendly Home Environment", category: "Parenting", date: "Mar 8, 2026", readTime: "4 min read" },
];

const Blog = () => {
  const [email, setEmail] = useState("");

  return (
    <main>
      <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <div className="container-wide mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="left">
              <div className="text-primary-foreground">
                <span className="text-accent text-sm font-semibold uppercase tracking-wider">Blog & Resources</span>
                <h1 className="text-4xl sm:text-5xl font-heading font-bold mt-2 mb-6 leading-[1.1]">
                  Insights for Students, Parents & Educators
                </h1>
                <p className="text-lg text-primary-foreground/80 leading-relaxed max-w-2xl">
                  Expert advice, learning strategies, and inspiring stories to support your educational journey.
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection direction="right" delay={0.2}>
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity }}>
                <img src={blogHeroImg} alt="Students reading and learning together" className="rounded-2xl shadow-2xl w-full" width={1024} height={768} />
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section-padding bg-background">
        <div className="container-wide mx-auto">
          <AnimatedSection>
            <h2 className="text-2xl font-heading font-bold mb-8">Browse by Topic</h2>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map((cat, i) => (
              <AnimatedSection key={cat.title} delay={i * 0.08}>
                <div className="premium-card h-full hover:-translate-y-1 group cursor-pointer">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-3 group-hover:bg-accent transition-colors">
                    <cat.icon className="w-5 h-5 text-accent group-hover:text-accent-foreground transition-colors" />
                  </div>
                  <h3 className="font-heading font-semibold text-base mb-1">{cat.title}</h3>
                  <p className="text-sm text-muted-foreground">{cat.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="section-padding bg-muted/50">
        <div className="container-wide mx-auto">
          <AnimatedSection>
            <h2 className="text-2xl font-heading font-bold mb-8">Featured Articles</h2>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 gap-6">
            {featuredPosts.map((post, i) => (
              <AnimatedSection key={post.title} delay={i * 0.1}>
                <div className="premium-card h-full hover:-translate-y-1 group cursor-pointer">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-medium text-accent bg-accent/10 px-2 py-0.5 rounded-full">{post.category}</span>
                    <span className="text-xs text-muted-foreground">{post.date}</span>
                  </div>
                  <h3 className="font-heading font-semibold text-lg mb-2 group-hover:text-accent transition-colors">{post.title}</h3>
                  <p className="text-xs text-muted-foreground">{post.readTime}</p>
                  <div className="mt-4 flex items-center text-accent text-sm font-medium">
                    Read Article <ArrowRight className="ml-1 w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-padding bg-background">
        <div className="container-narrow mx-auto text-center">
          <AnimatedSection>
            <Mail className="w-10 h-10 text-accent mx-auto mb-4" />
            <h2 className="text-2xl sm:text-3xl font-heading font-bold mb-3">Stay Connected. Keep Learning.</h2>
            <p className="text-muted-foreground mb-6 max-w-lg mx-auto">Join our community of students, parents, and educators receiving curated articles, study tips, and learning opportunities straight to their inbox.</p>
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 rounded-full px-5 py-3 border border-border bg-card text-sm outline-none focus:ring-2 focus:ring-accent/30"
              />
              <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-6">
                Subscribe
              </Button>
            </form>
          </AnimatedSection>
        </div>
      </section>

      <CTASection />
    </main>
  );
};

export default Blog;
