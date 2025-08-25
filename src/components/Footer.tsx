import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  Zap, 
  Mail, 
  MessageSquare, 
  MapPin,
  Heart,
  ExternalLink
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Contact", href: "#contact" }
  ];

  const services = [
    "Social Media Management",
    "TikTok Marketing",
    "Content Creation",
    "Website Development",
    "Digital Strategy"
  ];

  const contactInfo = [
    { icon: Mail, label: "hemenasu@gmail.com" },
    { icon: MessageSquare, label: "Telegram Available" },
    { icon: MapPin, label: "Addis Ababa, Ethiopia" }
  ];

  const scrollToSection = (href: string) => {
    const section = document.querySelector(href);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-muted/30 border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold font-space-grotesk">
                Digital<span className="text-primary">Marketer</span>
              </span>
            </div>
            <p className="text-muted-foreground">
              Helping businesses thrive in the digital world through strategic social media marketing, 
              content creation, and TikTok expertise.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index} className="text-muted-foreground text-sm">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">Get in Touch</h3>
            <ul className="space-y-3">
              {contactInfo.map((info, index) => (
                <li key={index} className="flex items-center gap-3">
                  <info.icon className="w-4 h-4 text-primary" />
                  <span className="text-muted-foreground text-sm">{info.label}</span>
                </li>
              ))}
            </ul>
            <Button 
              onClick={() => scrollToSection('#contact')}
              className="mt-4 w-full glow-button"
            >
              Start Your Project
              <ExternalLink className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>
            © {currentYear} Zema Digital. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;