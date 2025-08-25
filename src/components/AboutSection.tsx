
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { MapPin, Building, Award } from "lucide-react";

const AboutSection = () => {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 text-sm font-medium">
              About Me
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-6">
              Professional Digital Marketing
              <span className="text-gradient block">Agency</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Zema Digital Marketing specializes in connecting brands with their audiences 
              through authentic, engaging content that drives real results and measurable growth.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Story Content */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-4 font-space-grotesk">Our Expertise</h3>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Zema Digital Marketing was founded with expertise gained through successful campaigns 
                  for <span className="font-semibold text-foreground">G-Power Ethiopia & Five Star Elevator</span>. Specializing in TikTok marketing, 
                  we create content that not only entertains but converts viewers into engaged customers.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Through hands-on experience managing campaigns, analyzing engagement metrics, and building 
                  brand communities, we've developed a deep understanding of what makes digital marketing truly effective 
                  in today's fast-paced social media landscape.
                </p>
              </div>

              {/* Experience Highlights */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-4 rounded-lg bg-primary-muted">
                  <Building className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-semibold">G-Power Ethiopia & Five Star Elevator</p>
                    <p className="text-sm text-muted-foreground">Social Media Marketing</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-lg bg-secondary/10">
                  <Award className="w-5 h-5 text-secondary" />
                  <div>
                    <p className="font-semibold">TikTok Specialist</p>
                    <p className="text-sm text-muted-foreground">Content & Campaigns</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Experience Cards */}
            <div className="space-y-6">
              <Card className="p-6 service-card bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                    <Building className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">G-Power Ethiopia & Five Star Elevator Experience</h4>
                    <p className="text-muted-foreground mb-3">
                      Led TikTok marketing initiatives, driving brand awareness and customer engagement 
                      through strategic content planning and community management.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 service-card bg-gradient-to-br from-accent/5 to-primary/5 border-accent/20">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">TikTok Marketing Expertise</h4>
                    <p className="text-muted-foreground mb-3">
                      Specialized in creating viral content strategies, managing influencer partnerships, 
                      and optimizing campaigns for maximum reach and engagement.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary" className="text-xs">Viral Content</Badge>
                      <Badge variant="secondary" className="text-xs">Analytics</Badge>
                      <Badge variant="secondary" className="text-xs">Community Building</Badge>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Location */}
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-5 h-5" />
                <span>Based in Ethiopia, Serving Global Clients</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
