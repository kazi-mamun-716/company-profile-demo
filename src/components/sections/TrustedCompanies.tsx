"use client";

import { motion } from "framer-motion";

const companies = [
  "TechCorp", "InnovateLab", "DataFlow", "CloudNine",
  "SmartSys", "FutureWave", "NexGen", "AlphaTech"
];

export default function TrustedCompanies() {
  return (
    <section className="relative py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-8">
            Trusted by innovative companies worldwide
          </p>
        </motion.div>

        <div className="relative">
          <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]">
            <motion.div
              initial={{ x: 0 }}
              animate={{ x: "-50%" }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="flex shrink-0 gap-16 items-center"
            >
              {[...companies, ...companies].map((company, i) => (
                <div
                  key={i}
                  className="flex items-center justify-center h-12 px-6"
                >
                  <span className="text-lg font-bold text-muted-foreground/40 hover:text-muted-foreground/60 transition-colors select-none whitespace-nowrap tracking-tight">
                    {company}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
