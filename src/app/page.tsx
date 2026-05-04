import Hero from "../components/Hero";
import Features from "../components/Features";
import Stats from "../components/Stats";
import Testimonials from "../components/Testimonials";
import Link from "next/link";
import { ChevronRight, Code2, Smartphone, Cpu, Layers } from "lucide-react";

const highlightedServices = [
  {
    title: "Web Development",
    description: "Enterprise-grade web platforms built with Next.js and React for ultimate performance.",
    icon: Code2,
    color: "from-blue-500 to-cyan-400",
  },
  {
    title: "Mobile Solutions",
    description: "Seamless iOS and Android applications that provide a native-first user experience.",
    icon: Smartphone,
    color: "from-purple-500 to-pink-400",
  },
  {
    title: "AI & Automation",
    description: "Intelligent workflows and business process automation powered by custom AI solutions.",
    icon: Cpu,
    color: "from-orange-500 to-yellow-400",
  },
  {
    title: "Custom Software",
    description: "Bespoke software architecture tailored specifically to your unique business challenges.",
    icon: Layers,
    color: "from-emerald-500 to-teal-400",
  },
];

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      
      {/* Highlighted Services Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Expertise that drives <br /><span className="gradient-text">Innovation</span></h2>
              <p className="text-xl text-foreground/60 leading-relaxed">
                We don't just build software; we build the future of your business. 
                Our specialized teams deliver premium solutions across the digital spectrum.
              </p>
            </div>
            <Link href="/services" className="group flex items-center text-primary font-bold text-lg">
              View All Services
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlightedServices.map((service, index) => (
              <div key={index} className="group p-8 glass rounded-3xl border border-white/5 hover:border-primary/20 transition-all duration-500 hover:-translate-y-2">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} p-3.5 mb-8 shadow-lg shadow-primary/10`}>
                  <service.icon className="w-full h-full text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-foreground/60 leading-relaxed mb-6">
                  {service.description}
                </p>
                <Link href="/services" className="inline-flex items-center text-sm font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn More <ChevronRight className="ml-1 w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Features />
      
      {/* Transformation CTA */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="glass rounded-[3rem] p-12 md:p-20 text-center border border-white/10">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 max-w-4xl mx-auto leading-tight">
              Ready to transform your <br /><span className="gradient-text">digital presence?</span>
            </h2>
            <p className="text-xl text-foreground/70 mb-12 max-w-2xl mx-auto leading-relaxed">
              Join the ranks of industry leaders who have scaled their operations 
              with our premium software solutions.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                href="/contact"
                className="w-full sm:w-auto px-10 py-5 bg-primary hover:bg-primary-dark text-white rounded-full font-bold text-xl transition-all shadow-2xl shadow-primary/20 flex items-center justify-center group"
              >
                Start Your Project
                <ChevronRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/portfolio"
                className="w-full sm:w-auto px-10 py-5 glass hover:bg-white/10 text-white rounded-full font-bold text-xl transition-all"
              >
                View Our Work
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />
    </>
  );
}
