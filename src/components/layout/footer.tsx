"use client";

import Link from "next/link";
import { Linkedin, Youtube, MessageCircle, ArrowUp, Mail, Phone } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#FAFAFA] border-t border-[#E8E8E8]">
      <div className="container-editorial">
        {/* Main Footer Content */}
        <div className="py-16 md:py-20">
          {/* Top Row - Logo and Tagline */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <Link href="/" className="inline-block mb-4">
                <span className="text-3xl font-[family-name:var(--font-display)] font-medium text-[#1A1A1A] tracking-tight">
                  RIFE
                </span>
              </Link>
              <p className="text-[#6B6B6B] max-w-xs">
                Orchestrating movement for healthcare, corporate, and hospitality
                since 2001.
              </p>
            </div>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-sm text-[#6B6B6B] hover:text-[#1B4D3E] transition-colors group"
            >
              Back to top
              <div className="w-8 h-8 rounded-full border border-[#E8E8E8] flex items-center justify-center group-hover:border-[#1B4D3E] group-hover:bg-[#1B4D3E] transition-colors">
                <ArrowUp className="w-4 h-4 group-hover:text-white transition-colors" />
              </div>
            </button>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-16">
            {/* Solutions Column */}
            <div>
              <h4 className="text-sm font-medium text-[#1A1A1A] mb-6 uppercase tracking-wider">
                Solutions
              </h4>
              <ul className="space-y-4">
                <li>
                  <Link
                    href="#healthcare"
                    className="text-sm text-[#6B6B6B] hover:text-[#1B4D3E] transition-colors"
                  >
                    Healthcare
                  </Link>
                </li>
                <li>
                  <Link
                    href="#corporate"
                    className="text-sm text-[#6B6B6B] hover:text-[#1B4D3E] transition-colors"
                  >
                    Corporate
                  </Link>
                </li>
                <li>
                  <Link
                    href="#education"
                    className="text-sm text-[#6B6B6B] hover:text-[#1B4D3E] transition-colors"
                  >
                    Education
                  </Link>
                </li>
                <li>
                  <Link
                    href="#hospitality"
                    className="text-sm text-[#6B6B6B] hover:text-[#1B4D3E] transition-colors"
                  >
                    Hospitality
                  </Link>
                </li>
              </ul>
            </div>

            {/* Products Column */}
            <div>
              <h4 className="text-sm font-medium text-[#1A1A1A] mb-6 uppercase tracking-wider">
                Products
              </h4>
              <ul className="space-y-4">
                <li>
                  <Link
                    href="#"
                    className="text-sm text-[#6B6B6B] hover:text-[#1B4D3E] transition-colors"
                  >
                    Monitor Arms
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-[#6B6B6B] hover:text-[#1B4D3E] transition-colors"
                  >
                    Standing Desks
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-[#6B6B6B] hover:text-[#1B4D3E] transition-colors"
                  >
                    Hospital Carts
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-[#6B6B6B] hover:text-[#1B4D3E] transition-colors"
                  >
                    AI & Robotics
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company Column */}
            <div>
              <h4 className="text-sm font-medium text-[#1A1A1A] mb-6 uppercase tracking-wider">
                Company
              </h4>
              <ul className="space-y-4">
                <li>
                  <Link
                    href="#trust"
                    className="text-sm text-[#6B6B6B] hover:text-[#1B4D3E] transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-[#6B6B6B] hover:text-[#1B4D3E] transition-colors"
                  >
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link
                    href="#"
                    className="text-sm text-[#6B6B6B] hover:text-[#1B4D3E] transition-colors"
                  >
                    Careers
                  </Link>
                </li>
                <li>
                  <Link
                    href="#contact"
                    className="text-sm text-[#6B6B6B] hover:text-[#1B4D3E] transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Connect Column */}
            <div>
              <h4 className="text-sm font-medium text-[#1A1A1A] mb-6 uppercase tracking-wider">
                Connect
              </h4>
              <ul className="space-y-4">
                <li>
                  <a
                    href="mailto:sales@rifeindia.com"
                    className="text-sm text-[#6B6B6B] hover:text-[#1B4D3E] transition-colors flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    sales@rifeindia.com
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+919899250704"
                    className="text-sm text-[#6B6B6B] hover:text-[#1B4D3E] transition-colors flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    +91-989-925-0704
                  </a>
                </li>
                <li className="pt-2">
                  <address className="not-italic text-sm text-[#999] leading-relaxed">
                    #362, Vardhman Plaza-II
                    <br />
                    Rajouri Garden, Delhi 110027
                  </address>
                </li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="h-[1px] bg-[#E8E8E8] mb-8" />

          {/* Bottom Row */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
              <p className="text-xs text-[#999]">
                &copy; {currentYear} RIFE Technologies India. All rights reserved.
              </p>
              <div className="flex items-center gap-4 text-xs text-[#999]">
                <Link href="#" className="hover:text-[#1B4D3E] transition-colors">
                  Privacy Policy
                </Link>
                <span>·</span>
                <Link href="#" className="hover:text-[#1B4D3E] transition-colors">
                  Terms of Service
                </Link>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href="https://linkedin.com/company/rife-india"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#E8E8E8] flex items-center justify-center text-[#6B6B6B] hover:text-[#1B4D3E] hover:border-[#1B4D3E] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com/@rifeindia"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#E8E8E8] flex items-center justify-center text-[#6B6B6B] hover:text-[#1B4D3E] hover:border-[#1B4D3E] transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/919899250704"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#E8E8E8] flex items-center justify-center text-[#6B6B6B] hover:text-[#1B4D3E] hover:border-[#1B4D3E] transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
