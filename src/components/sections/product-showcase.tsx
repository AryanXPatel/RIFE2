"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

interface Product {
  id: string;
  name: string;
  price: string;
  tagline: string;
  description: string;
  specs: string[];
  image: string;
}

interface ProductShowcaseProps {
  id: string;
  environment: string;
  headline: string;
  description: string;
  heroImage: string;
  products: Product[];
  reversed?: boolean;
}

function ProductCard({
  product,
  index,
  reversed,
}: {
  product: Product;
  index: number;
  reversed: boolean;
}) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });
  const isEven = index % 2 === 0;
  const shouldReverse = reversed ? !isEven : isEven;

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.33, 1, 0.68, 1] }}
      className="group"
    >
      <div
        className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center`}
      >
        {/* Product Image */}
        <div
          className={`lg:col-span-6 ${
            shouldReverse ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <Link href={`/products/${product.id}`} className="block">
            <div className="relative aspect-square bg-[#F5F5F3] rounded-lg overflow-hidden">
              {/* Image with clip reveal */}
              <motion.div
                initial={{ clipPath: "inset(0 0 100% 0)" }}
                animate={isInView ? { clipPath: "inset(0 0 0% 0)" } : {}}
                transition={{
                  duration: 1,
                  delay: index * 0.15 + 0.2,
                  ease: [0.65, 0, 0.35, 1],
                }}
                className="absolute inset-0"
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-contain p-8 transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>

              {/* Price Tag */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 + 0.6 }}
                className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-md px-4 py-2 shadow-sm border border-[#E8E8E8]"
              >
                <p className="text-xs text-[#6B6B6B] mb-0.5">Starting at</p>
                <p className="font-medium text-[#1A1A1A]">{product.price}</p>
              </motion.div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[#1B4D3E]/0 group-hover:bg-[#1B4D3E]/5 transition-colors duration-500" />
            </div>
          </Link>
        </div>

        {/* Product Info */}
        <div
          className={`lg:col-span-6 ${
            shouldReverse ? "lg:order-1 lg:pr-8" : "lg:order-2 lg:pl-8"
          }`}
        >
          {/* Product Label */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.15 + 0.3 }}
            className="label mb-4"
          >
            {product.tagline}
          </motion.p>

          {/* Product Name */}
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.15 + 0.4 }}
            className="text-2xl md:text-3xl font-[family-name:var(--font-display)] text-[#1A1A1A] mb-4"
          >
            {product.name}
          </motion.h3>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.15 + 0.5 }}
            className="text-[#6B6B6B] mb-8 leading-relaxed"
          >
            {product.description}
          </motion.p>

          {/* Specs Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.15 + 0.6 }}
            className="grid grid-cols-2 gap-4 mb-8"
          >
            {product.specs.map((spec, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#1B4D3E]" />
                <span className="text-sm text-[#6B6B6B]">{spec}</span>
              </div>
            ))}
          </motion.div>

          {/* CTA Link */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: index * 0.15 + 0.7 }}
          >
            <Link
              href={`/products/${product.id}`}
              className="link-underline text-[#1B4D3E] font-medium text-sm inline-flex items-center gap-2"
            >
              View Details
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}

export function ProductShowcase({
  id,
  environment,
  headline,
  description,
  heroImage,
  products,
  reversed = false,
}: ProductShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const heroImageY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`py-24 md:py-32 ${
        reversed ? "bg-white" : "bg-[#FAFAFA]"
      }`}
    >
      <div className="container-editorial">
        {/* Section Header */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-20`}
        >
          {/* Hero Image */}
          <div
            className={`lg:col-span-7 ${
              reversed ? "lg:order-2" : "lg:order-1"
            }`}
          >
            <motion.div
              initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
              animate={
                isInView
                  ? { opacity: 1, clipPath: "inset(0 0 0% 0)" }
                  : {}
              }
              transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
              className="relative aspect-[4/3] rounded-lg overflow-hidden"
            >
              <motion.div style={{ y: heroImageY }} className="absolute inset-0">
                <Image
                  src={heroImage}
                  alt={environment}
                  fill
                  className="object-cover"
                />
              </motion.div>
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/60 via-transparent to-transparent" />

              {/* Environment Label */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute bottom-6 left-6"
              >
                <span className="inline-block px-4 py-2 bg-white/95 backdrop-blur-sm rounded-md text-sm font-medium text-[#1A1A1A]">
                  {environment}
                </span>
              </motion.div>
            </motion.div>
          </div>

          {/* Text Content */}
          <div
            className={`lg:col-span-5 flex flex-col justify-center ${
              reversed ? "lg:order-1" : "lg:order-2"
            }`}
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="label mb-6"
            >
              {environment} Solutions
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mb-6"
            >
              {headline}
            </motion.h2>

            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: 48 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="h-[2px] bg-[#1B4D3E] mb-6"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-lg text-[#6B6B6B] leading-relaxed mb-8"
            >
              {description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <Link
                href={`#${id}`}
                className="btn-outline inline-flex items-center gap-2"
              >
                Browse {environment}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Product Divider */}
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: "100%" } : {}}
          transition={{ duration: 1, delay: 0.8 }}
          className="h-[1px] bg-[#E8E8E8] mb-20"
        />

        {/* Products */}
        <div className="space-y-24">
          {products.map((product, index) => (
            <div key={product.id}>
              <ProductCard product={product} index={index} reversed={reversed} />
              {index < products.length - 1 && (
                <div className="h-[1px] bg-[#E8E8E8] mt-24" />
              )}
            </div>
          ))}
        </div>

        {/* Section CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-24 pt-12 border-t border-[#E8E8E8]"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-[family-name:var(--font-display)] text-[#1A1A1A] mb-2">
                Need help choosing for your {environment.toLowerCase()}?
              </h3>
              <p className="text-[#6B6B6B]">
                Our specialists can create a custom solution for your space.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="btn-primary"
              >
                Request Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={`/#${id}`}
                className="btn-outline"
              >
                View All {environment}
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
