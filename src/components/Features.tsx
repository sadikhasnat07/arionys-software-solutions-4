import { Code2, Smartphone, Cpu, Shield, Zap, BarChart3 } from "lucide-react";

const features = [
  {
    title: "Web Development",
    description: "High-performance, responsive websites built with modern technologies like React and Next.js.",
    icon: Code2,
  },
  {
    title: "Mobile Apps",
    description: "Native and cross-platform mobile applications that provide seamless user experiences.",
    icon: Smartphone,
  },
  {
    title: "Business Automation",
    description: "Streamline your workflows and increase efficiency with custom automation solutions.",
    icon: Cpu,
  },
  {
    title: "Data Security",
    description: "Enterprise-grade security measures to protect your data and user information.",
    icon: Shield,
  },
  {
    title: "Fast Performance",
    description: "Optimized for speed and performance to ensure the best possible user experience.",
    icon: Zap,
  },
  {
    title: "Advanced Analytics",
    description: "Gain valuable insights into your business with our custom analytics dashboards.",
    icon: BarChart3,
  },
];

export default function Features() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl font-bold mb-6">Built for the Next Generation</h2>
          <p className="text-xl text-foreground/60">
            Our solutions are designed to scale with your business and provide a
            premium experience for your users.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-8 glass rounded-2xl hover:bg-white/10 transition-all duration-300 group border border-white/5"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <feature.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-foreground/60 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
