"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Badge } from "@/src/components/ui/badge";
import { AccordionItem } from "@/src/components/ui/accordion";
import { faqs } from "@/src/data/misc";
import { staggerContainer, fadeInUp } from "@/src/lib/animations";

export default function FAQSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="grid lg:grid-cols-2 gap-16"
        >
          {/* Left */}
          <div className="space-y-6">
            <motion.div variants={fadeInUp}>
              <Badge variant="premium" className="mb-4">FAQ</Badge>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold tracking-tight">
              Frequently Asked{" "}
              <span className="bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                Questions
              </span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground">
            Have questions? We&apos;re here to help. Can&apos;t find what you&apos;re looking for? Feel free to reach out.
            </motion.p>
          </div>

          {/* Right */}
          <motion.div variants={fadeInUp} className="space-y-1">
            <div className="rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm p-6">
              {faqs.map((faq, index) => (
                <AccordionItem key={faq.id} value={faq.id} trigger={faq.question} defaultOpen={index === 0}>
                  <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                </AccordionItem>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
