"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Bot, Scan, MessageSquare, Sparkles } from "lucide-react";

interface InnovationProduct {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: string;
  useCases: string[];
  image: string;
  icon: React.ReactNode;
}

const innovationProducts: InnovationProduct[] = [
  {
    id: "bellabot",
    name: "BellaBot Delivery Robot",
    tagline: "AI-powered hospitality service",
    price: "₹7,90,000",
    description:
      "Premium delivery robot for hotels and restaurants. Autonomous navigation with AI-powered guest interaction for exceptional service experience.",
    useCases: ["Hotels", "Restaurants", "Hospitals", "Corporate"],
    image: "https://www.rifeindia.com/cdn/shop/files/Bella-1_300x_crop_center.jpg",
    icon: <Bot className="w-5 h-5" />,
  },
  {
    id: "kettybot",
    name: "KettyBot Reception Robot",
    tagline: "Delivery meets advertising",
    price: "₹6,90,000",
    description:
      "Delivery and reception robot with integrated advertising display. Perfect for restaurants, hotels, and retail environments.",
    useCases: ["Retail", "Hospitality", "Events", "Corporate"],
    image: "https://www.rifeindia.com/cdn/shop/files/Ketty-1_300x_crop_center.jpg",
    icon: <MessageSquare className="w-5 h-5" />,
  },
  {
    id: "temi",
    name: "Temi Telepresence Robot",
    tagline: "Bridge distances virtually",
    price: "₹8,90,000",
    description:
      "AI-powered telepresence robot for virtual interaction in workplaces and hospitals. Autonomous navigation with high-quality video conferencing.",
    useCases: ["Healthcare", "Corporate", "Education", "Remote"],
    image: "https://www.rifeindia.com/cdn/shop/files/TemiTelepresenceRobot-1_300x_crop_center.jpg",
    icon: <Scan className="w-5 h-5" />,
  },
];

export function InnovationSpotlight() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section
      id="innovation"
      ref={sectionRef}
      className="relative bg-[#F5F5F3] py-24 md:py-32 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          style={{ y: backgroundY }}
          className="absolute -top-1/2 left-0 w-full h-[200%] opacity-[0.03]"
        >
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231B4D3E' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </motion.div>
      </div>

      <div className="container-editorial relative z-10">
        {/* Section Header */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 mb-4"
          >
            <Sparkles className="w-4 h-4 text-[#1B4D3E]" />
            <span className="label">Innovation</span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              Beyond
              <br />
              Infrastructure.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:ml-auto max-w-md"
            >
              <p className="text-lg text-[#6B6B6B] mb-4">
                Introducing RIFE Intelligence — where precision engineering
                meets artificial intelligence.
              </p>
              <Link
                href="/contact"
                className="link-underline text-[#1B4D3E] font-medium text-sm inline-flex items-center gap-2"
              >
                Schedule a Demo
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          {/* Divider */}
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: "100%" } : {}}
            transition={{ duration: 1, delay: 0.4 }}
            className="h-[1px] bg-[#E8E8E8] mt-12"
          />
        </div>

        {/* Innovation Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {innovationProducts.map((product, index) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.3 + index * 0.15,
                ease: [0.33, 1, 0.68, 1],
              }}
              className="group"
            >
              <Link href={`/products/${product.id}`}>
                {/* Product Image */}
                <div className="relative aspect-[4/5] bg-white rounded-lg overflow-hidden mb-6">
                  <motion.div
                    initial={{ clipPath: "inset(100% 0 0 0)" }}
                    animate={
                      isInView ? { clipPath: "inset(0% 0 0 0)" } : {}
                    }
                    transition={{
                      duration: 1,
                      delay: 0.5 + index * 0.15,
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

                  {/* Icon Badge */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.15 }}
                    className="absolute top-4 right-4 w-10 h-10 bg-[#1B4D3E] rounded-lg flex items-center justify-center text-white shadow-lg"
                  >
                    {product.icon}
                  </motion.div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-[#1B4D3E]/0 group-hover:bg-[#1B4D3E]/5 transition-colors duration-500" />
                </div>

                {/* Product Info */}
                <div>
                  <p className="label mb-2">{product.tagline}</p>
                  <h3 className="text-xl md:text-2xl font-[family-name:var(--font-display)] text-[#1A1A1A] mb-2 group-hover:text-[#1B4D3E] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-[#6B6B6B] text-sm mb-4 line-clamp-2">
                    {product.description}
                  </p>

                  {/* Use Cases */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.useCases.slice(0, 3).map((useCase) => (
                      <span
                        key={useCase}
                        className="px-3 py-1 bg-white border border-[#E8E8E8] rounded-full text-xs text-[#6B6B6B]"
                      >
                        {useCase}
                      </span>
                    ))}
                  </div>

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-[#E8E8E8]">
                    <span className="font-medium text-[#1A1A1A]">
                      {product.price}
                    </span>
                    <span className="text-[#1B4D3E] font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                      Learn More
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-20 pt-12 border-t border-[#E8E8E8] text-center"
        >
          <h3 className="text-2xl font-[family-name:var(--font-display)] text-[#1A1A1A] mb-4">
            Ready to bring AI to your space?
          </h3>
          <p className="text-[#6B6B6B] mb-8 max-w-md mx-auto">
            Our specialists can help you choose the right solution for your
            environment and budget.
          </p>
          <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
            Schedule Innovation Demo
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
