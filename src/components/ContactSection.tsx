import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm, ValidationError } from '@formspree/react';
import {
  Mail,
  MessageSquare,
  MapPin,
  Send,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// Correct import for brand icons
import {
  faInstagram,
  faTiktok,
  faTelegram,
} from '@fortawesome/free-brands-svg-icons';
// Correct import for the envelope icon
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';

const ContactSection = () => {
  const [state, handleSubmit] = useForm("xeozbeza");

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      content: "hemenasu@gmail.com",
      action: "mailto:hemenasu@gmail.com"
    },
    {
      icon: MessageSquare,
      title: "Telegram",
      content: "@Nanishop2119",
      action: "https://t.me/Nanishop2119"
    },
    {
      icon: MapPin,
      title: "Location",
      content: "Addis Ababa",
      action: null
    },
    {
      icon: Clock,
      title: "Response Time",
      content: "24 hours",
      action: null
    }
  ];

  const services = [
    "Social Media Management",
    "TikTok Marketing",
    "Content Creation",
    "Website Development",
    "Digital Strategy",
    "Other"
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 text-sm font-medium">
              Get In Touch
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-6">
              Ready to Grow Your
              <span className="text-gradient block">Digital Presence?</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Let's discuss how Zema Digital Marketing can help your brand achieve remarkable growth through
              strategic digital marketing and engaging content.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="service-card bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
              {state.succeeded ? (
                <div className="text-center py-12">
                  <CheckCircle2 className="w-16 h-16 text-success mx-auto mb-4" />
                  <h3 className="text-2xl font-bold font-space-grotesk mb-4">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-muted-foreground">
                    Thank you for your interest. Zema Digital Marketing will get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <>
                  <h3 className="text-2xl font-bold font-space-grotesk mb-6">
                    Let's Start the Conversation
                  </h3>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Name *</label>
                        <Input
                          name="name"
                          placeholder="Your full name"
                          required
                          className="bg-background/50"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Email *</label>
                        <Input
                          name="email"
                          type="email"
                          placeholder="your@email.com"
                          required
                          className="bg-background/50"
                        />
                        <ValidationError
                          prefix="Email"
                          field="email"
                          errors={state.errors}
                          className="text-destructive text-sm mt-1"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Company</label>
                        <Input
                          name="company"
                          placeholder="Your company name"
                          className="bg-background/50"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Service Interest</label>
                        <select
                          name="service"
                          className="w-full h-10 px-3 rounded-md border border-input bg-background/50 text-sm"
                        >
                          <option value="">Select a service</option>
                          {services.map((service, index) => (
                            <option key={index} value={service}>{service}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Message *</label>
                      <Textarea
                        name="message"
                        placeholder="Tell me about your project and goals..."
                        rows={5}
                        required
                        className="bg-background/50"
                      />
                      <ValidationError
                        prefix="Message"
                        field="message"
                        errors={state.errors}
                        className="text-destructive text-sm mt-1"
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full glow-button"
                      disabled={state.submitting}
                    >
                      {state.submitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="ml-2 w-4 h-4" />
                        </>
                      )}
                    </Button>
                  </form>
                </>
              )}
            </Card>

            {/* Contact Info */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold font-space-grotesk mb-6">
                Get in Touch Directly
              </h3>

              <div className="grid gap-4">
                {contactInfo.map((info, index) => (
                  <Card key={index} className="p-6 service-card bg-muted/30">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                        <info.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">{info.title}</h4>
                        {info.action ? (
                          <a
                            href={info.action}
                            className="text-primary hover:text-primary/80 transition-colors"
                          >
                            {info.content}
                          </a>
                        ) : (
                          <p className="text-muted-foreground">{info.content}</p>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Why Choose Me */}
              <Card className="p-6 service-card bg-gradient-to-br from-success/5 to-primary/5 border-success/20">
                <h4 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  Why Choose Zema Digital Marketing?
                </h4>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    <span>Proven TikTok marketing expertise</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    <span>Data-driven strategies that deliver results</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    <span>Quick response time (within 24 hours)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    <span>Hands-on experience with real campaigns</span>
                  </li>
                </ul>
              </Card>

              {/* Social Links */}
              {/* Social Links */}
<Card className="p-6 service-card">
  <h4 className="text-lg font-bold mb-4">Follow My Work</h4>
  <div className="flex gap-4">
    <a
      href="https://www.tiktok.com/@zema_digital_marketing?_t=ZM-8zALsiFOl2U&_r=1"
      target="_blank"
      rel="noopener noreferrer"
    >
      <Button variant="outline" size="icon" className="hover:bg-primary hover:text-white">
        <FontAwesomeIcon icon={faTiktok} className="w-4 h-4" />
      </Button>
    </a>

    <a
      href="mailto:hemenasu@gmail.com"
      target="_blank"
      rel="noopener noreferrer"
    >
      <Button variant="outline" size="icon" className="hover:bg-primary hover:text-white">
        <FontAwesomeIcon icon={faEnvelope} className="w-4 h-4" />
      </Button>
    </a>

    <a
      href="https://t.me/Nanishop2119"
      target="_blank"
      rel="noopener noreferrer"
    >
      <Button variant="outline" size="icon" className="hover:bg-primary hover:text-white">
        <FontAwesomeIcon icon={faTelegram} className="w-4 h-4" />
      </Button>
    </a>
  </div>
</Card>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;