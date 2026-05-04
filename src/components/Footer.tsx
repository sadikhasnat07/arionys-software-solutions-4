import Link from "next/link";
import { Twitter, Linkedin, Github, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-white/10 pt-20 pb-10">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Company Info */}
        <div className="space-y-6">
          <Link href="/" className="text-2xl font-bold gradient-text">
            Arioyns
          </Link>
          <p className="text-foreground/60 leading-relaxed">
            Innovative Software Solutions for Modern Businesses. We build premium
            digital experiences that drive growth.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="p-2 glass rounded-full hover:text-primary transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 glass rounded-full hover:text-primary transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 glass rounded-full hover:text-primary transition-colors">
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
          <ul className="space-y-4">
            <li><Link href="/services" className="text-foreground/60 hover:text-primary transition-colors">Services</Link></li>
            <li><Link href="/about" className="text-foreground/60 hover:text-primary transition-colors">About Us</Link></li>
            <li><Link href="/portfolio" className="text-foreground/60 hover:text-primary transition-colors">Portfolio</Link></li>
            <li><Link href="/why-choose-us" className="text-foreground/60 hover:text-primary transition-colors">Why Choose Us</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-lg font-semibold mb-6">Services</h4>
          <ul className="space-y-4">
            <li><Link href="/services" className="text-foreground/60 hover:text-primary transition-colors">Web Development</Link></li>
            <li><Link href="/services" className="text-foreground/60 hover:text-primary transition-colors">Mobile Apps</Link></li>
            <li><Link href="/services" className="text-foreground/60 hover:text-primary transition-colors">Business Automation</Link></li>
            <li><Link href="/services" className="text-foreground/60 hover:text-primary transition-colors">Custom Software</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
          <div className="flex items-center space-x-3 text-foreground/60">
            <Mail className="w-5 h-5 text-primary" />
            <span>hello@arioyns.com</span>
          </div>
          <div className="flex items-center space-x-3 text-foreground/60">
            <Phone className="w-5 h-5 text-primary" />
            <span>+1 (555) 123-4567</span>
          </div>
          <div className="flex items-center space-x-3 text-foreground/60">
            <MapPin className="w-5 h-5 text-primary" />
            <span>Silicon Valley, CA</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 mt-20 pt-8 border-t border-white/5 text-center text-foreground/40 text-sm">
        <p>&copy; {currentYear} Arioyns. All rights reserved.</p>
      </div>
    </footer>
  );
}
