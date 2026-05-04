"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-primary uppercase glass rounded-full">
              Innovating the Future
            </span>
          </motion.div>
          
          <motion.h1

            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl lg:text-7xl font-bold mb-8 leading-tight"
          >
            Innovative Software <br />
            <span className="gradient-text">Solutions for Modern</span> <br />
            Businesses
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-foreground/60 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            We partner with forward-thinking companies to build premium digital
            products that scale. From web platforms to complex automation,
            we bring your vision to life.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-full font-bold text-lg transition-all shadow-xl shadow-primary/20 flex items-center justify-center group"
            >
              Get Started
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="w-full sm:w-auto px-8 py-4 glass hover:bg-white/10 text-white rounded-full font-bold text-lg transition-all flex items-center justify-center">
              <Play className="mr-2 w-5 h-5 fill-current" />
              Book a Demo
            </button>
          </motion.div>
        </div>

        {/* Hero Image/Graphic Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-20 relative"
        >
          <div className="glass rounded-2xl p-4 md:p-8 aspect-[16/9] max-w-5xl mx-auto overflow-hidden shadow-2xl">
            <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl flex items-center justify-center border border-white/5">
              <div className="text-center p-8">
                <div className="w-20 h-20 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-pulse">
                  <div className="w-10 h-10 bg-primary rounded-xl" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Modern Dashboard Interface</h3>
                <p className="text-foreground/40">Real-time analytics and insights at your fingertips</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
