"use client";

import { motion } from "framer-motion";
import { ScrambleText } from "./ScrambleText";
import { EASE_CINE } from "@/animations/variants";
import { cn } from "@/utils";

type Props = {
  index: string;
  kicker: string;
  title: string;
  accent?: string;
  description?: string;
  align?: "left" | "center";
  id?: string;
};

/** Section header: index + scrambled kicker, word-reveal title, animated rule. */
export function SectionHeading({ index, kicker, title, accent, description, align = "left", id }: Props) {
  const words = title.split(" ");
  return (
    <header className={cn("mb-12 md:mb-16", align === "center" && "text-center")}>
      <div className={cn("mb-5 flex items-center gap-4", align === "center" && "justify-center")}>
        <span className="font-mono text-xs text-faint">{index}</span>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: EASE_CINE }}
          className="h-px w-14 origin-left bg-gradient-to-r from-cyan to-transparent"
        />
        <ScrambleText text={kicker} className="label-mono" />
      </div>
      <motion.h2
        id={id}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="font-head text-[clamp(2.1rem,5.6vw,4.4rem)] font-bold uppercase leading-[0.95] tracking-tight"
      >
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
            <motion.span
              className="inline-block"
              variants={{ hidden: { y: "105%" }, show: { y: "0%" } }}
              transition={{ duration: 0.9, delay: i * 0.06, ease: EASE_CINE }}
            >
              {w}
              {i < words.length - 1 ? " " : ""}
            </motion.span>
          </span>
        ))}
        {accent && (
          <span className="block overflow-hidden pb-1">
            <motion.span
              className="text-gradient inline-block"
              variants={{ hidden: { y: "105%" }, show: { y: "0%" } }}
              transition={{ duration: 0.9, delay: words.length * 0.06, ease: EASE_CINE }}
            >
              {accent}
            </motion.span>
          </span>
        )}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.25, ease: EASE_CINE }}
          className={cn("mt-6 max-w-2xl text-base text-muted md:text-lg", align === "center" && "mx-auto")}
        >
          {description}
        </motion.p>
      )}
    </header>
  );
}
