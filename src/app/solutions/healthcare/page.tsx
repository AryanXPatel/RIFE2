"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import {
  Stethoscope,
  ShieldCheck,
  Clock,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Building,
  Users,
  Award,
  Phone,
  HeartPulse,
  Sparkles,
  MessageCircle,
} from "lucide-react";

const challenges = [
  {
    icon: Clock,
    title: "Time-Critical Care",
    description:
      "Healthcare professionals need instant access to patient data at the point of care, without delays.",
  },
  {
    icon: ShieldCheck,
    title: "Infection Control",
    description:
      "Equipment must meet strict hygiene standards with antimicrobial surfaces and easy-clean designs.",
  },
  {
    icon: Users,
    title: "Staff Ergonomics",
    description:
      "Long shifts demand equipment that reduces strain and supports proper posture for caregivers.",
  },
  {
    icon: TrendingUp,
    title: "Operational Efficiency",
    description:
      "Hospitals need mobile solutions that adapt to changing workflows and patient needs.",
  },
];

const products = [
  {
    id: "hsc-dm",
    name: "Computer Medical Cart (HSC-DM)",
    price: "₹79,000",
    tagline: "Mobile workstation for critical care",
    description:
      "Medical computer cart with lockable drawer, monitor mount, and large work surface. Designed for demanding healthcare environments with height-adjustable features.",
    image:
      "https://www.rifeindia.com/cdn/shop/products/Untitled-1_a19b23c0-fc78-4471-904a-d3c72dcc1a31.jpg",
    features: ["Height adjustable", "Lockable drawers", "Silent wheels", "15-27\" screens"],
  },
  {
    id: "hsc-03g",
    name: "Dual Monitor Medical Cart (HSC-03G)",
    price: "₹90,000",
    tagline: "Hands-free height adjustment",
    description:
      "Advanced dual monitor cart with foot pedal height adjustment for hands-free operation. Perfect for ICU environments.",
    image:
      "https://www.rifeindia.com/cdn/shop/products/Untitled-1_fcb51147-6c1a-4696-aa9d-3129ae9807c6.jpg",
    features: ["Foot pedal control", "Dual monitors", "ICU compatible", "Cable management"],
  },
  {
    id: "mct09",
    name: "Mobile Computer Cart (MCT09)",
    price: "₹25,500",
    tagline: "Compact telemedicine solution",
    description:
      "Compact mobile workstation ideal for telemedicine and patient bedside consultations.",
    image:
      "https://www.rifeindia.com/cdn/shop/products/Untitled-1_9c213095-5aac-4d70-a398-67e6fe5695c6.jpg",
    features: ["Lightweight", "Telemedicine ready", "Compact footprint", "Quick-lock wheels"],
  },
  {
    id: "hs-nb2",
    name: "Endoscopic System Cart (HS-NB2)",
    price: "₹48,000",
    tagline: "Specialized procedural cart",
    description:
      "Specialized cart for endoscopic equipment with adjustable layer heights and robust construction.",
    image:
      "https://www.rifeindia.com/cdn/shop/products/Untitled-1_aae61856-7717-4aad-a06f-0a19ba5b54ad.jpg",
    features: ["Adjustable layers", "20kg/layer capacity", "1650mm height", "Durable build"],
  },
  {
    id: "hsc-newlp",
    name: "Hospital Laptop Cart (HSC-NEWLP)",
    price: "₹56,500",
    tagline: "Enhanced mobility laptop station",
    description:
      "Enhanced mobility laptop cart designed specifically for healthcare environments with ergonomic height adjustment.",
    image:
      "https://www.rifeindia.com/cdn/shop/products/Laptop_ver_001_V01.jpg",
    features: ["Mobile design", "55kg weight", "Ergonomic height", "Secure storage"],
  },
  {
    id: "hsc-dnew",
    name: "Computer Medical Cart (HSC-DNEW)",
    price: "₹59,000",
    tagline: "Value without compromise",
    description:
      "Cost-effective medical cart solution with all essential features for healthcare without compromise.",
    image:
      "https://www.rifeindia.com/cdn/shop/products/Trolley_type_02_003.jpg",
    features: ["Value pricing", "Full featured", "Reliable build", "Easy maintenance"],
  },
];

