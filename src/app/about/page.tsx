"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Badge } from "@/src/components/ui/badge";
import { Avatar } from "@/src/components/ui/avatar";
import { teamMembers, stats } from "@/src/data/misc";
import { staggerContainer, fadeInUp } from "@/src/lib/animations";
import CTA from "@/src/components/sections/CTA";

const values = [
  { title: "Innovation", description: "We push boundaries and embrace emerging technologies to deliver forward-thinking solutions." },
  { title: "Excellence", description: "We hold ourselves to the highest standards of quality, security, and performance." },
  { title: "Partnership", description: "We believe in true collaboration, working alongside our clients as trusted partners." },
  { title: "Integrity", description: "We operate with transparency, honesty, and a commitment to doing what's right." },
  { title: "Impact", description: "We measure success by the tangible value and positive change we create for our clients." },
  { title: "Growth", description: "We invest in continuous learning and development for both our team and our clients." },
];

export default function AboutPage() {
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
            <Badge variant="premium" className="mb-4">About Us</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              We Build Technology That{" "}
              <span className="bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
               Transforms Businesses
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Founded in 2010, Apex Digital has grown from a small startup to a leading technology consulting firm with 200+ experts serving clients across 50+ countries.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {stats.map((stat) => (
              <div key={stat.id} className="text-center">
                <div className="text-3xl font-bold text-foreground">{stat.value}{stat.suffix || ""}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Badge variant="secondary" className="mb-4">Our Story</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
                From Vision to{" "}
                <span className="text-primary">Global Impact</span>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Apex Digital was born in a small San Francisco office with a big dream: to help businesses harness the power of technology to achieve extraordinary things. What started as a two-person consultancy has grown into a global technology partner with 200+ experts.
                </p>
                <p>
                  Over the past 15 years, we&apos;ve had the privilege of working with startups, Fortune 500 companies, and government organizations across 50+ countries. Our team has delivered 500+ projects spanning digital transformation, software development, cloud solutions, and more.
                </p>
                <p>
                  Today, we continue to push boundaries, embracing emerging technologies like AI, blockchain, and IoT to help our clients stay ahead in an increasingly digital world.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80"
                  alt="Our team collaborating"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-background/80 backdrop-blur-xl rounded-2xl border border-border p-6 shadow-xl">
                <div className="text-4xl font-bold text-primary">15+</div>
                <div className="text-sm text-muted-foreground">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={ref}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={staggerContainer}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <motion.div variants={fadeInUp}>
              <Badge variant="premium" className="mb-4">Our Values</Badge>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
              What We{" "}
              <span className="bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                Stand For
              </span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground">
              Our core values guide every decision we make and every solution we deliver.
            </motion.p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 rounded-2xl border border-border/50 bg-card hover:border-primary/30 transition-all duration-300"
              >
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="premium" className="mb-4">Leadership Team</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
              Meet the{" "}
              <span className="bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                Experts
              </span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Our leadership team brings decades of combined experience in technology, business, and innovation.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-8 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex flex-col items-center text-center">
                  <Avatar src={member.image} alt={member.name} fallback={member.name.charAt(0)} size="xl" className="mb-4" />
                  <h3 className="text-lg font-semibold mb-1">{member.name}</h3>
                  <p className="text-sm text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
