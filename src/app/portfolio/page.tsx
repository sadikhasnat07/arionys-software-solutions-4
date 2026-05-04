import { ExternalLink, Github } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Browse our showcase of high-end digital products and successful software projects.",
};

const projects = [
  {
    title: "EcoTrack SaaS",
    description: "A comprehensive carbon footprint tracking platform for enterprises.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    tech: ["Next.js", "Tailwind CSS", "Prisma", "PostgreSQL"],
    link: "#",
  },
  {
    title: "Nova Mobile Banking",
    description: "Modern mobile banking experience with real-time transaction tracking.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop",
    tech: ["React Native", "Firebase", "Stripe API"],
    link: "#",
  },
  {
    title: "AutoStream CRM",
    description: "Automated customer relationship management system for real estate agencies.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
    tech: ["Python", "Django", "React", "AWS"],
    link: "#",
  },
  {
    title: "Lumina E-commerce",
    description: "Premium e-commerce platform with AI-powered product recommendations.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=800&auto=format&fit=crop",
    tech: ["Next.js", "Shopify API", "Framer Motion"],
    link: "#",
  },
  {
    title: "SecurePay Gateway",
    description: "High-security payment processing gateway with fraud detection.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800&auto=format&fit=crop",
    tech: ["Go", "Kubernetes", "Redis", "Docker"],
    link: "#",
  },
  {
    title: "Vivid Analytics",
    description: "Real-time data visualization dashboard for marketing teams.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    tech: ["Vue.js", "D3.js", "GraphQL"],
    link: "#",
  },
];

export default function PortfolioPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <h1 className="text-5xl font-bold mb-8">Our Portfolio</h1>
          <p className="text-xl text-foreground/60 leading-relaxed">
            A showcase of our best work. From startups to enterprises, we've
            helped diverse clients build impactful digital products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group glass rounded-3xl overflow-hidden border border-white/5 hover:border-primary/30 transition-all duration-300"
            >
              <div className="aspect-video relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4">
                  <a href="#" className="p-3 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-colors">
                    <ExternalLink className="w-6 h-6 text-white" />
                  </a>
                  <a href="#" className="p-3 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-colors">
                    <Github className="w-6 h-6 text-white" />
                  </a>
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-foreground/60 mb-6 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-white/5 rounded-full text-xs font-medium text-foreground/40 border border-white/5"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