const stats = [
  { value: "500+", label: "Hospitals Served" },
  { value: "24", label: "Years Experience" },
  { value: "10,000+", label: "Units Deployed" },
  { value: "98%", label: "Satisfaction Rate" },
];

const caseStudy = {
  hospital: "Leading Multi-Specialty Hospital Chain",
  location: "Pan-India",
  challenge:
    "Needed to upgrade 200+ workstations across 15 locations while maintaining 24/7 operations and strict infection control protocols.",
  solution:
    "Deployed HSC-DM medical carts with phased implementation, zero downtime, and comprehensive staff training.",
  results: [
    "40% reduction in nurse documentation time",
    "Zero infection incidents linked to equipment",
    "95% staff satisfaction rating",
    "ROI achieved within 18 months",
  ],
};

const certifications = [
  "ISO 9001:2015",
  "ISO 13485 Medical",
  "CE Certified",
  "BIS Approved",
];

function ProductCard({ product, index }: { product: typeof products[0]; index: number }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.33, 1, 0.68, 1] }}
      className="group bg-white border border-[#E8E8E8] rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300"
    >
      <Link href={`/products/${product.id}`}>
        {/* Image */}
        <div className="relative aspect-square bg-[#F5F5F3] overflow-hidden">
          <motion.div
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={isInView ? { clipPath: "inset(0% 0 0 0)" } : {}}
            transition={{ duration: 0.8, delay: index * 0.1 + 0.2, ease: [0.65, 0, 0.35, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-contain p-6 transition-transform duration-500 group-hover:scale-105"
            />
          </motion.div>

          {/* Price Tag */}
          <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-md px-3 py-2 shadow-sm border border-[#E8E8E8]">
            <p className="text-xs text-[#6B6B6B]">Starting at</p>
            <p className="font-medium text-[#1A1A1A]">{product.price}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="label mb-2">{product.tagline}</p>
          <h3 className="text-lg font-[family-name:var(--font-display)] text-[#1A1A1A] mb-3 group-hover:text-[#1B4D3E] transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-[#6B6B6B] mb-4 line-clamp-2">
            {product.description}
          </p>

          {/* Features */}
          <div className="flex flex-wrap gap-2 mb-4">
            {product.features.slice(0, 3).map((feature) => (
              <span
                key={feature}
                className="px-2 py-1 bg-[#F5F5F3] rounded text-xs text-[#6B6B6B]"
              >
                {feature}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="flex items-center justify-between pt-4 border-t border-[#E8E8E8]">
            <span className="text-[#1B4D3E] text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
              View Details
              <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export default function HealthcareSolutionsPage() {
  const [loaded, setLoaded] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const challengesRef = useRef<HTMLElement>(null);
  const productsRef = useRef<HTMLElement>(null);
  const caseStudyRef = useRef<HTMLElement>(null);

  const isChallengesInView = useInView(challengesRef, { once: true, margin: "-100px" });
  const isCaseStudyInView = useInView(caseStudyRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroImageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <Header />

      {/* Hero Section - Editorial Split Layout */}
      <section
        ref={heroRef}
        className="relative min-h-screen bg-[#FAFAFA] overflow-hidden"
      >
        <div className="container-editorial h-screen flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full pt-24 lg:pt-0">
            {/* Left: Text Content */}
            <div className="lg:col-span-5 z-10">
              {/* Label */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={loaded ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex items-center gap-2 mb-6"
              >
                <HeartPulse className="w-4 h-4 text-[#1B4D3E]" />
                <span className="label">Healthcare Solutions</span>
              </motion.div>

              {/* Headline */}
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
                  Precision
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 40 }}
                  animate={loaded ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="block"
                >
                  Infrastructure.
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
                From ICU workstations to mobile telemedicine carts, we deliver
                equipment that meets the demanding standards of modern healthcare.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={loaded ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.9 }}
                className="flex flex-wrap gap-4"
              >
                <Link href="#products" className="btn-primary group">
                  Browse Products
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link href="/contact" className="btn-outline">
                  Request Quote
                </Link>
              </motion.div>

              {/* Stats Row */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={loaded ? { opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 1.1 }}
                className="flex gap-8 mt-12 pt-8 border-t border-[#E8E8E8]"
              >
                {stats.slice(0, 3).map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={loaded ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                  >
                    <p className="text-3xl font-[family-name:var(--font-display)] text-[#1A1A1A]">
                      {stat.value}
                    </p>
                    <p className="text-sm text-[#6B6B6B]">{stat.label}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Right: Hero Image */}
            <div className="lg:col-span-7 relative">
              <motion.div
                initial={{ opacity: 0, clipPath: "inset(100% 0 0 0)" }}
                animate={loaded ? { opacity: 1, clipPath: "inset(0% 0 0 0)" } : {}}
                transition={{ duration: 1.2, delay: 0.5, ease: [0.65, 0, 0.35, 1] }}
                className="relative aspect-[4/3] lg:aspect-[4/5] w-full rounded-lg overflow-hidden"
              >
                <motion.div style={{ y: heroImageY }} className="absolute inset-0">
                  <Image
                    src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&q=80"
                    alt="Modern hospital corridor with medical equipment"
                    fill
                    priority
                    className="object-cover"
                  />
                </motion.div>
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/40 via-transparent to-transparent" />

                {/* Floating Badge */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={loaded ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 1.2 }}
                  className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg border border-[#E8E8E8]"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#1B4D3E]/10 flex items-center justify-center">
                      <Stethoscope className="w-5 h-5 text-[#1B4D3E]" />
                    </div>
                    <div>
                      <p className="font-medium text-[#1A1A1A]">62 Products</p>
                      <p className="text-xs text-[#6B6B6B]">Healthcare Category</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Background Accent */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#F5F5F3] -z-10 hidden lg:block" />
      </section>

      {/* Challenges Section */}
      <section
        ref={challengesRef}
        className="bg-white py-24 md:py-32"
      >
        <div className="container-editorial">
          {/* Section Header */}
          <div className="mb-16 md:mb-20">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isChallengesInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="label mb-4"
            >
              Understanding Your Needs
            </motion.p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={isChallengesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                Healthcare Challenges
                <br />
                We Solve.
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={isChallengesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-lg text-[#6B6B6B] max-w-md lg:ml-auto"
              >
                Modern healthcare demands equipment that enhances care delivery
                while meeting strict regulatory requirements.
              </motion.p>
            </div>

            <motion.div
              initial={{ width: 0 }}
              animate={isChallengesInView ? { width: "100%" } : {}}
              transition={{ duration: 1, delay: 0.4 }}
              className="h-[1px] bg-[#E8E8E8] mt-12"
            />
          </div>

          {/* Challenges Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {challenges.map((challenge, index) => {
              const Icon = challenge.icon;
              return (
                <motion.div
                  key={challenge.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isChallengesInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className="group p-6 bg-[#FAFAFA] border border-[#E8E8E8] rounded-lg hover:bg-white hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-lg bg-[#1B4D3E]/10 flex items-center justify-center mb-4 group-hover:bg-[#1B4D3E] transition-colors">
                    <Icon className="w-6 h-6 text-[#1B4D3E] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg font-[family-name:var(--font-display)] text-[#1A1A1A] mb-2">
                    {challenge.title}
                  </h3>
                  <p className="text-sm text-[#6B6B6B] leading-relaxed">
                    {challenge.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" ref={productsRef} className="bg-[#F5F5F3] py-24 md:py-32">
        <div className="container-editorial">
          {/* Section Header */}
          <div className="mb-16 md:mb-20">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-[#1B4D3E]" />
              <span className="label">Product Catalog</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
              <h2>
                Healthcare
                <br />
                Products.
              </h2>

              <p className="text-lg text-[#6B6B6B] max-w-md lg:ml-auto">
                Purpose-built medical equipment designed for the demanding
                requirements of hospitals, clinics, and healthcare facilities.
              </p>
            </div>

            <div className="h-[1px] bg-[#E8E8E8] mt-12" />
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-16 pt-12 border-t border-[#E8E8E8] text-center"
          >
            <p className="text-[#6B6B6B] mb-6">
              Need a custom solution for your healthcare facility?
            </p>
            <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
              Request Custom Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Case Study Section */}
      <section ref={caseStudyRef} className="bg-white py-24 md:py-32">
        <div className="container-editorial">
          {/* Section Header */}
          <div className="mb-16">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isCaseStudyInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="label mb-4"
            >
              Case Study
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isCaseStudyInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              Transforming Healthcare
              <br />
              Infrastructure.
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
              animate={isCaseStudyInView ? { opacity: 1, clipPath: "inset(0 0% 0 0)" } : {}}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.65, 0, 0.35, 1] }}
              className="lg:col-span-7 relative"
            >
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&q=80"
                  alt="Hospital healthcare technology deployment"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/60 via-transparent to-transparent" />
              </div>

              {/* Floating Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isCaseStudyInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 1 }}
                className="absolute -bottom-6 -right-6 bg-white rounded-lg shadow-xl p-4 border border-[#E8E8E8]"
              >
                <div className="flex items-center gap-3">
                  <Award className="w-8 h-8 text-[#1B4D3E]" />
                  <div>
                    <p className="font-medium text-[#1A1A1A]">ISO 13485</p>
                    <p className="text-xs text-[#6B6B6B]">Medical Devices Certified</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Content */}
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isCaseStudyInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex items-center gap-3 mb-6"
              >
                <Building className="w-5 h-5 text-[#1B4D3E]" />
                <div>
                  <p className="font-medium text-[#1A1A1A]">{caseStudy.hospital}</p>
                  <p className="text-sm text-[#6B6B6B]">{caseStudy.location}</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isCaseStudyInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="space-y-6 mb-8"
              >
                <div>
                  <h4 className="text-sm font-medium text-[#1A1A1A] uppercase tracking-wider mb-2">
                    The Challenge
                  </h4>
                  <p className="text-[#6B6B6B]">{caseStudy.challenge}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[#1A1A1A] uppercase tracking-wider mb-2">
                    Our Solution
                  </h4>
                  <p className="text-[#6B6B6B]">{caseStudy.solution}</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isCaseStudyInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <h4 className="text-sm font-medium text-[#1A1A1A] uppercase tracking-wider mb-4">
                  Results
                </h4>
                <ul className="space-y-3">
                  {caseStudy.results.map((result, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isCaseStudyInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle className="w-5 h-5 text-[#1B4D3E] flex-shrink-0 mt-0.5" />
                      <span className="text-[#6B6B6B]">{result}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="bg-[#F5F5F3] py-16">
        <div className="container-editorial">
          <div className="flex flex-wrap justify-center gap-4">
            {certifications.map((cert, index) => (
              <motion.span
                key={cert}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="px-5 py-2.5 bg-white border border-[#E8E8E8] rounded-full text-sm text-[#1A1A1A] font-medium"
              >
                {cert}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white py-24 md:py-32">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="label mb-4">Get Started</p>
              <h2 className="mb-6">
                Ready to Upgrade
                <br />
                Your Infrastructure?
              </h2>
              <p className="text-lg text-[#6B6B6B] mb-8 max-w-md">
                Schedule a consultation with our healthcare solutions team. We&apos;ll
                assess your needs and provide a customized recommendation.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
                  Schedule Consultation
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="https://wa.me/919899250704"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Us
                </a>
              </div>
            </div>

            <div className="bg-[#FAFAFA] rounded-lg p-8 border border-[#E8E8E8]">
              <h3 className="text-xl font-[family-name:var(--font-display)] text-[#1A1A1A] mb-6">
                Quick Contact
              </h3>
              <div className="space-y-4">
                <a
                  href="tel:+919899250704"
                  className="flex items-center gap-4 p-4 bg-white border border-[#E8E8E8] rounded-lg hover:border-[#1B4D3E]/30 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#1B4D3E]/10 flex items-center justify-center group-hover:bg-[#1B4D3E] transition-colors">
                    <Phone className="w-5 h-5 text-[#1B4D3E] group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="font-medium text-[#1A1A1A]">+91-989-925-0704</p>
                    <p className="text-sm text-[#6B6B6B]">Mon-Sat, 9am-6pm IST</p>
                  </div>
                </a>
                <div className="flex items-center gap-2 pt-4">
                  <CheckCircle className="w-4 h-4 text-[#1B4D3E]" />
                  <p className="text-sm text-[#6B6B6B]">
                    We respond to healthcare inquiries within 4 hours
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
