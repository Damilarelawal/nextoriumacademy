import { useState } from "react";
import { Helmet } from "react-helmet-async";
import AnimatedSection from "@/components/AnimatedSection";
import CTASection from "@/components/CTASection";
import { BookOpen, Target, Users, Code, Globe, Calendar, ArrowRight, CheckCircle2, Globe2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import codingImg from "@/assets/student-coding.jpg";
import servicesHeroImg from "@/assets/services-hero.jpg";
import { motion } from "framer-motion";

const navItems = [
  { id: "tutoring", label: "Academic Tutoring", icon: BookOpen },
  { id: "test-prep", label: "Test Preparation", icon: Target },
  { id: "mentorship", label: "Mentorship", icon: Users },
  { id: "future-skills", label: "Future Skills", icon: Code },
  { id: "outreach", label: "Outreach", icon: Globe },
  { id: "workshops", label: "Workshops & Bootcamps", icon: Calendar },
];

const usaExams = ["PSAT", "SAT", "ACT", "ASVAB", "HSPT", "AP Exams", "GED"];
const ukExams = ["GCSE & IGCSE", "A-Levels", "11+ and 13+", "UKiset", "IELTS"];
const canadaExams = ["SSAT", "CAEL", "CELPIP", "GED Canada", "SAT/ACT"];
const intlExams = ["WAEC", "NECO", "JAMB", "GMAT", "TOEFL", "IB"];

type Region = "usa" | "uk" | "canada" | "international";

const Services = () => {
  const [activeRegion, setActiveRegion] = useState<Region>("usa");

  const regionExams: Record<Region, { label: string; flag: string; exams: string[] }> = {
    usa: { label: "USA", flag: "US", exams: usaExams },
    uk: { label: "UK", flag: "GB", exams: ukExams },
    canada: { label: "Canada", flag: "CA", exams: canadaExams },
    international: { label: "International", flag: "INTL", exams: intlExams },
  };

  return (
    <main>
      <Helmet>
        <title>Services — Nextorium Academy</title>
        <meta name="description" content="Comprehensive academic tutoring, test prep, mentorship, future skills, and outreach programs for students worldwide." />
        <link rel="canonical" href="https://nextorium-future-spark.lovable.app/services" />
        <meta property="og:title" content="Nextorium Services — Tutoring, Test Prep &amp; Mentorship" />
        <meta property="og:description" content="Academic tutoring, region-specific test prep (SAT, GCSE, IELTS, JAMB &amp; more), mentorship, future skills, and outreach programs for every learner." />
        <meta property="og:url" content="https://nextorium-future-spark.lovable.app/services" />
        <meta name="twitter:title" content="Nextorium Services — Tutoring, Test Prep &amp; Mentorship" />
        <meta name="twitter:description" content="Academic tutoring, region-specific test prep, mentorship, future skills, and outreach programs for every learner." />
      </Helmet>
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <div className="container-wide mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="left">
              <div className="text-primary-foreground">
                <span className="text-accent text-sm font-semibold uppercase tracking-wider">Our Services</span>
                <h1 className="text-4xl sm:text-5xl font-heading font-bold mt-2 mb-6 leading-[1.1]">
                  Comprehensive Programs for Every Learner
                </h1>
                <p className="text-lg text-primary-foreground/80 leading-relaxed max-w-2xl">
                  From core academics to cutting-edge skills, we provide personalized support at every stage of your child's educational journey.
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection direction="right" delay={0.2}>
              <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity }}>
                <img src={servicesHeroImg} alt="Students learning together" className="rounded-2xl shadow-2xl w-full" width={1024} height={768} loading="eager" fetchPriority="high" decoding="async" />
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Sticky Nav */}
      <div className="sticky top-16 z-30 bg-card border-b border-border shadow-sm">
        <div className="container-wide mx-auto px-4 overflow-x-auto">
          <div className="flex gap-1 py-2 min-w-max">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-accent hover:bg-accent/5 rounded-lg transition-colors whitespace-nowrap"
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Academic Tutoring */}
      <section id="tutoring" className="section-padding bg-background">
        <div className="container-wide mx-auto">
          <AnimatedSection>
            <div className="max-w-3xl mb-12">
              <span className="text-accent text-sm font-semibold uppercase tracking-wider">Academic Tutoring</span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold mt-2 mb-4">Personalized Academic Support at Every Level</h2>
              <p className="text-muted-foreground leading-relaxed">Expert tutoring across all core subjects, tailored to your child's curriculum, learning style, and goals.</p>
            </div>
          </AnimatedSection>
          <div className="mobile-rail sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
            {[
              { title: "Primary School", sub: "Grades 1–5 / KS1–KS2", items: ["Mathematics & Numeracy", "English Language & Literature", "Basic & Applied Sciences", "Homework Help"] },
              { title: "Middle School", sub: "Grades 6–8 / KS3 / Lower Secondary", items: ["All Core Subjects", "Economics & Social Studies", "Study Skills", "Transition Readiness"] },
              { title: "High School", sub: "Grades 9–12 / GCSE / A-Level / Upper Secondary", items: ["Further Math & Physics", "Chemistry & Biology", "Literature & Humanities", "College/Career Prep"] },
            ].map((level, i) => (
              <AnimatedSection key={level.title} delay={i * 0.1}>
                <div className="premium-card h-full">
                  <h3 className="font-heading font-semibold text-xl mb-1">{level.title}</h3>
                  <p className="text-sm text-accent font-medium mb-4">{level.sub}</p>
                  <ul className="space-y-2">
                    {level.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection delay={0.15}>
            <div className="mt-8 text-center">
              <Link to="/services/math-tutoring" className="text-accent font-medium hover:underline">
                Explore our dedicated Math Tutoring program →
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Mid CTA */}
      <section className="py-10 bg-muted/50">
        <div className="container-wide mx-auto text-center">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-8">
            <Link to="/contact">Book a Free Consultation <ArrowRight className="ml-2 w-4 h-4" /></Link>
          </Button>
        </div>
      </section>

      {/* Test Preparation */}
      <section id="test-prep" className="section-padding bg-background">
        <div className="container-wide mx-auto">
          <AnimatedSection>
            <div className="max-w-3xl mb-8">
              <span className="text-accent text-sm font-semibold uppercase tracking-wider">Test Preparation</span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold mt-2 mb-4">Expert Exam Prep, Region by Region</h2>
              <p className="text-muted-foreground leading-relaxed">Targeted preparation with practice tests, study plans, and expert tutors for 20+ standardized exams.</p>
            </div>
          </AnimatedSection>
          <div className="flex gap-3 mb-8 flex-wrap">
            {(Object.keys(regionExams) as Region[]).map((r) => {
              const region = regionExams[r];
              const isActive = activeRegion === r;
              return (
                <button
                  key={r}
                  onClick={() => setActiveRegion(r)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all border ${
                    isActive
                      ? "bg-accent text-accent-foreground border-accent shadow-md"
                      : "bg-card text-foreground border-border hover:border-accent/50 hover:bg-accent/5"
                  }`}
                >
                  {region.flag.length === 2 ? (
                    <img
                      src={`https://flagcdn.com/w40/${region.flag.toLowerCase()}.png`}
                      alt={region.label}
                      className="w-5 h-4 object-cover rounded-sm"
                    />
                  ) : (
                    <Globe2 className="w-4 h-4" aria-hidden="true" />
                  )}
                  {region.label}
                </button>
              );
            })}
          </div>
          <AnimatedSection>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {regionExams[activeRegion].exams.map((exam) => (
                <div key={exam} className="premium-card text-center py-4">
                  <Target className="w-5 h-5 text-accent mx-auto mb-2" />
                  <p className="font-heading font-semibold text-sm">{exam}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Mentorship */}
      <section id="mentorship" className="section-padding bg-muted/50">
        <div className="container-wide mx-auto">
          <AnimatedSection>
            <div className="max-w-3xl mb-12">
              <span className="text-accent text-sm font-semibold uppercase tracking-wider">Mentorship & Academic Guidance</span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold mt-2 mb-4">More Than Tutoring — Holistic Student Support</h2>
            </div>
          </AnimatedSection>
          <div className="mobile-rail sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
            {[
              { title: "Goal Setting", desc: "Helping students define clear academic and personal goals with actionable milestones." },
              { title: "Study Habits & Motivation", desc: "Building effective routines, time management skills, and intrinsic motivation." },
              { title: "Confidence Building", desc: "Creating a safe space where students build self-belief alongside academic skills." },
              { title: "Career Exposure", desc: "Age-appropriate career exploration connecting interests with future paths." },
              { title: "Parent Communication", desc: "Regular progress reports and open dialogue with families about their child's growth." },
              { title: "Transition Support", desc: "Guidance through key transitions — primary to secondary, and into higher education." },
            ].map((item, i) => (
              <AnimatedSection key={item.title} delay={i * 0.08}>
                <div className="premium-card h-full hover:-translate-y-1">
                  <h3 className="font-heading font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Future Skills */}
      <section id="future-skills" className="section-padding bg-background">
        <div className="container-wide mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="left">
              <span className="text-accent text-sm font-semibold uppercase tracking-wider">Future Skills & Innovation</span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold mt-2 mb-4">Preparing Students for Tomorrow's World</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Beyond traditional academics, we equip students with the skills that matter in a rapidly changing world — from coding to critical thinking.
              </p>
              <div className="space-y-3">
                {["Coding for Kids & Teens (Scratch, Python, JavaScript)", "Website Development Fundamentals", "Web3 & DeFi Education — Future Technology Literacy", "Critical Thinking & Communication Skills", "Problem-Solving & Creative Innovation"].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <Code className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
            <AnimatedSection direction="right" delay={0.1}>
              <img src={codingImg} alt="Student learning to code" className="rounded-2xl shadow-lg w-full" loading="lazy" width={800} height={600} />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Outreach */}
      <section id="outreach" className="section-padding bg-muted/50">
        <div className="container-wide mx-auto">
          <AnimatedSection>
            <div className="max-w-3xl mb-8">
              <span className="text-accent text-sm font-semibold uppercase tracking-wider">Educational Outreach</span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold mt-2 mb-4">Widening Access, Building Community</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Education should reach everyone, not just those who can afford it. Through our outreach initiatives, Nextorium partners with schools, community centers, and NGOs to expand access to learning.
              </p>
            </div>
          </AnimatedSection>
          <div className="mobile-rail sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
            {[
              "Free and subsidized tutoring for rural and low-income students",
              "Teacher training and digital education workshops",
              "Learning resource drives and mobile classrooms",
              "Mentorship connecting university students with secondary learners",
            ].map((item, i) => (
              <AnimatedSection key={item} delay={i * 0.08}>
                <div className="premium-card h-full">
                  <CheckCircle2 className="w-5 h-5 text-accent mb-3" />
                  <p className="text-sm text-muted-foreground leading-relaxed">{item}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Workshops */}
      <section id="workshops" className="section-padding bg-background">
        <div className="container-wide mx-auto">
          <AnimatedSection>
            <div className="max-w-3xl mb-8">
              <span className="text-accent text-sm font-semibold uppercase tracking-wider">Workshops & Holiday Programs</span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold mt-2 mb-4">Intensive Learning Experiences</h2>
              <p className="text-muted-foreground leading-relaxed">
                From bootcamps to holiday intensives, our specialized programs focus on deep skill-building, future planning, personal development, and thematic exploration.
              </p>
            </div>
          </AnimatedSection>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { title: "Bootcamps", desc: "Intensive multi-day programs focused on specific subjects or skills." },
              { title: "Holiday Sessions", desc: "Productive breaks with future planning, personal development, and skill-building." },
              { title: "Thematic Workshops", desc: "Focused sessions on topics like STEM, creative writing, financial literacy, and more." },
            ].map((item, i) => (
              <AnimatedSection key={item.title} delay={i * 0.1}>
                <div className="premium-card h-full text-center hover:-translate-y-1">
                  <Calendar className="w-8 h-8 text-accent mx-auto mb-3" />
                  <h3 className="font-heading font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  );
};

export default Services;
