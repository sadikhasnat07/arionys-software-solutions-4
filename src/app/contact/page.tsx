"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, Twitter, Linkedin, Github, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Mock submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-primary uppercase glass rounded-full">
            Connect With Us
          </span>
          <h1 className="text-5xl md:text-7xl font-bold mb-8">Let's Build Your <br /><span className="gradient-text">Next Big Idea</span></h1>
          <p className="text-xl text-foreground/60 leading-relaxed max-w-2xl mx-auto">
            Have a project in mind? We'd love to hear from you. Our team is ready 
            to discuss how we can turn your vision into reality.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Contact Information */}
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-bold mb-8">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-center space-x-6 p-8 glass rounded-3xl border border-white/5 group hover:border-primary/20 transition-all">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                    <Mail className="w-7 h-7 text-primary group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-foreground/40 uppercase tracking-widest font-bold mb-1">Email Us</p>
                    <p className="text-xl font-medium">hello@arioyns.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-6 p-8 glass rounded-3xl border border-white/5 group hover:border-primary/20 transition-all">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                    <Phone className="w-7 h-7 text-primary group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-foreground/40 uppercase tracking-widest font-bold mb-1">Call Us</p>
                    <p className="text-xl font-medium">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center space-x-6 p-8 glass rounded-3xl border border-white/5 group hover:border-primary/20 transition-all">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                    <MapPin className="w-7 h-7 text-primary group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-foreground/40 uppercase tracking-widest font-bold mb-1">Visit Us</p>
                    <p className="text-xl font-medium">Silicon Valley, CA</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-6">Follow Our Journey</h3>
              <div className="flex space-x-4">
                <a href="#" className="p-5 glass rounded-2xl hover:text-primary transition-colors border border-white/5 hover:border-primary/20">
                  <Twitter className="w-6 h-6" />
                </a>
                <a href="#" className="p-5 glass rounded-2xl hover:text-primary transition-colors border border-white/5 hover:border-primary/20">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href="#" className="p-5 glass rounded-2xl hover:text-primary transition-colors border border-white/5 hover:border-primary/20">
                  <Github className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass p-10 md:p-12 rounded-[3rem] border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 blur-[100px] rounded-full -mr-40 -mt-40" />
            
            {isSubmitted ? (
              <div className="relative z-10 text-center py-20">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle2 className="w-10 h-10 text-primary" />
                </div>
                <h2 className="text-3xl font-bold mb-4">Message Sent!</h2>
                <p className="text-xl text-foreground/60 mb-10">
                  Thank you for reaching out. Our team will get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-8 py-3 bg-white/5 hover:bg-white/10 text-white rounded-full font-bold transition-all"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground/60 ml-1 uppercase tracking-wider">First Name</label>
                    <input
                      required
                      type="text"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-primary/50 transition-all"
                      placeholder="John"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground/60 ml-1 uppercase tracking-wider">Last Name</label>
                    <input
                      required
                      type="text"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-primary/50 transition-all"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground/60 ml-1 uppercase tracking-wider">Email Address</label>
                  <input
                    required
                    type="email"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-primary/50 transition-all"
                    placeholder="john@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground/60 ml-1 uppercase tracking-wider">Service of Interest</label>
                  <div className="relative">
                    <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-primary/50 transition-all appearance-none cursor-pointer">
                      <option className="bg-[#0f172a]">Web Development</option>
                      <option className="bg-[#0f172a]">Mobile App Development</option>
                      <option className="bg-[#0f172a]">Business Automation</option>
                      <option className="bg-[#0f172a]">Custom Software</option>
                    </select>
                    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                      <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground/60 ml-1 uppercase tracking-wider">Your Message</label>
                  <textarea
                    required
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-primary/50 transition-all resize-none"
                    placeholder="Tell us about your goals..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-5 bg-primary hover:bg-primary-dark text-white rounded-2xl font-bold text-xl transition-all shadow-2xl shadow-primary/20 flex items-center justify-center group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                  {!isSubmitting && <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
