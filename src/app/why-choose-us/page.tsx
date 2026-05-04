import { ShieldCheck, Zap, Globe, HeartHandshake, Award, Clock } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Why Choose Us",
  description: "Discover the Arioyns advantage and why leading companies trust us with their digital transformation.",
};

const reasons = [
  {
    title: "Premium Quality",
    description: "We don't just write code; we craft digital experiences with precision and care.",
    icon: Award,
  },
  {
    title: "Lightning Fast",
    description: "Performance is our priority. Our applications are optimized for speed and efficiency.",
    icon: Zap,
  },
  {
    title: "Enterprise Security",
    description: "We implement industry-standard security protocols to keep your data safe.",
    icon: ShieldCheck,
  },
  {
    title: "Global Reach",
    description: "Our solutions are built to scale and serve clients across the globe.",
    icon: Globe,
  },
  {
    title: "Client-Centric",
    description: "We work closely with you to ensure your vision is perfectly realized.",
    icon: HeartHandshake,
  },
  {
    title: "On-Time Delivery",
    description: "We value your time and pride ourselves on meeting every deadline.",
    icon: Clock,
  },
];

export default function WhyChooseUsPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <h1 className="text-5xl font-bold mb-8">Why Choose Arioyns?</h1>
          <p className="text-xl text-foreground/60 leading-relaxed">
            We combine technical expertise with a deep understanding of business
            needs to deliver software that truly makes a difference. Here's why
            leading companies trust us with their digital future.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-32">
          {reasons.map((reason, index) => (
            <div key={index} className="p-10 glass rounded-3xl border border-white/5 hover:border-primary/20 transition-all duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8">
                <reason.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{reason.title}</h3>
              <p className="text-lg text-foreground/60 leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        {/* Competitive Advantage Section */}
        <div className="glass rounded-[3rem] p-12 md:p-20 border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[120px] rounded-full -mr-48 -mt-48" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8">The Arioyns Advantage</h2>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 glass rounded-full flex items-center justify-center shrink-0 border border-primary/20">
                    <span className="text-primary font-bold">01</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Modern Tech Stack</h4>
                    <p className="text-foreground/60">We use the latest tools like Next.js, React, and Go to build future-proof software.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 glass rounded-full flex items-center justify-center shrink-0 border border-primary/20">
                    <span className="text-primary font-bold">02</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Design-First Approach</h4>
                    <p className="text-foreground/60">Every project starts with a focus on UX/UI, ensuring a premium user experience.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 glass rounded-full flex items-center justify-center shrink-0 border border-primary/20">
                    <span className="text-primary font-bold">03</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Scalable Architecture</h4>
                    <p className="text-foreground/60">Our code is built to grow with your business, from MVP to enterprise scale.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="aspect-square glass rounded-3xl p-8 border border-white/5 flex items-center justify-center">
              <div className="text-center">
                <div className="text-7xl font-bold gradient-text mb-4">100%</div>
                <p className="text-xl font-medium text-foreground/60 uppercase tracking-widest">Commitment to Success</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
