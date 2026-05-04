import { Users, Target, Lightbulb, Heart, Linkedin, Twitter } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Arioyns' mission, vision, and the expert team behind our innovative software solutions.",
};

const team = [
  {
    name: "Alex Arioyns",
    role: "Founder & CEO",
    bio: "Visionary leader with 15+ years of experience in enterprise software architecture.",
    image: "https://i.pravatar.cc/300?u=alex",
  },
  {
    name: "Elena Chen",
    role: "Chief Technology Officer",
    bio: "Former lead engineer at top Silicon Valley firms, specializing in AI and distributed systems.",
    image: "https://i.pravatar.cc/300?u=elena",
  },
  {
    name: "Marcus Rodriguez",
    role: "Head of Product Design",
    bio: "Award-winning designer focused on creating intuitive, high-end user experiences.",
    image: "https://i.pravatar.cc/300?u=marcus",
  },
];

const values = [
  {
    title: "Innovation",
    description: "We constantly push boundaries to find better solutions and stay ahead of the curve.",
    icon: Lightbulb,
  },
  {
    title: "Integrity",
    description: "Transparency and honesty are at the heart of our work and client relationships.",
    icon: Heart,
  },
  {
    title: "Excellence",
    description: "We strive for perfection in every line of code and every design pixel.",
    icon: Target,
  },
  {
    title: "Collaboration",
    description: "We work as an extension of your team, ensuring shared goals and mutual success.",
    icon: Users,
  },
];

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Story Section */}
        <div className="max-w-4xl mx-auto text-center mb-32">
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-primary uppercase glass rounded-full">
            Our Journey
          </span>
          <h1 className="text-5xl md:text-7xl font-bold mb-8">Crafting the Future <br /><span className="gradient-text">of Software</span></h1>
          <p className="text-xl text-foreground/60 leading-relaxed">
            Founded in 2020, Arioyns began with a simple mission: to help
            businesses navigate the complex digital landscape with elegant,
            innovative software. We believe that technology should be an enabler, 
            not a barrier.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
          <div className="p-12 glass rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/10 blur-[100px] rounded-full group-hover:bg-primary/20 transition-colors" />
            <h2 className="text-3xl font-bold mb-6 gradient-text">Our Mission</h2>
            <p className="text-lg text-foreground/70 leading-relaxed">
              To empower modern businesses by providing high-end, scalable software
              solutions that drive efficiency and innovation. We aim to be the
              strategic partner that turns digital challenges into competitive
              advantages.
            </p>
          </div>
          <div className="p-12 glass rounded-[2.5rem] border border-white/5 relative overflow-hidden group">
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-secondary/10 blur-[100px] rounded-full group-hover:bg-secondary/20 transition-colors" />
            <h2 className="text-3xl font-bold mb-6 gradient-text">Our Vision</h2>
            <p className="text-lg text-foreground/70 leading-relaxed">
              To be the global leader in digital transformation, known for our
              commitment to quality, creativity, and the success of our clients.
              We envision a future where technology seamlessly enables every
              business to reach its full potential.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Core Values</h2>
            <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
              The principles that guide our work and define our culture.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="p-10 glass rounded-3xl text-center border border-white/5 hover:border-primary/20 transition-all duration-300">
                <div className="w-20 h-20 bg-primary/10 rounded-[2rem] flex items-center justify-center mx-auto mb-8">
                  <value.icon className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                <p className="text-foreground/60 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Meet the Visionaries</h2>
            <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
              Our leadership team brings together decades of expertise in technology and design.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {team.map((member, index) => (
              <div key={index} className="group">
                <div className="relative aspect-square glass rounded-[3rem] overflow-hidden mb-8 border border-white/5">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-8 space-x-4">
                    <a href="#" className="p-3 glass rounded-full hover:text-primary transition-colors">
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a href="#" className="p-3 glass rounded-full hover:text-primary transition-colors">
                      <Twitter className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                <h3 className="text-3xl font-bold mb-2">{member.name}</h3>
                <p className="text-primary font-semibold text-lg mb-4">{member.role}</p>
                <p className="text-foreground/60 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
