"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Phone,
  FileText,
  MessageCircle,
  Send,
  CheckCircle,
  Loader2,
  MapPin,
  Clock,
  ArrowRight,
} from "lucide-react";

export function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const [formState, setFormState] = useState<"idle" | "submitting" | "success">(
    "idle"
  );
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
    interest: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setFormState("success");

    // Reset after success
    setTimeout(() => {
      setFormState("idle");
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: "",
        interest: "",
      });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const quickActions = [
    {
      icon: <Phone className="w-5 h-5" />,
      title: "Call Us",
      description: "+91-989-925-0704",
      href: "tel:+919899250704",
    },
    {
      icon: <MessageCircle className="w-5 h-5" />,
      title: "WhatsApp",
      description: "Quick response",
      href: "https://wa.me/919899250704",
    },
    {
      icon: <FileText className="w-5 h-5" />,
      title: "Catalog",
      description: "Download PDF",
      href: "#",
    },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="bg-white py-24 md:py-32"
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
            Get in Touch
          </motion.p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              Ready to Transform
              <br />
              Your Space?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg text-[#6B6B6B] max-w-md lg:ml-auto"
            >
              Let&apos;s discuss how RIFE can elevate your environment with
              precision infrastructure.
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-7"
          >
            <div className="bg-[#FAFAFA] rounded-lg p-8 md:p-10">
              <h3 className="text-xl font-[family-name:var(--font-display)] text-[#1A1A1A] mb-6">
                Request a Quote
              </h3>

              <AnimatePresence mode="wait">
                {formState === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#1B4D3E]/10 flex items-center justify-center mb-4">
                      <CheckCircle className="w-8 h-8 text-[#1B4D3E]" />
                    </div>
                    <h4 className="text-lg font-[family-name:var(--font-display)] text-[#1A1A1A] mb-2">
                      Thank you!
                    </h4>
                    <p className="text-[#6B6B6B]">
                      We&apos;ll get back to you within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm text-[#6B6B6B] mb-2">
                          Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-white border border-[#E8E8E8] rounded-md text-[#1A1A1A] placeholder-[#999] focus:outline-none focus:border-[#1B4D3E] transition-colors"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-[#6B6B6B] mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-white border border-[#E8E8E8] rounded-md text-[#1A1A1A] placeholder-[#999] focus:outline-none focus:border-[#1B4D3E] transition-colors"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm text-[#6B6B6B] mb-2">
                          Phone
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-[#E8E8E8] rounded-md text-[#1A1A1A] placeholder-[#999] focus:outline-none focus:border-[#1B4D3E] transition-colors"
                          placeholder="+91 98XXX XXXXX"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-[#6B6B6B] mb-2">
                          Company
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-white border border-[#E8E8E8] rounded-md text-[#1A1A1A] placeholder-[#999] focus:outline-none focus:border-[#1B4D3E] transition-colors"
                          placeholder="Company name"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm text-[#6B6B6B] mb-2">
                        I&apos;m interested in
                      </label>
                      <select
                        name="interest"
                        value={formData.interest}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white border border-[#E8E8E8] rounded-md text-[#1A1A1A] focus:outline-none focus:border-[#1B4D3E] transition-colors appearance-none cursor-pointer"
                      >
                        <option value="">Select an option</option>
                        <option value="healthcare">Healthcare Solutions</option>
                        <option value="corporate">Corporate/Ergonomic</option>
                        <option value="education">Education Solutions</option>
                        <option value="hospitality">
                          Hospitality/AI Robotics
                        </option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm text-[#6B6B6B] mb-2">
                        Message
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-3 bg-white border border-[#E8E8E8] rounded-md text-[#1A1A1A] placeholder-[#999] focus:outline-none focus:border-[#1B4D3E] transition-colors resize-none"
                        placeholder="Tell us about your requirements..."
                      />
                    </div>

                    <motion.button
                      type="submit"
                      disabled={formState === "submitting"}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full flex items-center justify-center gap-2 bg-[#1B4D3E] text-white py-4 rounded-md font-medium hover:bg-[#143D32] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {formState === "submitting" ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Send Request
                        </>
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Quick Actions & Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-5 flex flex-col"
          >
            {/* Quick Action Cards */}
            <div className="space-y-4 mb-8">
              {quickActions.map((action, index) => (
                <motion.a
                  key={action.title}
                  href={action.href}
                  target={action.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    action.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-center gap-4 p-5 bg-[#FAFAFA] border border-[#E8E8E8] rounded-lg hover:bg-white hover:border-[#1B4D3E]/30 hover:shadow-sm transition-all group"
                >
                  <div className="w-12 h-12 rounded-full bg-[#1B4D3E]/10 flex items-center justify-center text-[#1B4D3E] group-hover:bg-[#1B4D3E] group-hover:text-white transition-colors">
                    {action.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-[#1A1A1A] font-medium">
                      {action.title}
                    </h4>
                    <p className="text-[#6B6B6B] text-sm">
                      {action.description}
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#6B6B6B] group-hover:text-[#1B4D3E] group-hover:translate-x-1 transition-all" />
                </motion.a>
              ))}
            </div>

            {/* Office Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
              className="bg-[#FAFAFA] border border-[#E8E8E8] rounded-lg p-6 flex-1"
            >
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-[#1B4D3E]" />
                <h4 className="text-[#1A1A1A] font-medium">Visit Our Office</h4>
              </div>
              <address className="not-italic text-[#6B6B6B] text-sm leading-relaxed mb-6">
                #362, Vardhman Plaza-II
                <br />
                J Block Community Centre
                <br />
                Rajouri Garden, Delhi 110027
                <br />
                India
              </address>
              <div className="flex items-center gap-2 text-sm pt-4 border-t border-[#E8E8E8]">
                <Clock className="w-4 h-4 text-[#1B4D3E]" />
                <span className="text-[#6B6B6B]">Mon-Sat, 9am-6pm IST</span>
              </div>
            </motion.div>

            {/* Response Promise */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.9 }}
              className="mt-6 flex items-center gap-2"
            >
              <CheckCircle className="w-4 h-4 text-[#1B4D3E]" />
              <p className="text-sm text-[#6B6B6B]">
                We respond to all inquiries within 24 hours
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
