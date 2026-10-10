import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet-async";
import AnimatedSection from "@/components/AnimatedSection";
import AnimatedCounter from "@/components/AnimatedCounter";
import CTASection from "@/components/CTASection";
import { motion } from "framer-motion";
import {
  BookOpen, Target, Users, Code, Globe, Brain,
  ChevronRight, Lightbulb, GraduationCap, ArrowRight,
  Puzzle, Compass, Sun, Sparkles, CheckCircle2, Star
} from "lucide-react";
import heroStudent from "@/assets/hero-student.jpg";
import tutoringImg from "@/assets/tutoring-session.jpg";
import learningMovementImg from "@/assets/learning-movement.jpg";
import codingImg from "@/assets/student-coding.jpg";

const whatWeDo = [
  { icon: BookOpen, title: "Academic Tutoring", desc: "Personalized support across core subjects for every grade level, from primary to high school.", color: "bg-blue-50 text-blue-600" },
  { icon: Target, title: "Test Preparation", desc: "Expert prep for SAT, ACT, ASVAB, GCSE, A-Levels, IELTS, JAMB, and 20+ standardized exams worldwide.", color: "bg-emerald-50 text-emerald-600" },
  { icon: Users, title: "Mentorship & Guidance", desc: "Goal-setting, study habits, career direction, and confidence-building with dedicated mentors.", color: "bg-amber-50 text-amber-600" },
  { icon: Code, title: "Future Skills", desc: "Coding, web development, Web3/DeFi literacy, critical thinking, and communication training.", color: "bg-violet-50 text-violet-600" },
  { icon: Globe, title: "Educational Outreach", desc: "Community workshops, partnerships, and access-oriented programs to widen opportunity.", color: "bg-rose-50 text-rose-600" },
];

const differentiators = [
  { icon: Lightbulb, title: "Personalized Approach", desc: "Every learning plan is tailored to the individual student's needs, goals, and pace." },
  { icon: Globe, title: "Global Perspective", desc: "Serving students across multiple countries with culturally responsive support." },
  { icon: GraduationCap, title: "Expert Educators", desc: "Experienced tutors and mentors from top institutions worldwide." },
  { icon: Puzzle, title: "Mind & Brain Games", desc: "Chess and Scrabble strengthen critical thinking alongside academic tutoring." },
  { icon: Compass, title: "Career-Aligned Guidance", desc: "Connecting students' strengths and interests with future career paths." },
  { icon: Sun, title: "Holiday Growth Sessions", desc: "Holiday programs covering future planning, personal development, and skill-building." },
];


const testimonials = [
  { name: "Adaeze O.", role: "Parent, Lagos, Nigeria", quote: "My son's confidence in math has grown tremendously since joining Nextorium.", rating: 5 },
  { name: "James K.", role: "Student, United States", quote: "Nextorium helped me score above 1200 on the SAT. The mentorship made all the difference.", rating: 5 },
  { name: "Priya S.", role: "Parent, Canada", quote: "The mentorship program gave my daughter clarity on her career path. Truly invaluable.", rating: 5 },
  { name: "Emeka N.", role: "Student, UK", quote: "The GCSE prep was exactly what I needed. My tutor made complex topics feel manageable.", rating: 5 },
];

const faqs = [
  { q: "Who are Nextorium's programs designed for?", a: "Our programs serve students from primary school through high school (ages 5–18+), as well as adult learners preparing for professional exams. We support families in the USA, Canada, UK, and across Europe." },
  { q: "Are sessions online or in-person?", a: "All our tutoring and mentorship sessions are delivered online, making quality education accessible from anywhere in the world. All you need is a computer and internet connection." },
  { q: "Which exams do you offer preparation for?", a: "We cover a wide range including SAT, ACT, PSAT, AP, GED (USA); GCSE, A-Levels, 11+, 13+, IELTS (UK); SSAT, CAEL, CELPIP (Canada); WAEC, NECO, JAMB, TOEFL, GMAT, and IB programs." },
  { q: "How does the first 2 weeks free offer work?", a: "New enrollees receive their first 2 weeks of tutoring completely free. Simply book a consultation, get your personalized plan, and your first 2 weeks are on us — no strings attached!" },
  { q: "How do I book a consultation?", a: "Visit our Contact page and fill out the inquiry form, or click any 'Book a Free Consultation' button across the site. An advisor will reach out within 24 hours." },
  { q: "Do you offer coding, web development, or Web3 courses?", a: "Yes! Our Future Skills track includes coding for kids and teens, web development fundamentals, and introductory Web3/DeFi education presented as future technology literacy." },
];

