"use client";

import { useRef } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, useInView } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Quote } from "lucide-react";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { projects } from "@/src/data/projects";
import { staggerContainer, fadeInUp } from "@/src/lib/animations";
import CTA from "@/src/components/sections/CTA";

export default function ProjectDetailPage() {
  const params = useParams();
  const project = projects.find((p) => p.slug === params.slug);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Link href="/projects">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Projects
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
            <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors">
              <ArrowLeft className="h-4 w-4" /> Back to Projects
            </Link>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex gap-3 mb-4">
                  <Badge variant="premium">{project.industry}</Badge>
                  <Badge variant="secondary">{project.category}</Badge>
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">{project.title}</h1>
                <p className="text-xl text-muted-foreground mb-2">Client: <span className="text-foreground font-medium">{project.client}</span></p>
              </div>
              <div className="relative aspect-video rounded-2xl overflow-hidden">
                <img src={project.gallery[0]} alt={project.title} className="w-full h-full object-cover" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Challenge & Solution */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={ref}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={staggerContainer}
            className="grid lg:grid-cols-2 gap-12"
          >
            <motion.div variants={fadeInUp} className="p-8 rounded-2xl border border-border/50 bg-card">
              <Badge variant="destructive" className="mb-4">The Challenge</Badge>
              <p className="text-muted-foreground leading-relaxed">{project.challenge}</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="p-8 rounded-2xl border border-border/50 bg-card">
              <Badge variant="success" className="mb-4">Our Solution</Badge>
              <p className="text-muted-foreground leading-relaxed">{project.solution}</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Results */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="premium" className="mb-4">Results</Badge>
            <h2 className="text-3xl font-bold">Key Outcomes</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {project.results.map((result, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm text-center"
              >
                <CheckCircle2 className="h-8 w-8 text-primary mx-auto mb-3" />
                <p className="font-semibold">{result}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="premium" className="mb-4">Technology Stack</Badge>
            <h2 className="text-3xl font-bold">Technologies Used</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {project.technologies.map((tech) => (
              <div key={tech} className="px-6 py-3 rounded-xl bg-card border border-border/50 text-sm font-medium hover:border-primary/30 transition-colors">
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      {project.gallery.length > 1 && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <Badge variant="premium" className="mb-4">Gallery</Badge>
              <h2 className="text-3xl font-bold">Project Gallery</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {project.gallery.map((img, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="aspect-video rounded-2xl overflow-hidden"
                >
                  <img src={img} alt={`${project.title} - Image ${index + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonial */}
      {project.testimonial && (
        <section className="py-20 bg-muted/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Quote className="h-12 w-12 text-primary/20 mx-auto mb-6" />
            <blockquote className="text-xl sm:text-2xl font-medium text-foreground mb-6 leading-relaxed">
              &ldquo;{project.testimonial.quote}&rdquo;
            </blockquote>
            <div>
              <p className="font-semibold">{project.testimonial.author}</p>
              <p className="text-sm text-muted-foreground">{project.testimonial.role}</p>
            </div>
          </div>
        </section>
      )}

      <CTA />
    </>
  );
}
