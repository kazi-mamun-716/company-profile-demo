"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { 
  Building2, HeartPulse, Factory, Truck, ShoppingBag, Zap,
  ArrowRight
} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { industries } from "@/src/data/misc";
import { staggerContainer, fadeInUp } from "@/src/lib/animations";

const iconMap: Record<string, React.ReactNode> = {
  Building2: <Building2 className="h-8 w-8" />,
  HeartPulse: <HeartPulse className="h-8 w-8" />,
  Factory: <Factory className="h-8 w-8" />,
  Truck: <Truck className="h-8 w-8" />,
  ShoppingBag: <ShoppingBag className="h-8 w-8" />,
  Zap: <Zap className="h-8 w-8" />,
};

export default function Industries() {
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
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.div variants={fadeInUp}>
            <Badge variant="premium" className="mb-4">Industries</Badge>
          </motion.div>
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
            Industries We{" "}
            <span className="bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
              Serve
            </span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-lg text-muted-foreground">
            Deep industry expertise across multiple sectors, delivering tailored solutions that address specific challenges.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {industries.map((industry, index) => (
            <motion.div
              key={industry.id}
              variants={fadeInUp}
              custom={index}
              className="group relative p-8 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-300"
            >
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary/10 to-purple-500/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:from-primary/20 group-hover:to-purple-500/20 transition-all duration-300">
                <div className="text-primary">{iconMap[industry.icon]}</div>
              </div>
              <h3 className="text-xl font-semibold mb-3">{industry.title}</h3>
              <p className="text-muted-foreground mb-4">{industry.description}</p>
              <div className="flex flex-wrap gap-2">
                {industry.services.map((service) => (
                  <span
                    key={service}
                    className="px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-xs text-primary font-medium"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
