import { Helmet } from "react-helmet-async";
import { Link, useNavigate } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";
import CTASection from "@/components/CTASection";
import { Button } from "@/components/ui/button";
import { Calculator, TrendingUp, Globe2, CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import mathChalkboard from "@/assets/math-chalkboard.jpg.asset.json";

/** Returns to the page the visitor came from; falls back to Services when they landed here directly. */
const BackLink = () => {
  const navigate = useNavigate();
  const hasHistory = typeof window !== "undefined" && (window.history.state?.idx ?? 0) > 0;

  return (
    <div className="mb-6">
      <button
        type="button"
        aria-label="Go back to the previous page"
        onClick={() => (hasHistory ? navigate(-1) : navigate("/services"))}
        className="group inline-flex items-center gap-2 text-sm font-medium text-primary-foreground/70 hover:text-accent transition-colors"
      >
        <span className="inline-flex w-8 h-8 items-center justify-center rounded-full border border-primary-foreground/25 bg-primary-foreground/5 group-hover:border-accent/60 group-hover:bg-accent/10 transition-colors">
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
        </span>
        Back
      </button>
    </div>
  );
};

const levels = [
  { title: "Primary Math (Grades 1–5 / KS1–KS2)", desc: "Number sense, arithmetic, fractions, and problem-solving foundations that make math click early." },
  { title: "Middle School Math (Grades 6–8)", desc: "Pre-algebra, geometry, ratios, and the confidence to handle multi-step problems." },
  { title: "High School Math (Grades 9–12)", desc: "Algebra I & II, geometry, trigonometry, pre-calculus, calculus, and statistics." },
  { title: "Exam Math (SAT, ACT, GCSE, A-Level, JAMB)", desc: "Targeted strategies, timed practice, and error analysis for the math sections of major exams." },
];

const approach = [
  "A diagnostic assessment to pinpoint exactly where your child stands",
  "A personalized learning plan built around their pace and goals",
  "1:1 live online sessions with expert math tutors",
  "Regular progress reports so parents always know what's improving",
  "Homework support and exam-style practice between sessions",
];

const MathTutoring = () => {
  return (
    <main>
      <Helmet>
        <title>Online Math Tutoring — Personalized 1:1 Math Tutors | Nextorium Academy</title>
        <meta name="description" content="Personalized online math tutoring for primary, middle, and high school students. Expert 1:1 math tutors for SAT, ACT, GCSE, A-Level & JAMB prep. First 2 weeks free." />
        <link rel="canonical" href="https://nextoriumacademy.com/services/math-tutoring" />
        <meta property="og:title" content="Online Math Tutoring — Personalized 1:1 Math Tutors | Nextorium Academy" />
        <meta property="og:description" content="Expert 1:1 online math tutoring for every level — from primary numeracy to SAT, ACT, GCSE and A-Level exam prep. First 2 weeks free." />
        <meta property="og:url" content="https://nextoriumacademy.com/services/math-tutoring" />
        <meta name="twitter:title" content="Online Math Tutoring — Personalized 1:1 Math Tutors | Nextorium Academy" />
        <meta name="twitter:description" content="Expert 1:1 online math tutoring for every level — from primary numeracy to SAT, ACT, GCSE and A-Level exam prep." />
      </Helmet>

      <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <div className="container-wide mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <AnimatedSection direction="left">
              <div className="max-w-3xl text-primary-foreground">
                <BackLink />
                <span className="text-accent text-sm font-semibold uppercase tracking-wider">Math Tutoring</span>
                <h1 className="text-4xl sm:text-5xl font-heading font-bold mt-2 mb-6 leading-[1.1]">
                  Online Math Tutoring That Builds Real Confidence
                </h1>
                <p className="text-lg text-primary-foreground/80 leading-relaxed max-w-2xl mb-8">
                  Personalized 1:1 math tutoring for students in the USA, Canada, UK, Europe, and Nigeria — from primary numeracy to SAT, ACT, GCSE, A-Level, and JAMB exam prep.
                </p>
                <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full">
                  <Link to="/contact">Book a Free Consultation <ArrowRight className="ml-2 w-4 h-4" /></Link>
                </Button>
              </div>
            </AnimatedSection>
            <AnimatedSection direction="right" delay={0.2}>
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity }}>
                <img src={mathChalkboard.url} alt="Students solving math problems on a classroom chalkboard" className="rounded-2xl shadow-2xl w-full h-[260px] sm:h-[360px] lg:h-[420px] object-cover" width={1200} height={800} loading="eager" fetchPriority="high" decoding="async" />
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-wide mx-auto">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <Calculator className="w-10 h-10 text-accent mx-auto mb-4" />
              <h2 className="text-3xl font-heading font-bold mb-3">Math Tutoring for Every Level</h2>
              <p className="text-muted-foreground">Wherever your child is in their math journey, we meet them there — and take them further.</p>
            </div>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {levels.map((l, i) => (
              <AnimatedSection key={l.title} delay={i * 0.08}>
                <div className="premium-card h-full">
                  <h3 className="font-heading font-semibold text-lg mb-2">{l.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{l.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-muted/50">
        <div className="container-wide mx-auto">
          <div className="max-w-3xl mx-auto">
            <AnimatedSection>
              <div className="text-center mb-10">
                <TrendingUp className="w-10 h-10 text-accent mx-auto mb-4" />
                <h2 className="text-3xl font-heading font-bold mb-3">How Our Math Tutoring Works</h2>
                <p className="text-muted-foreground">A proven, personalized approach — not one-size-fits-all worksheets.</p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <ul className="space-y-4">
                {approach.map((item) => (
                  <li key={item} className="flex items-start gap-3 bg-card rounded-xl p-4 border border-border">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-sm leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-wide mx-auto text-center max-w-2xl">
          <AnimatedSection>
            <Globe2 className="w-10 h-10 text-accent mx-auto mb-4" />
            <h2 className="text-3xl font-heading font-bold mb-4">Trusted by Families Worldwide</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our math tutors support students across the USA, Canada, the UK, Europe, and Nigeria — with flexible scheduling across time zones and your first 2 weeks free.
            </p>
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full">
              <Link to="/contact">Get Started Today <ArrowRight className="ml-2 w-4 h-4" /></Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>

      <CTASection />
    </main>
  );
};

export default MathTutoring;
