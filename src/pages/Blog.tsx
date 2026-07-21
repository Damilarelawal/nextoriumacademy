import { Helmet } from "react-helmet-async";
import AnimatedSection from "@/components/AnimatedSection";
import CTASection from "@/components/CTASection";
import { BookOpen, Target, Users, Heart, Code, Globe, ArrowRight, Mail, Clock, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useState } from "react";
import blogHeroImg from "@/assets/blog-hero.jpg";
import { motion } from "framer-motion";
import { articles } from "@/data/articles";
import { getOptimizedImageUrl } from "@/lib/images";

const categories = [
  { icon: BookOpen, title: "Study Tips & Learning Strategies", desc: "Proven methods to boost academic performance and build lasting study habits." },
  { icon: Target, title: "Test Preparation Guides", desc: "Expert advice for acing SAT, GCSE, A-Levels, and other major exams." },
  { icon: Users, title: "Mentorship & Personal Growth", desc: "Stories and insights on building confidence, setting goals, and personal development." },
  { icon: Heart, title: "Parenting & Educational Support", desc: "Resources for parents navigating their child's educational journey." },
  { icon: Code, title: "Coding & Future Skills", desc: "Guides to coding, web development, technology literacy, and innovation." },
  { icon: Globe, title: "Outreach & Impact Stories", desc: "How we're making a difference in communities around the world." },
];

const Blog = () => {
  const [email, setEmail] = useState("");
  const featured = articles.filter(a => a.featured);
  const rest = articles.filter(a => !a.featured);

  return (
    <main>
      <Helmet>
        <title>Blog &amp; Resources — Nextorium</title>
        <meta name="description" content="Expert advice, study strategies, and inspiring stories for students, parents, and educators from Nextorium Academy." />
        <link rel="canonical" href="https://nextorium-future-spark.lovable.app/blog" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <meta property="og:title" content="Nextorium Blog — Insights for Students, Parents &amp; Educators" />
        <meta property="og:description" content="Study strategies, test-prep guides, mentorship insights, and student success stories from the Nextorium team." />
        <meta property="og:url" content="https://nextorium-future-spark.lovable.app/blog" />
        <meta name="twitter:title" content="Nextorium Blog — Insights for Students, Parents &amp; Educators" />
        <meta name="twitter:description" content="Study strategies, test-prep guides, mentorship insights, and student success stories from the Nextorium team." />
      </Helmet>
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <div className="container-wide mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-20">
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
                <img src={blogHeroImg} alt="Insights for students, parents, and educators" className="rounded-2xl shadow-2xl w-full max-w-md mx-auto h-[280px] sm:h-[420px] lg:h-[480px] object-cover" width={1024} height={1024} loading="eager" fetchPriority="high" decoding="async" />
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Featured Articles — Large cards */}
      <section className="section-padding bg-background">
        <div className="container-wide mx-auto">
          <AnimatedSection>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold mb-10">Featured Articles</h2>
          </AnimatedSection>
          <div className="grid lg:grid-cols-2 gap-8">
            {featured.map((post, i) => (
              <AnimatedSection key={post.id} delay={i * 0.12}>
                <Link to={`/blog/${post.slug}`} className="group block">
                  <div className="premium-card p-0 overflow-hidden hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300">
                    <div className="aspect-[16/9] overflow-hidden">
                      <img
                        src={getOptimizedImageUrl(post.image, 760, 65)}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                        decoding="async"
                        width={760}
                        height={428}
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        onError={(e) => { (e.currentTarget as HTMLImageElement).src = blogHeroImg; }}
                      />
                    </div>
                    <div className="p-6 sm:p-8">
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="text-xs font-medium text-accent bg-accent/10 px-2.5 py-0.5 rounded-full">{post.category}</span>
                        {post.tags.slice(0, 2).map(tag => (
                          <span key={tag} className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{tag}</span>
                        ))}
                      </div>
                      <h3 className="font-heading font-bold text-xl sm:text-2xl mb-3 group-hover:text-accent transition-colors leading-tight">{post.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">{post.summary}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="font-medium text-foreground">{post.author}</span>
                          <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{post.date}</span>
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime}</span>
                        </div>
                        <span className="text-accent text-sm font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          Read <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* All Articles — List/card layout */}
      <section className="section-padding bg-muted/50">
        <div className="container-wide mx-auto">
          <AnimatedSection>
            <h2 className="text-2xl font-heading font-bold mb-8">Latest Articles</h2>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post, i) => (
              <AnimatedSection key={post.id} delay={i * 0.08}>
                <Link to={`/blog/${post.slug}`} className="group block h-full">
                  <div className="premium-card p-0 overflow-hidden h-full hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col">
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={getOptimizedImageUrl(post.image, 520, 62)}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                        decoding="async"
                        width={520}
                        height={325}
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        onError={(e) => { (e.currentTarget as HTMLImageElement).src = blogHeroImg; }}
                      />
                    </div>
                    <div className="p-5 sm:p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-medium text-accent bg-accent/10 px-2 py-0.5 rounded-full">{post.category}</span>
                      </div>
                      <h3 className="font-heading font-semibold text-lg mb-2 group-hover:text-accent transition-colors leading-snug">{post.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2 flex-1">{post.summary}</p>
                      <div className="flex items-center justify-between mt-auto pt-3 border-t border-border">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span className="font-medium text-foreground">{post.author}</span>
                          <span>·</span>
                          <span>{post.readTime}</span>
                        </div>
                        <span className="text-accent text-xs font-medium flex items-center gap-1">
                          Continue Reading <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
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

      {/* Newsletter */}
      <section className="section-padding bg-muted/50">
        <div className="container-narrow mx-auto text-center">
          <AnimatedSection>
            <Mail className="w-10 h-10 text-accent mx-auto mb-4" />
            <h2 className="text-2xl sm:text-3xl font-heading font-bold mb-3">Stay Connected. Keep Learning.</h2>
            <p className="text-muted-foreground mb-6 max-w-lg mx-auto">Join our community of students, parents, and educators receiving curated articles, study tips, and learning opportunities straight to their inbox.</p>
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                aria-label="Your email address"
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
