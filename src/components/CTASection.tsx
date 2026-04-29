import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import AnimatedSection from "./AnimatedSection";
import { ArrowRight, Sparkles } from "lucide-react";

interface CTASectionProps {
  headline?: string;
  description?: string;
  primaryCta?: string;
  primaryHref?: string;
  secondaryCta?: string;
  secondaryHref?: string;
}

const CTASection = ({
  headline = "Ready to Start Your Child's Learning Journey?",
  description = "Enroll now and get your first 2 weeks free. Book a free consultation with our academic advisors today.",
  primaryCta = "Claim First 2 Weeks Free",
  primaryHref = "/contact",
  secondaryCta = "Speak With an Advisor",
  secondaryHref = "/contact",
}: CTASectionProps) => (
  <section className="section-padding">
    <div className="container-wide mx-auto">
      <AnimatedSection>
        <div className="cta-section text-center">
          <Sparkles className="w-8 h-8 text-gold mx-auto mb-4" />
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-4 text-balance">
            {headline}
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            {description}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="bg-gold text-gold-foreground hover:bg-gold/90 rounded-full px-8 text-base font-semibold">
              <Link to={primaryHref}>
                {primaryCta} <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button asChild size="lg" className="rounded-full px-8 text-base bg-transparent border-2 border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10 hover:border-primary-foreground/80">
              <Link to={secondaryHref}>{secondaryCta}</Link>
            </Button>
          </div>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default CTASection;
