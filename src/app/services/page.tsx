"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { 
  Zap, Code2, Cloud, Shield, BarChart3, Palette, BrainCircuit, Settings2,
  ArrowRight, CheckCircle2
} from "lucide-react";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { services } from "@/src/data/services";
import { staggerContainer, fadeInUp } from "@/src/lib/animations";
import CTA from "@/src/components/sections/CTA";

const iconMap: Record<string, React.ReactNode> = {
  Zap: <Zap className="h-8 w-8" />,
  Code2: <Code2 className="h-8 w-8" />,
  Cloud: <Cloud className="h-8 w-8" />,
  Shield: <Shield className="h-8 w-8" />,
  BarChart3: <BarChart3 className="h-8 w-8" />,
  Palette: <Palette className="h-8 w-8" />,
  BrainCircuit: <BrainCircuit className="h-8 w-8" />,
  Settings2: <Settings2 className="h-8 w-8" />,
};

export default function ServicesPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-background" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <Badge variant="premium" className="mb-4">Our Services</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Comprehensive{" "}
              <span className="bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                Technology Services
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              From strategy to execution, we deliver end-to-end services that help businesses thrive in the digital age.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={ref}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={staggerContainer}
            className="grid lg:grid-cols-2 gap-8"
          >
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                variants={fadeInUp}
                custom={index}
              >
                <Link href={`/services/${service.slug}`} className="group block h-full">
                  <div className="relative h-full p-8 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 hover:shadow-xl transition-all duration-300 overflow-hidden">
                    <div className="flex gap-6">
                      <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary/10 to-purple-500/10 flex items-center justify-center shrink-0 group-hover:from-primary/20 group-hover:to-purple-500/20 transition-all duration-300">
                        <div className="text-primary">{iconMap[service.icon]}</div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">{service.title}</h3>
                        <p className="text-muted-foreground mb-4">{service.description}</p>
                        <div className="grid sm:grid-cols-2 gap-2 mb-4">
                          {service.features.slice(0, 4).map((feature) => (
                            <div key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                              {feature}
                            </div>
                          ))}
                        </div>
                        <div className="flex items-center text-primary font-medium gap-1 group-hover:gap-2 transition-all">
                          Learn More <ArrowRight className="h-4 w-4" />
                        </div>
                      </div>
                    </div>
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <CTA />
    </>
  );
}
