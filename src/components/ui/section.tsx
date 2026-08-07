import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export const riseVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

const staggerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const noop = { hidden: {}, show: {} };

export function Section({
  className,
  innerClassName,
  children,
  id,
  animate = true,
}: {
  className?: string;
  innerClassName?: string;
  children: ReactNode;
  id?: string;
  animate?: boolean;
}) {
  const reduce = useReducedMotion();
  const enabled = animate && !reduce;

  return (
    <section id={id} className={cn("px-6 py-[clamp(5rem,10vw,8rem)] md:px-8", className)}>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        variants={enabled ? staggerVariants : noop}
        className={cn("mx-auto w-full max-w-[1200px]", innerClassName)}
      >
        {children}
      </motion.div>
    </section>
  );
}

export function Rise({ className, children }: { className?: string; children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div variants={reduce ? noop : riseVariants} className={cn(className)}>
      {children}
    </motion.div>
  );
}
