"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

// Floating dots component matching the logo aesthetic
function FloatingDots() {
  const dots = [
    { size: 12, x: "10%", y: "20%", delay: 0, color: "#f5b5c0" },
    { size: 8, x: "15%", y: "35%", delay: 0.2, color: "#e8899e" },
    { size: 10, x: "20%", y: "15%", delay: 0.4, color: "#d56584" },
    { size: 6, x: "85%", y: "25%", delay: 0.1, color: "#c94a6d" },
    { size: 14, x: "88%", y: "40%", delay: 0.3, color: "#f5b5c0" },
    { size: 8, x: "80%", y: "55%", delay: 0.5, color: "#a13d5b" },
    { size: 10, x: "75%", y: "70%", delay: 0.2, color: "#8b2942" },
    { size: 6, x: "92%", y: "60%", delay: 0.6, color: "#d56584" },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {dots.map((dot, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: dot.size,
            height: dot.size,
            left: dot.x,
            top: dot.y,
            backgroundColor: dot.color,
          }}
          animate={{
            y: [0, -15, 0],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: dot.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// Navigation
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-[#fefafa]/80 backdrop-blur-md border-b border-datax-100"
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <Image
            src="/DataX_Logo.png"
            alt="DataX Technologies"
            width={140}
            height={40}
            className="h-10 w-auto"
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-datax-900 hover:text-datax-700 transition-colors text-sm font-medium">
            Services
          </a>
          <a href="#about" className="text-datax-900 hover:text-datax-700 transition-colors text-sm font-medium">
            About
          </a>
          <a href="#process" className="text-datax-900 hover:text-datax-700 transition-colors text-sm font-medium">
            Process
          </a>
          <a
            href="#contact"
            className="bg-gradient-to-r from-datax-700 to-datax-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:shadow-lg hover:shadow-datax-300/50 transition-all"
          >
            Get in Touch
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-datax-900"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden bg-[#fefafa] border-t border-datax-100 px-6 py-4"
        >
          <div className="flex flex-col gap-4">
            <a href="#services" onClick={() => setIsOpen(false)} className="text-datax-900 hover:text-datax-700 transition-colors text-sm font-medium">
              Services
            </a>
            <a href="#about" onClick={() => setIsOpen(false)} className="text-datax-900 hover:text-datax-700 transition-colors text-sm font-medium">
              About
            </a>
            <a href="#process" onClick={() => setIsOpen(false)} className="text-datax-900 hover:text-datax-700 transition-colors text-sm font-medium">
              Process
            </a>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="bg-gradient-to-r from-datax-700 to-datax-900 text-white px-5 py-2.5 rounded-full text-sm font-medium text-center"
            >
              Get in Touch
            </a>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}

// Hero Section
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <FloatingDots />
      
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-datax-50 via-white to-datax-100/50" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          <motion.div variants={fadeInUp} className="inline-block">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-datax-100/80 rounded-full text-datax-800 text-sm font-medium backdrop-blur-sm">
              <span className="w-2 h-2 bg-datax-600 rounded-full animate-pulse" />
              IT Services & Consulting
            </span>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-5xl md:text-7xl font-display font-bold text-datax-950 leading-tight"
          >
            We Build{" "}
            <span className="gradient-text">MVPs</span>
            <br />
            That Launch Startups
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="max-w-2xl mx-auto text-lg md:text-xl text-datax-800/80 leading-relaxed"
          >
            Transform your vision into a working product. We partner with founders 
            to design, develop, and ship minimum viable products that validate ideas 
            and attract investors.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-datax-700 to-datax-900 text-white px-8 py-4 rounded-full font-medium hover:shadow-xl hover:shadow-datax-300/40 transition-all hover:-translate-y-0.5"
            >
              Start Your Project
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 bg-white text-datax-900 px-8 py-4 rounded-full font-medium border border-datax-200 hover:border-datax-300 hover:bg-datax-50 transition-all"
            >
              Explore Services
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-datax-300 rounded-full flex justify-center pt-2"
          >
            <div className="w-1.5 h-3 bg-datax-400 rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// Services Section
function Services() {
  const services = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      title: "Product Strategy",
      description: "We help you define your MVP scope, prioritize features, and create a roadmap that maximizes learning while minimizing time to market.",
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
        </svg>
      ),
      title: "UI/UX Design",
      description: "Beautiful, intuitive interfaces that delight users. We design experiences that convert visitors into customers and keep them coming back.",
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      title: "Full-Stack Development",
      description: "From frontend to backend, we build scalable applications using modern technologies. React, Next.js, Node.js, Python, and cloud infrastructure.",
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      ),
      title: "Cloud & DevOps",
      description: "Reliable infrastructure that scales with your growth. We set up CI/CD pipelines, monitoring, and cloud architecture on AWS, GCP, or Azure.",
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: "Technical Consulting",
      description: "Architecture reviews, tech stack selection, and scaling strategies. We help you make the right technical decisions for your stage and goals.",
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Rapid Prototyping",
      description: "Test ideas quickly with functional prototypes. We build clickable demos and proof-of-concepts to validate assumptions before full development.",
    },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span
            variants={fadeInUp}
            className="text-datax-600 text-sm font-medium tracking-wider uppercase"
          >
            What We Do
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-display font-bold text-datax-950 mt-4"
          >
            Services Built for Startups
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="max-w-2xl mx-auto text-datax-800/70 mt-4 text-lg"
          >
            Everything you need to go from idea to launched product, 
            delivered by a team that understands startup velocity.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={scaleIn}
              className="group p-8 rounded-2xl bg-gradient-to-br from-datax-50/50 to-white border border-datax-100 hover:border-datax-200 hover:shadow-xl hover:shadow-datax-100/50 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-datax-100 to-datax-200 flex items-center justify-center text-datax-700 mb-6 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-display font-semibold text-datax-950 mb-3">
                {service.title}
              </h3>
              <p className="text-datax-800/70 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// About Section
function About() {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-datax-50/50 to-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.span
              variants={fadeInUp}
              className="text-datax-600 text-sm font-medium tracking-wider uppercase"
            >
              About Us
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-display font-bold text-datax-950 mt-4 mb-6"
            >
              Your Technical Partner in the{" "}
              <span className="gradient-text">Startup Journey</span>
            </motion.h2>
            <motion.div variants={fadeInUp} className="space-y-4 text-datax-800/80 text-lg leading-relaxed">
              <p>
                DataX Technologies was founded with a simple mission: help founders 
                bring their ideas to life without the overhead of building a full 
                engineering team from day one.
              </p>
              <p>
                We understand the startup world—tight budgets, ambitious timelines, 
                and the need to move fast while building something that lasts. Our 
                approach combines technical excellence with startup pragmatism.
              </p>
              <p>
                Whether you&apos;re validating a new concept or ready to build your 
                full product, we&apos;re here to be the technical co-founder you need.
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 gap-6"
          >
            {[
              { number: "10+", label: "MVPs Launched" },
              { number: "95%", label: "Client Satisfaction" },
              { number: "8", label: "Weeks Avg. Delivery" },
              { number: "24/7", label: "Support Available" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={scaleIn}
                className="p-8 rounded-2xl bg-white border border-datax-100 text-center hover:shadow-lg hover:shadow-datax-100/50 transition-all"
              >
                <div className="text-4xl font-display font-bold gradient-text mb-2">
                  {stat.number}
                </div>
                <div className="text-datax-700 text-sm font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Process Section
function Process() {
  const steps = [
    {
      number: "01",
      title: "Discovery",
      description: "We dive deep into your vision, market, and goals. Together, we define what success looks like and scope your MVP.",
    },
    {
      number: "02",
      title: "Design",
      description: "Wireframes evolve into polished designs. We iterate quickly with your feedback to nail the user experience.",
    },
    {
      number: "03",
      title: "Develop",
      description: "Our engineers build your product in sprints, delivering working features every week. Full transparency, always.",
    },
    {
      number: "04",
      title: "Deploy",
      description: "We launch your MVP with proper infrastructure, monitoring, and support. Then we help you iterate based on real user feedback.",
    },
  ];

  return (
    <section id="process" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.span
            variants={fadeInUp}
            className="text-datax-600 text-sm font-medium tracking-wider uppercase"
          >
            How We Work
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-display font-bold text-datax-950 mt-4"
          >
            From Idea to Launch
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="max-w-2xl mx-auto text-datax-800/70 mt-4 text-lg"
          >
            A proven process designed for startup speed without sacrificing quality.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="relative"
        >
          {/* Connection line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-datax-200 via-datax-400 to-datax-200 -translate-y-1/2" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="relative"
              >
                <div className="relative z-10 bg-white p-8 rounded-2xl border border-datax-100 hover:border-datax-200 hover:shadow-xl hover:shadow-datax-100/50 transition-all text-center lg:text-left">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-datax-600 to-datax-900 text-white font-display font-bold text-lg mb-6">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-display font-semibold text-datax-950 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-datax-800/70">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Contact Section
function Contact() {
  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-datax-50 to-datax-100">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center"
        >
          <motion.span
            variants={fadeInUp}
            className="text-datax-600 text-sm font-medium tracking-wider uppercase"
          >
            Let&apos;s Talk
          </motion.span>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-display font-bold text-datax-950 mt-4 mb-6"
          >
            Ready to Build Something{" "}
            <span className="gradient-text">Amazing</span>?
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="max-w-2xl mx-auto text-datax-800/80 text-lg mb-10"
          >
            Tell us about your project and let&apos;s explore how we can help 
            bring your vision to life. No pressure, just a friendly conversation.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="bg-white rounded-3xl p-8 md:p-12 shadow-xl shadow-datax-200/30 border border-datax-100"
          >
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="text-left">
                  <label htmlFor="name" className="block text-sm font-medium text-datax-900 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full px-4 py-3 rounded-xl border border-datax-200 focus:border-datax-500 focus:ring-2 focus:ring-datax-200 outline-none transition-all bg-datax-50/30"
                    placeholder="Jane Doe"
                  />
                </div>
                <div className="text-left">
                  <label htmlFor="email" className="block text-sm font-medium text-datax-900 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-3 rounded-xl border border-datax-200 focus:border-datax-500 focus:ring-2 focus:ring-datax-200 outline-none transition-all bg-datax-50/30"
                    placeholder="jane@startup.com"
                  />
                </div>
              </div>
              <div className="text-left">
                <label htmlFor="company" className="block text-sm font-medium text-datax-900 mb-2">
                  Company / Startup Name
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  className="w-full px-4 py-3 rounded-xl border border-datax-200 focus:border-datax-500 focus:ring-2 focus:ring-datax-200 outline-none transition-all bg-datax-50/30"
                  placeholder="Acme Inc."
                />
              </div>
              <div className="text-left">
                <label htmlFor="message" className="block text-sm font-medium text-datax-900 mb-2">
                  Tell Us About Your Project
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-datax-200 focus:border-datax-500 focus:ring-2 focus:ring-datax-200 outline-none transition-all bg-datax-50/30 resize-none"
                  placeholder="Describe your idea, timeline, and any specific requirements..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-datax-700 to-datax-900 text-white px-8 py-4 rounded-xl font-medium hover:shadow-xl hover:shadow-datax-300/40 transition-all hover:-translate-y-0.5"
              >
                Send Message
              </button>
            </form>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="mt-12 flex flex-wrap justify-center gap-8 text-datax-700"
          >
            <a href="mailto:hello@dataxtech.com" className="flex items-center gap-2 hover:text-datax-900 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              contact@datax.co.in
            </a>
            {/* <a href="tel:+1234567890" className="flex items-center gap-2 hover:text-datax-900 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +1 (234) 567-890
            </a> */}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="bg-datax-950 text-white py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="text-2xl font-display font-bold">
              Data<span className="text-datax-400">X</span>
            </div>
            <span className="text-datax-300 text-sm">Technologies</span>
          </div>
          
          <div className="flex gap-6">
            <a href="#services" className="text-datax-300 hover:text-white transition-colors text-sm">
              Services
            </a>
            <a href="#about" className="text-datax-300 hover:text-white transition-colors text-sm">
              About
            </a>
            <a href="#process" className="text-datax-300 hover:text-white transition-colors text-sm">
              Process
            </a>
            <a href="#contact" className="text-datax-300 hover:text-white transition-colors text-sm">
              Contact
            </a>
          </div>
        </div>
        
        <div className="border-t border-datax-800 mt-8 pt-8 text-center text-datax-400 text-sm">
          <p>© {new Date().getFullYear()} DataX Technologies. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

// Main Page Component
export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Process />
      <Contact />
      <Footer />
    </main>
  );
}
