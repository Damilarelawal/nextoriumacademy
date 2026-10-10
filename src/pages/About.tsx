import { Helmet } from "react-helmet-async";
import AnimatedSection from "@/components/AnimatedSection";
import CTASection from "@/components/CTASection";
import { Heart, Lightbulb, Globe, Award, Users, Rocket, CheckCircle2 } from "lucide-react";
import mentorImg from "@/assets/mentorship.jpg";
import familyVideo from "@/assets/family-success.mp4";
import aboutHeroImg from "@/assets/about-hero.jpg";
import { motion } from "framer-motion";

const coreValues = [
  { icon: Award, title: "Excellence", desc: "We pursue the highest standards in every tutoring session, resource, and interaction." },
  { icon: Users, title: "Mentorship", desc: "Beyond teaching — we guide, inspire, and nurture every student's potential." },
  { icon: Lightbulb, title: "Innovation", desc: "Embracing new methods, technologies, and approaches to keep learning fresh and effective." },
  { icon: Globe, title: "Accessibility", desc: "Quality education should know no borders. We serve students globally, inclusively." },
  { icon: Heart, title: "Community Impact", desc: "Giving back through outreach, workshops, and partnerships that widen opportunity." },
];

const whyFamilies = [
  "Truly personalized learning plans for every student",
  "Expert tutors from top institutions worldwide",
  "Flexible scheduling across all time zones",
  "Regular progress updates and parent communication",
  "Culturally responsive, globally aware approach",
  "Future-ready skills beyond the school curriculum",
  "First 2 weeks free for new enrollments",
];

