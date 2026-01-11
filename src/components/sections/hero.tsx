"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  const [loaded, setLoaded] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  // Parallax effect for the image
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen w-full bg-[#FAFAFA] overflow-hidden"
    >
      {/* Main Content Grid */}
      <div className="container-editorial h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full pt-24 lg:pt-0">

          {/* Left: Text Content (40%) */}
          <div className="lg:col-span-5 z-10">
            {/* Label */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={loaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="label mb-6"
            >
              Since 2001
            </motion.p>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0 }}
              animate={loaded ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mb-6"
            >
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={loaded ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="block"
              >
                Orchestrating
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 40 }}
                animate={loaded ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="block"
              >
                Movement.
              </motion.span>
            </motion.h1>

            {/* Divider */}
            <motion.div
              initial={{ width: 0 }}
              animate={loaded ? { width: 48 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="h-[2px] bg-[#1B4D3E] mb-6"
            />

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={loaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-lg text-[#6B6B6B] mb-8 max-w-md"
            >
              RIFE crafts precision infrastructure for spaces that demand
              excellence—from operating theaters to boardrooms.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={loaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="#environments"
                className="btn-primary group"
              >
                Explore Solutions
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className="btn-outline"
              >
                Get in Touch
              </Link>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={loaded ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="flex gap-12 mt-12 pt-8 border-t border-[#E8E8E8]"
            >
              <div>
                <p className="text-3xl font-[family-name:var(--font-display)] text-[#1A1A1A]">647+</p>
                <p className="text-sm text-[#6B6B6B]">Products</p>
              </div>
              <div>
                <p className="text-3xl font-[family-name:var(--font-display)] text-[#1A1A1A]">24</p>
                <p className="text-sm text-[#6B6B6B]">Years</p>
              </div>
              <div>
                <p className="text-3xl font-[family-name:var(--font-display)] text-[#1A1A1A]">500+</p>
                <p className="text-sm text-[#6B6B6B]">Clients</p>
              </div>
            </motion.div>
          </div>

          {/* Right: Product Image (60%) */}
          <div className="lg:col-span-7 relative">
            <motion.div
              initial={{ opacity: 0, clipPath: "inset(100% 0 0 0)" }}
              animate={loaded ? { opacity: 1, clipPath: "inset(0% 0 0 0)" } : {}}
              transition={{ duration: 1.2, delay: 0.5, ease: [0.65, 0, 0.35, 1] }}
              className="relative aspect-[4/5] lg:aspect-[3/4] w-full lg:absolute lg:right-[-15%] lg:top-1/2 lg:-translate-y-1/2 lg:w-[130%]"
            >
              <motion.div
                style={{ y: imageY }}
                className="relative w-full h-full"
              >
                <Image
                  src="https://www.rifeindia.com/cdn/shop/products/Untitled-1_a67af283-0498-4dd9-b344-b59fae6b3703.jpg"
                  alt="RIFE Dual Motor Electric Standing Desk"
                  fill
                  priority
                  className="object-contain"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
              </motion.div>

              {/* Product Tag */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={loaded ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="absolute bottom-8 left-8 bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg border border-[#E8E8E8]"
              >
                <p className="text-xs text-[#1B4D3E] font-medium mb-1">Featured</p>
                <p className="font-medium text-[#1A1A1A]">Dual Motor Standing Desk</p>
                <p className="text-sm text-[#6B6B6B]">₹29,500</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-[#6B6B6B] tracking-wider uppercase">Scroll</span>
        <ArrowDown className="w-4 h-4 text-[#6B6B6B] animate-scroll-hint" />
      </motion.div>

      {/* Background Accent Shape */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#F5F5F3] -z-10 hidden lg:block" />
    </section>
  );
}
