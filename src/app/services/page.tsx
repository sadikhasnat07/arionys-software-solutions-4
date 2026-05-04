import { Code2, Smartphone, Cpu, Layers, CheckCircle2 } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Explore our premium software solutions including Web Development, Mobile Apps, and Business Automation.",
};

const services = [
  {
    id: "web-dev",
    title: "Web Development",
    description: "Build high-end, responsive websites with the latest technologies.",
    icon: Code2,
    benefits: [
      "SEO-optimized for maximum visibility",
      "Fast loading speeds and performance",
      "Responsive design for all devices",
      "Custom UI/UX that reflects your brand",
    ],
    features: ["Next.js & React", "Tailwind CSS", "CMS Integration", "E-commerce Solutions"],
    useCases: ["Corporate Websites", "SaaS Platforms", "Digital Marketplaces"],
  },
  {
    id: "mobile-dev",
    title: "Mobile App Development",
    description: "Create seamless mobile experiences for iOS and Android.",
    icon: Smartphone,
    benefits: [
      "Native-like performance and feel",
      "Intuitive navigation and interface",
      "Push notifications and real-time updates",
      "Offline capabilities",
    ],
    features: ["React Native", "Flutter", "iOS & Android Support", "App Store Optimization"],
    useCases: ["Consumer Apps", "Internal Business Tools", "Social Networking"],
  },
  {
    id: "automation",
    title: "Business Automation",
    description: "Streamline your workflows and eliminate manual tasks.",
    icon: Cpu,
    benefits: [
      "Increased operational efficiency",
      "Reduced human error",
      "Scalable workflows",
      "Better resource allocation",
    ],
    features: ["Custom Scripting", "API Integrations", "Workflow Design", "Legacy System Updates"],
    useCases: ["Inventory Management", "CRM Automation", "Data Processing"],
  },
  {
    id: "custom-software",
    title: "Custom Software Solutions",
    description: "Bespoke software tailored to your specific business needs.",
    icon: Layers,
    benefits: [
      "Fully customized to your requirements",
      "Scalable architecture",
      "Seamless integration with existing tools",
      "Dedicated support and maintenance",
    ],
    features: ["Cloud Infrastructure", "Database Management", "Security Audits", "Microservices"],
    useCases: ["Enterprise Portals", "Custom ERP Systems", "Bespoke Dashboards"],
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <h1 className="text-5xl font-bold mb-8">Our Services</h1>
          <p className="text-xl text-foreground/60 leading-relaxed">
            We provide comprehensive software solutions designed to help your
            business thrive in the digital age. Our expert team combines
            technical excellence with strategic thinking.
          </p>
        </div>

        <div className="space-y-32">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`flex flex-col lg:flex-row items-center gap-16 ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className="flex-1 w-full">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-4xl font-bold mb-6">{service.title}</h2>
                <p className="text-xl text-foreground/60 mb-8 leading-relaxed">
                  {service.description}
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {service.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-1" />
                      <span className="text-foreground/80">{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  {service.features.map((feature, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 glass rounded-full text-sm font-medium border border-white/5"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex-1 w-full">
                <div className="aspect-square glass rounded-3xl p-12 border border-white/10 flex items-center justify-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-premium opacity-5 group-hover:opacity-10 transition-opacity" />
                  <service.icon className="w-40 h-40 text-primary/20 group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute bottom-8 left-8 right-8">
                    <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-2">Use Cases</p>
                    <p className="text-lg font-medium text-foreground/60">
                      {service.useCases.join(" • ")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
