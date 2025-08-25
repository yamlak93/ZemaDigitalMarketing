
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp, 
  Users, 
  Heart, 
  Share2,
  PlayCircle,
  BarChart3
} from "lucide-react";

const PortfolioSection = () => {
  const projects = [
    {
      title: "G-Power Ethiopia & Five Star Elevator TikTok Campaign",
      description: "Led a comprehensive TikTok marketing strategy that increased brand awareness and engagement for G-Power Ethiopia & Five Star Elevator through viral content creation and community management.",
      metrics: [
        { icon: Users, label: "Followers Growth", value: "150K+" },
        { icon: Heart, label: "Total Likes", value: "2.5M+" },
        { icon: Share2, label: "Shares", value: "180K+" },
        { icon: TrendingUp, label: "Engagement Rate", value: "12.8%" }
      ],
      tags: ["TikTok Marketing", "Content Strategy", "Community Management"],
      featured: true
    },
    {
      title: "Viral Content Series",
      description: "Created a series of educational and entertaining content that consistently achieved high engagement rates and helped establish G-Power & Five Star Elevator as thought leaders in their industry.",
      metrics: [
        { icon: PlayCircle, label: "Video Views", value: "5M+" },
        { icon: TrendingUp, label: "Average Views", value: "250K" },
        { icon: Users, label: "New Followers", value: "50K+" },
        { icon: BarChart3, label: "Reach Growth", value: "300%" }
      ],
      tags: ["Content Creation", "Video Production", "Brand Storytelling"],
      featured: false
    },
    {
      title: "Brand Engagement Strategy",
      description: "Developed and implemented a comprehensive social media strategy that transformed how G-Power Ethiopia & Five Star Elevator connects with their audience across multiple platforms.",
      metrics: [
        { icon: Users, label: "Community Size", value: "200K+" },
        { icon: Heart, label: "Monthly Engagement", value: "500K+" },
        { icon: Share2, label: "Brand Mentions", value: "15K+" },
        { icon: TrendingUp, label: "ROI Increase", value: "250%" }
      ],
      tags: ["Strategy Development", "Multi-Platform", "Analytics"],
      featured: false
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 text-sm font-medium">
              Portfolio & Experience
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold font-space-grotesk mb-6">
              Proven Results That
              <span className="text-gradient block">Speak for Themselves</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Here's how I've helped G-Power Ethiopia & Five Star Elevator and other brands achieve remarkable growth 
              through strategic digital marketing and TikTok expertise.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="space-y-8">
            {projects.map((project, index) => (
              <Card 
                key={index} 
                className={`service-card ${project.featured ? 'bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5 border-primary/20' : 'bg-background border-border'}`}
              >
                <div className="grid md:grid-cols-1 gap-8">
                  {/* Project Info */}
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-2xl font-bold font-space-grotesk mb-3">
                          {project.title}
                        </h3>
                        {project.featured && (
                          <Badge className="mb-3 bg-primary text-primary-foreground">
                            Featured Project
                          </Badge>
                        )}
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIndex) => (
                        <Badge key={tagIndex} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                </div>
              </Card>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 border border-primary/20">
              <h3 className="text-2xl font-bold font-space-grotesk mb-4">
                Ready to Achieve Similar Results?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Let's discuss how I can help your brand achieve the same level of growth and engagement 
                that I delivered for G-Power Ethiopia & Five Star Elevator.
              </p>
              <Button size="lg" className="glow-button">
                Start Your Success Story
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
