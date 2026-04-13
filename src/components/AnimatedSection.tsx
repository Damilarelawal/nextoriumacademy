import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ReactNode, forwardRef } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
}

const AnimatedSection = forwardRef<HTMLDivElement, AnimatedSectionProps>(
  ({ children, className = "", delay = 0, direction = "up" }, _ref) => {
    const [inViewRef, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

    const variants = {
      hidden: {
        opacity: 0,
        y: direction === "up" ? 30 : 0,
        x: direction === "left" ? -30 : direction === "right" ? 30 : 0,
      },
      visible: {
        opacity: 1,
        y: 0,
        x: 0,
        transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
      },
    };

    return (
      <motion.div
        ref={inViewRef}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        variants={variants}
        className={className}
      >
        {children}
      </motion.div>
    );
  }
);

AnimatedSection.displayName = "AnimatedSection";

export default AnimatedSection;
