"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { trustStats, clientLogos } from "@/lib/products";

export function TrustSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      id="trust"
      ref={sectionRef}
      className="bg-white py-24 md:py-32"
    >
      <div className="container-editorial">
        {/* Section Header */}
        <div className="mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="label mb-4"
          >
            Why RIFE
          </motion.p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              Trusted by
              <br />
              Industry Leaders.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg text-[#6B6B6B] max-w-md lg:ml-auto"
            >
              From Fortune 500 boardrooms to India&apos;s premier hospitals,
              our precision infrastructure powers excellence.
            </motion.p>
          </div>

          {/* Divider */}
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: "100%" } : {}}
            transition={{ duration: 1, delay: 0.4 }}
            className="h-[1px] bg-[#E8E8E8] mt-12"
          />
        </div>

        {/* Stats Grid - Large Editorial Numbers */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-24"
        >
          {trustStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              className="text-center md:text-left"
            >
              <div className="text-5xl md:text-7xl font-[family-name:var(--font-display)] text-[#1A1A1A] mb-2 tracking-tight">
                {stat.value}
              </div>
              <div className="text-sm text-[#6B6B6B] uppercase tracking-widest">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Client Logos Grid */}
        <div className="mb-24">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-sm text-[#6B6B6B] text-center uppercase tracking-widest mb-12"
          >
            Trusted by Fortune 500 & India&apos;s leading institutions
          </motion.p>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {clientLogos.map((logo, index) => (
              <motion.div
                key={logo.name}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.05 }}
                className="flex items-center justify-center py-6 px-4 border border-[#E8E8E8] rounded-lg bg-[#FAFAFA] hover:bg-white hover:border-[#1B4D3E]/20 transition-all duration-300 group"
              >
                <span className="text-sm font-medium text-[#6B6B6B] group-hover:text-[#1A1A1A] transition-colors">
                  {logo.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-wrap justify-center gap-4 mb-24"
        >
          {["ISO 9001:2015", "CE Certified", "BIS Approved", "Made in India"].map(
            (cert, index) => (
              <motion.span
                key={cert}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
                className="px-5 py-2.5 bg-[#FAFAFA] border border-[#E8E8E8] rounded-full text-sm text-[#1A1A1A] font-medium"
              >
                {cert}
              </motion.span>
            )
          )}
        </motion.div>

        {/* Our Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
            animate={
              isInView
                ? { opacity: 1, clipPath: "inset(0 0% 0 0)" }
                : {}
            }
            transition={{ duration: 1.2, delay: 1, ease: [0.65, 0, 0.35, 1] }}
            className="lg:col-span-7 relative aspect-[4/3] rounded-lg overflow-hidden"
          >
            <Image
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
              alt="RIFE India - Modern Workspace Solutions"
              fill
              className="object-cover"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/60 via-transparent to-transparent" />

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.5 }}
              className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm px-5 py-3 rounded-lg"
            >
              <p className="text-xs text-[#1B4D3E] font-medium mb-0.5">Established</p>
              <p className="text-lg font-[family-name:var(--font-display)] text-[#1A1A1A]">Since 2001</p>
            </motion.div>
          </motion.div>

          {/* Text Content */}
          <div className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="label mb-6"
            >
              Our Story
            </motion.p>

            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.3 }}
              className="text-3xl md:text-4xl font-[family-name:var(--font-display)] text-[#1A1A1A] mb-6"
            >
              Two Decades of
              <br />
              Precision Engineering
            </motion.h3>

            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: 48 } : {}}
              transition={{ duration: 0.6, delay: 1.4 }}
              className="h-[2px] bg-[#1B4D3E] mb-6"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.5 }}
              className="text-lg text-[#6B6B6B] leading-relaxed mb-6"
            >
              From a small workshop in Delhi to powering India&apos;s leading
              hospitals and enterprises. Two decades of precision engineering,
              one mission: make movement invisible.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.6 }}
              className="text-[#6B6B6B] leading-relaxed mb-8"
            >
              Today, RIFE India stands at the intersection of traditional
              craftsmanship and cutting-edge technology. Our products grace the
              corridors of premier hospitals, the boardrooms of Fortune 500
              companies, and the lobbies of luxury hotels across the nation.
            </motion.p>

            {/* Mini Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 1.7 }}
              className="grid grid-cols-3 gap-6 pt-6 border-t border-[#E8E8E8]"
            >
              <div>
                <p className="text-2xl font-[family-name:var(--font-display)] text-[#1B4D3E] mb-1">
                  647+
                </p>
                <p className="text-xs text-[#6B6B6B] uppercase tracking-wider">
                  Products
                </p>
              </div>
              <div>
                <p className="text-2xl font-[family-name:var(--font-display)] text-[#1B4D3E] mb-1">
                  9
                </p>
                <p className="text-xs text-[#6B6B6B] uppercase tracking-wider">
                  Categories
                </p>
              </div>
              <div>
                <p className="text-2xl font-[family-name:var(--font-display)] text-[#1B4D3E] mb-1">
                  2
                </p>
                <p className="text-xs text-[#6B6B6B] uppercase tracking-wider">
                  Countries
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
