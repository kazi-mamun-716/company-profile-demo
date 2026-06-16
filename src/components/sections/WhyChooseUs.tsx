"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { 
  Lightbulb, Shield, Users, Clock, TrendingUp, Award,
  ArrowRight
} from "lucide-react";
import { Badge } from "@/src/components/ui/badge";
import { staggerContainer, fadeInUp } from "@/src/lib/animations";

const reasons = [
  {
    icon: <Lightbulb className="h-6 w-6" />,
    title: "Innovation First",
    description: "We leverage cutting-edge technologies to build solutions that give you a competitive edge."
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: "Enterprise Security",
    description: "Security is embedded in everything we build, ensuring your data and systems are protected."
  },
  {
    icon: <Users className="h-6 w-6" />,
    title: "Expert Team",
    description: "Our team of 200+ experts brings deep expertise across multiple domains and technologies."
  },
  {
    icon: <Clock className="h-6 w-6" />,
    title: "On-Time Delivery",
    description: "We pride ourselves on delivering projects on schedule without compromising quality."
  },
  {
    icon: <TrendingUp className="h-6 w-6" />,
    title: "Proven Results",
    description: "98% of our clients report significant improvements in efficiency and ROI."
  },
  {
    icon: <Award className="h-6 w-6" />,
    title: "Award-Winning",
    description: "Recognized as a top technology partner by industry leaders and analysts worldwide."
  }
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left Column */}
          <div className="space-y-8">
            <motion.div variants={fadeInUp}>
              <Badge variant="premium" className="mb-4">Why Choose Us</Badge>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              What Sets Us{" "}
              <span className="bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                Apart
              </span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground">
              We combine technical excellence with business acumen to deliver solutions that make a real difference.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="space-y-6">
              {reasons.slice(0, 3).map((reason) => (
                <div key={reason.title} className="flex gap-4 group">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/10 to-purple-500/10 flex items-center justify-center shrink-0 group-hover:from-primary/20 group-hover:to-purple-500/20 transition-all duration-300">
                    <div className="text-primary">{reason.icon}</div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{reason.title}</h3>
                    <p className="text-sm text-muted-foreground">{reason.description}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column */}
          <motion.div variants={fadeInUp} className="space-y-6">
            {reasons.slice(3).map((reason) => (
              <div key={reason.title} className="flex gap-4 group p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-all duration-300">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/10 to-purple-500/10 flex items-center justify-center shrink-0 group-hover:from-primary/20 group-hover:to-purple-500/20 transition-all duration-300">
                  <div className="text-primary">{reason.icon}</div>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{reason.title}</h3>
                  <p className="text-sm text-muted-foreground">{reason.description}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
