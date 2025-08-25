
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { 
  MessageSquare, 
  Video, 
  Globe, 
  TrendingUp, 
  Zap, 
  Target,
  ArrowRight,
  CheckCircle
} from "lucide-react";

const ServicesSection = () => {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const services = [
    {
      icon: MessageSquare,
      title: "Social Media Management",
      description: "Complete social media strategy, content planning, and community management across all platforms.",
      features: ["Content Strategy", "Daily Posting", "Community Engagement", "Performance Analytics"],
      color: "primary",
      gradient: "from-primary/10 to-secondary/10",
      modalContent: {
        title: "Social Media Management",
        description: "Comprehensive social media management that drives engagement and builds lasting relationships with your audience.",
        details: "Social Media Management involves creating, scheduling, analyzing, and engaging with content posted on social media platforms like Facebook, Instagram, Twitter, LinkedIn, and TikTok. It includes developing a content strategy that aligns with your brand voice, responding to comments and messages, monitoring brand mentions, and analyzing performance metrics to optimize future content. The goal is to build a strong online presence, increase brand awareness, and foster meaningful connections with your target audience.",
        benefits: [
          "Consistent brand presence across all platforms",
          "Increased engagement and follower growth",
          "Better customer relationships through active communication",
          "Data-driven content optimization",
          "Time-saving automated scheduling and management"
        ]
      }
    },
    {
      icon: Video,
      title: "Content Creation",
      description: "Eye-catching visuals, engaging videos, and compelling copy that converts followers into customers.",
      features: ["Video Production", "Graphic Design", "Copywriting", "Brand Storytelling"],
      color: "secondary",
      gradient: "from-secondary/10 to-accent/10",
      modalContent: {
        title: "Content Creation",
        description: "Professional content creation that tells your brand story and captivates your audience.",
        details: "Content Creation encompasses the development of various digital materials including videos, graphics, written content, and interactive media. This involves understanding your target audience, crafting compelling narratives, designing visually appealing graphics, producing high-quality videos, and writing engaging copy that resonates with your brand voice. The content is optimized for different platforms and designed to drive engagement, build brand awareness, and ultimately convert viewers into customers.",
        benefits: [
          "Professional, high-quality visual content",
          "Consistent brand storytelling across all materials",
          "Platform-optimized content for maximum reach",
          "Increased engagement rates and conversions",
          "Time-efficient content production workflow"
        ]
      }
    },
    {
      icon: Globe,
      title: "Website Development",
      description: "Modern, responsive websites that showcase your brand and drive conversions with seamless user experience.",
      features: ["Responsive Design", "SEO Optimization", "Fast Loading", "Mobile-First"],
      color: "accent",
      gradient: "from-accent/10 to-primary/10",
      modalContent: {
        title: "Website Development",
        description: "Custom website development that combines stunning design with powerful functionality.",
        details: "Website Development involves creating modern, responsive, and user-friendly websites that serve as the digital foundation for your business. This includes front-end design, back-end functionality, mobile optimization, search engine optimization (SEO), performance optimization, and ongoing maintenance. The websites are built with the latest technologies to ensure fast loading times, seamless user experience, and strong search engine visibility to help your business grow online.",
        benefits: [
          "Professional online presence that builds credibility",
          "Mobile-responsive design for all devices",
          "SEO optimization for better search rankings",
          "Fast loading speeds for better user experience",
          "Scalable architecture that grows with your business"
        ]
      }
    },
    {
      icon: TrendingUp,
      title: "Digital Marketing Strategy",
      description: "Data-driven marketing strategies that increase brand awareness, engagement, and drive measurable results.",
      features: ["Market Analysis", "Campaign Planning", "ROI Tracking", "Growth Optimization"],
      color: "success",
      gradient: "from-success/10 to-primary/10",
      modalContent: {
        title: "Digital Marketing Strategy",
        description: "Comprehensive digital marketing strategies that deliver measurable results and sustainable growth.",
        details: "Digital Marketing Strategy involves developing a comprehensive plan to reach your target audience through various digital channels. This includes market research, competitor analysis, audience segmentation, campaign planning, content strategy, paid advertising management, email marketing, and performance tracking. The strategy is data-driven and focuses on maximizing ROI while building long-term brand value and customer relationships.",
        benefits: [
          "Clear roadmap for digital growth and expansion",
          "Data-driven decisions based on real performance metrics",
          "Optimized budget allocation across marketing channels",
          "Improved customer acquisition and retention rates",
          "Scalable strategies that adapt to market changes"
        ]
      }
    }
  ];

  const getIconColor = (color: string) => {
    switch(color) {
      case 'primary': return 'text-primary';
      case 'secondary': return 'text-secondary';
      case 'accent': return 'text-accent';
      case 'success': return 'text-success';
      default: return 'text-primary';
    }
  };

  const getBgColor = (color: string) => {
    switch(color) {
      case 'primary': return 'bg-primary';
      case 'secondary': return 'bg-secondary';
      case 'accent': return 'bg-accent';
      case 'success': return 'bg-success';
      default: return 'bg-primary';
    }
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 text-sm font-medium">
              What I Do
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-6">
              Services That Drive
              <span className="text-gradient block">Real Results</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From TikTok campaigns to complete digital transformations, I provide comprehensive 
              solutions that help your brand thrive in the digital landscape.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {services.map((service, index) => (
              <Card 
                key={index} 
                className={`service-card bg-gradient-to-br ${service.gradient} border-${service.color}/20 hover:border-${service.color}/40`}
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className={`w-14 h-14 ${getBgColor(service.color)} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-space-grotesk mb-2">{service.title}</h3>
                    <p className="text-muted-foreground">{service.description}</p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      <CheckCircle className={`w-5 h-5 ${getIconColor(service.color)}`} />
                      <span className="text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  variant="outline" 
                  className="w-full group"
                  onClick={() => setSelectedService(service.title)}
                >
                  Learn More
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Card>
            ))}
          </div>

          {/* Special TikTok Section */}
          <Card className="service-card bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5 border-primary/20 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-2xl flex items-center justify-center mb-6">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold font-space-grotesk mb-4">
                TikTok Marketing Specialist
              </h3>
              <p className="text-lg text-muted-foreground mb-6 max-w-2xl">
                With proven experience at G-Power Ethiopia & Five Star Elevator, I specialize in creating TikTok content that goes viral 
                and converts viewers into customers. Let me help your brand dominate TikTok.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <div className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" />
                  <span className="font-medium">Viral Content Strategy</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-secondary" />
                  <span className="font-medium">Engagement Optimization</span>
                </div>
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-accent" />
                  <span className="font-medium">Community Building</span>
                </div>
              </div>
              <Button size="lg" className="glow-button">
                Dominate TikTok With Me
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* Service Details Modal */}
      <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          {selectedService && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold font-space-grotesk">
                  {services.find(s => s.title === selectedService)?.modalContent.title}
                </DialogTitle>
                <DialogDescription className="text-lg">
                  {services.find(s => s.title === selectedService)?.modalContent.description}
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-semibold mb-3">What It Includes</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {services.find(s => s.title === selectedService)?.modalContent.details}
                  </p>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold mb-3">Key Benefits</h4>
                  <ul className="space-y-2">
                    {services.find(s => s.title === selectedService)?.modalContent.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default ServicesSection;