const serviceCards = [
  { title: "Primary School", desc: "Grades 1–5 / KS1–KS2", subjects: "Math, English, Science, Reading" },
  { title: "Middle School", desc: "Grades 6–8 / KS3", subjects: "All core subjects + study skills" },
  { title: "High School", desc: "Grades 9–12 / GCSE / A-Level", subjects: "Advanced subjects + exam prep" },
  { title: "Test Preparation", desc: "20+ standardized exams", subjects: "SAT, ACT, GCSE, A-Levels, IELTS & more" },
  { title: "Future Skills", desc: "Coding & innovation", subjects: "Python, Web Dev, Web3, Critical Thinking" },
  { title: "Holiday Programs", desc: "Intensive bootcamps", subjects: "Skill-building, career planning, fun learning" },
];

const Index = () => (
  <main>
    <Helmet>
      <title>Nextorium Academy | Global Tutoring &amp; Mentorship</title>
      <meta name="description" content="Personalized tutoring, mentorship, test prep &amp; future-ready skills for students across the USA, Canada, UK &amp; Europe. First 2 weeks free!" />
      <link rel="canonical" href="https://nextoriumacademy.com/" />
      <meta property="og:title" content="Nextorium Academy — Personalized Online Tutoring &amp; Mentorship" />
      <meta property="og:description" content="1:1 tutoring, mentorship, test prep, and future-ready skills for students across the USA, Canada, UK &amp; Europe. Your first 2 weeks are free." />
      <meta property="og:url" content="https://nextoriumacademy.com/" />
      <meta name="twitter:title" content="Nextorium Academy — Personalized Online Tutoring &amp; Mentorship" />
      <meta name="twitter:description" content="1:1 tutoring, mentorship, test prep, and future-ready skills for students worldwide. First 2 weeks free." />
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Nextorium Academy Consult",
        alternateName: ["Nextorium Academy", "Nextorium"],
        url: "https://nextoriumacademy.com/",
        logo: "https://nextoriumacademy.com/favicon.png",
        sameAs: [
          "https://www.instagram.com/nextoriumacademyconsult/",
          "https://www.tiktok.com/@nextoriumacademyconsult",
          "https://x.com/Nextorium",
          "https://www.youtube.com/channel/UCGIw_WohmM7_Pozf4qdD2KA",
        ],
      })}</script>
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "Nextorium Academy Consult",
        url: "https://nextoriumacademy.com/",
      })}</script>
      <script type="application/ld+json">{JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map(f => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      })}</script>
    </Helmet>
    {/* Hero */}
    <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
      <div className="container-wide mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection direction="left">
            <div className="text-primary-foreground">
              <div className="inline-flex items-center gap-2 bg-accent/20 text-accent rounded-full px-4 py-1.5 text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" /> Launch Offer: First 2 Weeks Free
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold leading-[1.1] mb-6 text-balance">
                Nextorium Academy — Personalized Online Tutoring and Global Mentorship
              </h1>
              <p className="text-lg sm:text-xl text-primary-foreground/80 leading-relaxed mb-8 max-w-xl">
                Personalized tutoring, global mentorship, international exam prep, and future-ready skills — empowering students across the USA, Canada, UK & Europe.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button asChild size="lg" className="bg-gold text-gold-foreground hover:bg-gold/90 rounded-full px-8 text-base font-semibold">
                  <Link to="/contact">Get Started <ArrowRight className="ml-2 w-4 h-4" /></Link>
                </Button>
                <Button asChild size="lg" className="rounded-full px-8 text-base bg-transparent border-2 border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10 hover:border-primary-foreground/80">
                  <Link to="/contact">Book a Free Consultation</Link>
                </Button>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-primary-foreground/70 text-xs sm:text-sm">
                <span className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent" /> Personalized tutoring</span>
                <span className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent" /> Global mentorship</span>
                <span className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent" /> International test prep</span>
                <span className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-accent" /> Future-ready skills</span>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.2}>
            <div className="relative pt-10 sm:pt-14 pb-6 px-4 sm:px-8">
              {/* Decorative glow */}
              <div className="absolute inset-x-6 top-12 bottom-6 rounded-[2rem] bg-gradient-to-br from-accent/20 via-transparent to-gold/20 blur-2xl" aria-hidden="true" />

              {/* Student photo */}
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl ring-1 ring-primary-foreground/10">
                <img
                  src={heroStudent}
                  alt="Confident young student smiling, ready to learn with Nextorium"
                  width={1024}
                  height={1024}
                  className="w-full h-auto object-cover aspect-square"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>

              {/* Sticker: Aha! */}
              <motion.div
                initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
                animate={{ opacity: 1, scale: 1, rotate: -8 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 180, damping: 12 }}
                className="absolute top-2 left-0 sm:left-2 select-none"
              >
                <motion.div
                  animate={{ y: [0, -6, 0], rotate: [-8, -6, -8] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="bg-card text-primary px-4 py-1.5 sm:px-5 sm:py-2 rounded-md shadow-xl border-2 border-primary"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  <span className="text-xl sm:text-3xl font-extrabold tracking-tight">Aha!</span>
                </motion.div>
              </motion.div>

              {/* Sticker: Got it! */}
              <motion.div
                initial={{ opacity: 0, scale: 0.6, rotate: 20 }}
                animate={{ opacity: 1, scale: 1, rotate: 6 }}
                transition={{ delay: 0.75, type: "spring", stiffness: 180, damping: 12 }}
                className="absolute top-0 right-2 sm:right-6 select-none"
              >
                <motion.div
                  animate={{ y: [0, -8, 0], rotate: [6, 8, 6] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                  className="bg-gold text-gold-foreground px-4 py-1.5 sm:px-5 sm:py-2 rounded-md shadow-xl border-2 border-gold-foreground/10"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  <span className="text-xl sm:text-3xl font-extrabold tracking-tight">Got it!</span>
                </motion.div>
              </motion.div>

              {/* Sticker: I can do it! */}
              <motion.div
                initial={{ opacity: 0, scale: 0.6, rotate: 8 }}
                animate={{ opacity: 1, scale: 1, rotate: -3 }}
                transition={{ delay: 1, type: "spring", stiffness: 180, damping: 12 }}
                className="absolute top-24 sm:top-28 right-0 sm:-right-2 select-none"
              >
                <motion.div
                  animate={{ y: [0, -5, 0], rotate: [-3, -1, -3] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                  className="bg-primary text-primary-foreground px-4 py-2 sm:px-6 sm:py-2.5 rounded-md shadow-2xl border-2 border-accent/40"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  <span className="text-lg sm:text-2xl font-extrabold tracking-tight">I can do it!</span>
                </motion.div>
              </motion.div>

              {/* Floating stat badge */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-2 left-2 sm:left-4 bg-card rounded-2xl px-3 py-2 shadow-xl flex items-center gap-2.5 border border-border"
              >
                <div className="w-9 h-9 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-4.5 h-4.5 text-accent" />
                </div>
                <div className="leading-tight">
                  <p className="text-xs font-bold text-foreground">Top Master Tutors</p>
                  <p className="text-[10px] text-muted-foreground">USA · UK · Canada · EU</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                className="absolute bottom-10 -right-1 sm:right-2 bg-card rounded-2xl px-3 py-2 shadow-xl flex items-center gap-2.5 border border-border"
              >
                <div className="w-9 h-9 rounded-full bg-gold/15 flex items-center justify-center shrink-0">
                  <Star className="w-4.5 h-4.5 text-gold fill-gold" />
                </div>
                <div className="leading-tight">
                  <p className="text-xs font-bold text-foreground">5.0 Parent Rating</p>
                  <p className="text-[10px] text-muted-foreground">Confidence guaranteed</p>
                </div>
              </motion.div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>

    {/* About Preview */}
    <section className="section-padding bg-background">
      <div className="container-wide mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection direction="left">
            <img src={learningMovementImg} alt="Diverse children reading books with chalkboard illustrations of a rocket and learning ideas" className="rounded-2xl shadow-lg w-full max-w-lg mx-auto h-[220px] sm:h-[420px] lg:h-[480px] object-cover" loading="lazy" width={1500} height={1371} />
          </AnimatedSection>
          <AnimatedSection direction="right" delay={0.1}>
            <span className="text-accent text-sm font-semibold uppercase tracking-wider">About Us</span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold mt-2 mb-4">More Than a Tutoring Platform — A Movement for Lifelong Learning</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              At Nextorium, we believe learning should spark growth beyond the classroom. Our academy connects students, mentors, and educators from around the world to create pathways for academic excellence, personal development, and opportunity.
            </p>
            <Link to="/about" className="inline-flex items-center text-accent font-semibold text-sm hover:underline">
              Read Our Story <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </AnimatedSection>
        </div>
      </div>
    </section>

    {/* What We Do */}
    <section className="section-padding bg-muted/50">
      <div className="container-wide mx-auto">
        <AnimatedSection>
          <div className="text-center mb-8 sm:mb-14">
            <span className="text-accent text-sm font-semibold uppercase tracking-wider">What We Do</span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold mt-2 mb-4">Comprehensive Learning, Globally Delivered</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">From academic foundations to future-ready skills, we cover every dimension of your child's growth.</p>
          </div>
        </AnimatedSection>
        <div className="mobile-rail sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 sm:gap-5">
          {whatWeDo.map((item, i) => (
            <AnimatedSection key={item.title} delay={i * 0.1}>
              <div className="premium-card group hover:-translate-y-1 text-center h-full">
                <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-semibold text-base mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* What Sets Us Apart */}
    <section className="section-padding bg-muted/50">
      <div className="container-wide mx-auto">
        <AnimatedSection>
          <div className="text-center mb-8 sm:mb-14">
            <span className="text-accent text-sm font-semibold uppercase tracking-wider">Why Nextorium</span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold mt-2 mb-4">What Sets Us Apart</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">We don't just tutor — we mentor, inspire, and prepare students for the real world.</p>
          </div>
        </AnimatedSection>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {differentiators.map((d, i) => (
            <AnimatedSection key={d.title} delay={i * 0.08}>
              <div className="premium-card h-full hover:-translate-y-1 group">
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-accent/10 flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  <d.icon className="w-5 h-5 text-accent group-hover:text-accent-foreground transition-colors" />
                </div>
                <h3 className="font-heading font-semibold text-sm sm:text-lg mb-1 sm:mb-2">{d.title}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{d.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>


    {/* Services Spotlight */}
    <section className="section-padding bg-muted/50">
      <div className="container-wide mx-auto">
        <AnimatedSection>
          <div className="text-center mb-8 sm:mb-14">
            <span className="text-accent text-sm font-semibold uppercase tracking-wider">Programs</span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold mt-2 mb-4">Explore Our Programs</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Supporting students at every stage — from UK Key Stages and US/Canada Grades to European primary, lower, and upper secondary.</p>
          </div>
        </AnimatedSection>
        <div className="mobile-rail sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
          {serviceCards.map((s, i) => (
            <AnimatedSection key={s.title} delay={i * 0.08}>
              <Link to="/services" className="premium-card block h-full hover:-translate-y-1 group">
                <h3 className="font-heading font-semibold text-lg mb-1 group-hover:text-accent transition-colors">{s.title}</h3>
                <p className="text-sm text-accent font-medium mb-2">{s.desc}</p>
                <p className="text-sm text-muted-foreground">{s.subjects}</p>
                <div className="mt-4 flex items-center text-accent text-sm font-medium">
                  Learn More <ArrowRight className="ml-1 w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Outcomes */}
    <section className="section-padding bg-background">
      <div className="container-wide mx-auto">
        <AnimatedSection>
          <div className="text-center mb-8 sm:mb-14">
            <span className="text-accent text-sm font-semibold uppercase tracking-wider">Impact</span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold mt-2 mb-4">Built for Student Success</h2>
          </div>
        </AnimatedSection>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
          <AnimatedCounter end={100} suffix="%" label="Personalized Learning Plans" />
          <AnimatedCounter end={20} suffix="+" label="Core Subjects Supported" />
          <AnimatedCounter end={4} label="Global Markets Served" />
          <AnimatedCounter end={6} suffix="+" label="Future Skills Tracks" />
        </div>
      </div>
    </section>

    {/* Image Section */}
    <section className="section-padding bg-muted/50">
      <div className="container-wide mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection direction="left">
            <img src={tutoringImg} alt="Student wearing headphones and smiling while learning on a laptop in a classroom" className="rounded-2xl shadow-lg w-full max-w-lg mx-auto h-[220px] sm:h-[420px] lg:h-[480px] object-cover" loading="lazy" width={1024} height={683} />
          </AnimatedSection>
          <AnimatedSection direction="right" delay={0.1}>
            <span className="text-accent text-sm font-semibold uppercase tracking-wider">Our Approach</span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold mt-2 mb-4">Learning That Adapts to Every Student</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              We believe every child learns differently. That's why every learning plan at Nextorium is custom-built around your child's strengths, challenges, goals, and pace. Our tutors don't just teach — they mentor, encourage, and inspire.
            </p>
            <div className="space-y-3">
              {["One-on-one & small group options", "Culturally responsive, globally aware", "Regular progress updates for parents", "Flexible scheduling across time zones"].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
            <Button asChild className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-6">
              <Link to="/services">Explore Services <ArrowRight className="ml-2 w-4 h-4" /></Link>
            </Button>
          </AnimatedSection>
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="section-padding bg-background">
      <div className="container-wide mx-auto">
        <AnimatedSection>
          <div className="text-center mb-8 sm:mb-14">
            <span className="text-accent text-sm font-semibold uppercase tracking-wider">Testimonials</span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold mt-2 mb-4">What Families Are Saying</h2>
          </div>
        </AnimatedSection>
        <div className="mobile-rail sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
          {testimonials.map((t, i) => (
            <AnimatedSection key={t.name} delay={i * 0.1}>
              <div className="premium-card h-full">
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed mb-4 italic">"{t.quote}"</p>
                <div>
                  <p className="font-heading font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* FAQ */}
    <section id="faq" className="section-padding bg-muted/50">
      <div className="container-narrow mx-auto">
        <AnimatedSection>
          <div className="text-center mb-8 sm:mb-14">
            <span className="text-accent text-sm font-semibold uppercase tracking-wider">FAQ</span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold mt-2 mb-4">Frequently Asked Questions</h2>
          </div>
        </AnimatedSection>
        <div className="space-y-2 sm:space-y-4">
          {faqs.map((faq, i) => (
            <AnimatedSection key={i} delay={i * 0.05}>
              <details className="premium-card group" >
                <summary className="flex items-center justify-between cursor-pointer font-heading font-semibold text-base list-none">
                  {faq.q}
                  <ChevronRight className="w-5 h-5 text-accent transition-transform group-open:rotate-90 shrink-0 ml-4" />
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </details>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <CTASection />
  </main>
);

export default Index;
