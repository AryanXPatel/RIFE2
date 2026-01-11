"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#environments", label: "Solutions" },
    { href: "#healthcare", label: "Products" },
    { href: "#innovation", label: "Innovation" },
    { href: "#trust", label: "About" },
  ];

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-[#E8E8E8] py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container-editorial flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1">
          <span
            className={`text-2xl font-[family-name:var(--font-display)] font-medium tracking-tight transition-colors duration-300 ${
              scrolled ? "text-[#1A1A1A]" : "text-[#1A1A1A]"
            }`}
          >
            RIFE
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-dot text-sm font-medium text-[#1A1A1A] hover:text-[#1B4D3E] transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:block">
          <Link
            href="/contact"
            className="text-sm font-medium px-5 py-2.5 rounded-md bg-[#1B4D3E] text-white hover:bg-[#143D32] transition-colors duration-200"
          >
            Talk
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[#1A1A1A]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden fixed inset-0 top-[72px] bg-white z-40 transition-all duration-300 ${
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col p-8 gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-3xl font-[family-name:var(--font-display)] text-[#1A1A1A] hover:text-[#1B4D3E] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-6 border-t border-[#E8E8E8]">
            <Link
              href="/contact"
              className="inline-block text-lg font-medium px-6 py-3 rounded-md bg-[#1B4D3E] text-white"
              onClick={() => setMobileMenuOpen(false)}
            >
              Get in Touch
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