const About = () => (
  <main>
    <Helmet>
      <title>About Us — Nextorium Academy</title>
      <meta name="description" content="Learn about Nextorium Academy Consult's mission, vision, and why families choose us for global online tutoring and mentorship." />
      <link rel="canonical" href="https://nextorium-future-spark.lovable.app/about" />
      <meta property="og:title" content="About Nextorium — Guiding Minds, Shaping Futures" />
      <meta property="og:description" content="Our mission, vision, and story: a global online tutoring and mentorship organization empowering students across the USA, Canada, UK, and Europe." />
      <meta property="og:url" content="https://nextorium-future-spark.lovable.app/about" />
      <meta name="twitter:title" content="About Nextorium — Guiding Minds, Shaping Futures" />
      <meta name="twitter:description" content="Our mission, vision, and story: a global online tutoring and mentorship organization empowering students across the USA, Canada, UK, and Europe." />
    </Helmet>
    {/* Hero */}
    <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
      <div className="container-wide mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection direction="left">
            <div className="text-primary-foreground">
              <span className="text-accent text-sm font-semibold uppercase tracking-wider">About Us</span>
              <h1 className="text-4xl sm:text-5xl font-heading font-bold mt-2 mb-6 leading-[1.1]">
                Guiding Minds.<br />Shaping Futures.
              </h1>
              <p className="text-lg text-primary-foreground/80 leading-relaxed max-w-2xl">
                Nextorium Academy Consult is a global online tutoring organization empowering students across the USA, Canada, UK, and Europe with the knowledge, skills, and confidence to excel.
              </p>
            </div>
          </AnimatedSection>
          <AnimatedSection direction="right" delay={0.2}>
            <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity }} className="mx-auto max-w-md lg:max-w-lg">
                <img src={aboutHeroImg} alt="Young student learning with a laptop and alphabet flashcards at home" className="rounded-2xl shadow-2xl w-full h-[340px] sm:h-[480px] lg:h-[560px] object-cover" width={1024} height={1536} loading="eager" fetchPriority="high" decoding="async" />
            </motion.div>
          </AnimatedSection>
        </div>
      </div>
    </section>

    {/* Who We Are */}
    <section className="section-padding bg-background">
      <div className="container-wide mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection direction="left">
            <img src={mentorImg} alt="Two students studying together outdoors with a laptop and notebook" className="rounded-2xl shadow-lg w-full max-w-md mx-auto h-[320px] sm:h-[440px] lg:h-[520px] object-cover" loading="lazy" width={800} height={1200} />
          </AnimatedSection>
          <AnimatedSection direction="right" delay={0.1}>
            <span className="text-accent text-sm font-semibold uppercase tracking-wider">Who We Are</span>
            <h2 className="text-3xl font-heading font-bold mt-2 mb-4">A Forward-Looking Learning Community</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Nextorium provides personalized, high-quality learning support through one-on-one tutoring, small group classes, test preparation, and self-paced digital courses. We believe every student deserves access to world-class education, regardless of where they live.
            </p>
             <p className="text-muted-foreground leading-relaxed mb-4">
               Our name tells our story: <strong>"Next"</strong> represents what's ahead — the next level of learning, the next generation of thinkers, and the next step toward opportunity. <strong>"Orium"</strong> evokes a place of growth and nurturing. Together, Nextorium is the space where students discover what's next and grow into their full potential.
             </p>
             <p className="text-muted-foreground leading-relaxed">
               Founded by a passionate educator with a vision to reimagine tutoring and mentorship, Nextorium Academy Consult stands as a hub for growth — academic, personal, and social.
             </p>
          </AnimatedSection>
        </div>
      </div>
    </section>

    {/* Mission & Vision */}
    <section className="section-padding bg-muted/50">
      <div className="container-wide mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          <AnimatedSection>
            <div className="premium-card h-full">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <Rocket className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-heading font-bold text-2xl mb-3">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To empower students worldwide with the knowledge, skills, and confidence they need to excel academically and achieve their future goals — through personalized learning, dedicated mentorship, and innovative educational approaches.
              </p>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <div className="premium-card h-full">
              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-gold" />
              </div>
              <h3 className="font-heading font-bold text-2xl mb-3">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To become a leading global online tutoring brand recognized for excellence, accessibility, and innovation in education — serving as the go-to partner for families seeking transformative academic support and future-ready skill development.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>

    {/* Core Values */}
    <section className="section-padding bg-background">
      <div className="container-wide mx-auto">
        <AnimatedSection>
          <div className="text-center mb-8 sm:mb-14">
            <span className="text-accent text-sm font-semibold uppercase tracking-wider">Our Foundation</span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold mt-2 mb-4">Core Values</h2>
          </div>
        </AnimatedSection>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-5 sm:gap-5">
          {coreValues.map((v, i) => (
            <AnimatedSection
              key={v.title}
              delay={i * 0.08}
              className={i === coreValues.length - 1 ? "col-span-2 sm:col-span-1" : ""}
            >
              <div className="premium-card h-full hover:-translate-y-1 group p-3 sm:p-8 flex flex-col items-start sm:items-center sm:text-center">
                <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-accent/10 flex items-center justify-center shrink-0 sm:mx-auto sm:mb-4 group-hover:bg-accent transition-colors">
                  <v.icon className="w-4 h-4 sm:w-5 sm:h-5 text-accent group-hover:text-accent-foreground transition-colors" />
                </div>
                <div className="mt-2 sm:mt-0">
                  <h3 className="font-heading font-semibold text-sm sm:text-base mb-1 sm:mb-2">{v.title}</h3>
                  <p className="text-[11px] sm:text-xs text-muted-foreground leading-relaxed">{v.desc}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Why Families Choose Us */}
    <section className="section-padding bg-muted/50">
      <div className="container-wide mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection direction="left">
            <span className="text-accent text-sm font-semibold uppercase tracking-wider">Trust</span>
            <h2 className="text-3xl font-heading font-bold mt-2 mb-6">Why Families Choose Nextorium</h2>
            <div className="space-y-3">
              {whyFamilies.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground/80">{item}</span>
                </div>
              ))}
            </div>
          </AnimatedSection>
          <AnimatedSection direction="right" delay={0.1}>
            <video
              src={familyVideo}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label="A family enjoying learning together"
              className="rounded-2xl shadow-lg w-full max-w-md mx-auto h-[320px] sm:h-[440px] lg:h-[520px] object-cover"
            />
          </AnimatedSection>
        </div>
      </div>
    </section>

    <CTASection />
  </main>
);

export default About;
