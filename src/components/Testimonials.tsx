import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Arioyns transformed our business with their custom software solutions. Their team is professional, innovative, and highly skilled.",
    author: "Sarah Johnson",
    role: "CEO at TechFlow",
    avatar: "https://i.pravatar.cc/150?u=sarah",
  },
  {
    quote: "The mobile app they built for us has seen incredible user growth. Their attention to detail and UX expertise is unmatched.",
    author: "Michael Chen",
    role: "Founder of Appify",
    avatar: "https://i.pravatar.cc/150?u=michael",
  },
  {
    quote: "We've seen a 40% increase in efficiency since implementing their business automation tools. Highly recommended!",
    author: "Elena Rodriguez",
    role: "COO at Global Logistics",
    avatar: "https://i.pravatar.cc/150?u=elena",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">What Our Clients Say</h2>
          <p className="text-foreground/60">Trusted by leading companies worldwide</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="p-8 glass rounded-2xl relative border border-white/5">
              <Quote className="w-10 h-10 text-primary/20 absolute top-8 right-8" />
              <p className="text-lg text-foreground/80 mb-8 italic leading-relaxed">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center space-x-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.author}
                  className="w-12 h-12 rounded-full border border-white/10"
                />
                <div>
                  <h4 className="font-bold">{testimonial.author}</h4>
                  <p className="text-sm text-foreground/50">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
