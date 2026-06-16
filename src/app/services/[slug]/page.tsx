"use client";

import { useRef } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, useInView } from "framer-motion";
import { 
  Zap, Code2, Cloud, Shield, BarChart3, Palette, BrainCircuit, Settings2,
  ArrowLeft, CheckCircle2, Sparkles
} from "lucide-react";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Card, CardContent } from "@/src/components/ui/card";
import { services } from "@/src/data/services";
import { staggerContainer, fadeInUp } from "@/src/lib/animations";
import CTA from "@/src/components/sections/CTA";

const iconMap: Record<string, React.ReactNode> = {
  Zap: <Zap className="h-12 w-12" />,
  Code2: <Code2 className="h-12 w-12" />,
  Cloud: <Cloud className="h-12 w-12" />,
  Shield: <Shield className="h-12 w-12" />,
  BarChart3: <BarChart3 className="h-12 w-12" />,
  Palette: <Palette className="h-12 w-12" />,
  BrainCircuit: <BrainCircuit className="h-12 w-12" />,
  Settings2: <Settings2 className="h-12 w-12" />,
};

export default function ServiceDetailPage() {
  const params = useParams();
  const service = services.find((s) => s.slug === params.slug);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Service Not Found</h1>
          <Link href="/services">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Services
            </Button>
          </Link>
        </div>
      </div>
    );
  }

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
          >
            <Link href="/services" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors">
              <ArrowLeft className="h-4 w-4" /> Back to Services
            </Link>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge variant="premium" className="mb-4">{service.tagline}</Badge>
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
                  {service.title}
                </h1>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  {service.longDescription}
                </p>
                <Link href="/contact">
                  <Button size="lg" className="shadow-lg shadow-primary/25">
                    Get Started <Sparkles className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
              <div className="relative aspect-video rounded-2xl overflow-hidden">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features & Benefits */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={ref}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={staggerContainer}
            className="grid lg:grid-cols-2 gap-12"
          >
            <motion.div variants={fadeInUp}>
              <Badge variant="secondary" className="mb-4">Features</Badge>
              <h2 className="text-2xl font-bold mb-6">What We Deliver</h2>
              <div className="space-y-4">
                {service.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border/50">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Badge variant="premium" className="mb-4">Benefits</Badge>
              <h2 className="text-2xl font-bold mb-6">Value You Get</h2>
              <div className="space-y-4">
                {service.benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border/50">
                    <Sparkles className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <CTA />
    </>
  );
}
