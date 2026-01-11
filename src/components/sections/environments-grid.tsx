"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface Environment {
  id: string;
  name: string;
  tagline: string;
  productCount: number;
  image: string;
  href: string;
}

const environments: Environment[] = [
  {
    id: "healthcare",
    name: "Healthcare",
    tagline: "Sterile precision, human flexibility",
    productCount: 62,
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
    href: "#healthcare",
  },
  {
    id: "corporate",
    name: "Corporate",
    tagline: "Where productivity meets posture",
    productCount: 147,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    href: "#corporate",
  },
  {
    id: "education",
    name: "Education",
    tagline: "Secure charging, seamless learning",
    productCount: 38,
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80",
    href: "#education",
  },
  {
    id: "hospitality",
    name: "Hospitality",
    tagline: "Intelligence at your service",
    productCount: 24,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    href: "#hospitality",
  },
];

function EnvironmentCard({
  env,
  size = "normal",
  index,
}: {
  env: Environment;
  size?: "large" | "normal" | "wide";
  index: number;
}) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });

  const sizeClasses = {
    large: "row-span-2 aspect-[3/4] md:aspect-auto",
    normal: "aspect-[4/3]",
    wide: "col-span-2 aspect-[21/9]",
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.33, 1, 0.68, 1] }}
      className={`relative group ${sizeClasses[size]}`}
    >
      <Link href={env.href} className="block w-full h-full">
        {/* Image Container with Clip Reveal */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={isInView ? { clipPath: "inset(0% 0 0 0)" } : {}}
            transition={{ duration: 1, delay: index * 0.1 + 0.2, ease: [0.65, 0, 0.35, 1] }}
            className="w-full h-full"
          >
            <Image
              src={env.image}
              alt={env.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/90 via-[#1A1A1A]/40 to-transparent" />
          </motion.div>
        </div>

        {/* Content */}
        <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
          {/* Product Count Badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.1 + 0.5 }}
            className="mb-4"
          >
            <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-xs text-white/80 font-medium">
              {env.productCount} Products
            </span>
          </motion.div>

          {/* Title */}
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.1 + 0.4 }}
            className={`font-[family-name:var(--font-display)] text-white mb-2 ${
              size === "large" ? "text-4xl md:text-5xl" : "text-2xl md:text-3xl"
            }`}
          >
            {env.name}
          </motion.h3>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.1 + 0.5 }}
            className="text-white/70 text-sm md:text-base mb-4 max-w-sm"
          >
            {env.tagline}
          </motion.p>

          {/* Explore Link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: index * 0.1 + 0.6 }}
            className="flex items-center gap-2 text-[#1B4D3E] group/link"
          >
            <span className="relative font-medium text-sm bg-white px-4 py-2 rounded-md group-hover:bg-[#1B4D3E] group-hover:text-white transition-colors duration-300">
              Explore
              <ArrowRight className="inline-block w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </span>
          </motion.div>
        </div>

        {/* Corner Accent Line */}
        <div className="absolute top-0 left-0 w-16 h-16">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: index * 0.1 + 0.7 }}
            className="absolute top-6 left-6 w-8 h-[2px] bg-[#1B4D3E] origin-left"
          />
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.6, delay: index * 0.1 + 0.8 }}
            className="absolute top-6 left-6 w-[2px] h-8 bg-[#1B4D3E] origin-top"
          />
        </div>
      </Link>
    </motion.div>
  );
}

export function EnvironmentsGrid() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      id="environments"
      ref={sectionRef}
      className="bg-[#FAFAFA] py-24 md:py-32"
    >
      <div className="container-editorial">
        {/* Section Header */}
        <div className="mb-16 md:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="label mb-4"
          >
            Solutions
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              Environments
              <br />
              we transform.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg text-[#6B6B6B] max-w-md md:ml-auto"
            >
              From hospital corridors to corporate boardrooms, our precision
              infrastructure adapts to your world.
            </motion.p>
          </div>

          {/* Divider Line */}
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: "100%" } : {}}
            transition={{ duration: 1, delay: 0.4 }}
            className="h-[1px] bg-[#E8E8E8] mt-12"
          />
        </div>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {/* Healthcare - Large card spanning 2 rows */}
          <div className="lg:row-span-2">
            <EnvironmentCard env={environments[0]} size="large" index={0} />
          </div>

          {/* Corporate - Normal card */}
          <div className="lg:col-span-2">
            <EnvironmentCard env={environments[1]} size="wide" index={1} />
          </div>

          {/* Education - Normal card */}
          <div>
            <EnvironmentCard env={environments[2]} size="normal" index={2} />
          </div>

          {/* Hospitality - Normal card */}
          <div>
            <EnvironmentCard env={environments[3]} size="normal" index={3} />
          </div>
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 pt-12 border-t border-[#E8E8E8]"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <p className="text-4xl font-[family-name:var(--font-display)] text-[#1A1A1A]">271+</p>
              <p className="text-sm text-[#6B6B6B] mt-1">Total Products</p>
            </div>
            <div>
              <p className="text-4xl font-[family-name:var(--font-display)] text-[#1A1A1A]">4</p>
              <p className="text-sm text-[#6B6B6B] mt-1">Industries Served</p>
            </div>
            <div>
              <p className="text-4xl font-[family-name:var(--font-display)] text-[#1A1A1A]">24</p>
              <p className="text-sm text-[#6B6B6B] mt-1">Years Experience</p>
            </div>
            <div>
              <p className="text-4xl font-[family-name:var(--font-display)] text-[#1A1A1A]">500+</p>
              <p className="text-sm text-[#6B6B6B] mt-1">Happy Clients</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
