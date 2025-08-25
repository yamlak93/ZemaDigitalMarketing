
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, Zap, Sparkles } from "lucide-react";

const HeroSection = () => {
  const scrollToPortfolio = () => {
    const portfolioSection = document.getElementById('portfolio');
    if (portfolioSection) {
      portfolioSection.scrollIntoView({ behavior: 'smooth' });
    }
  };
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 hero-gradient opacity-90" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full floating-animation" />
        <div className="absolute top-40 right-20 w-16 h-16 bg-white/5 rounded-full floating-animation" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-32 left-1/4 w-12 h-12 bg-white/10 rounded-full floating-animation" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-20 right-1/3 w-24 h-24 bg-white/5 rounded-full floating-animation" style={{ animationDelay: '0.5s' }} />
      </div>

      {/* Organization Name - Below Nav */}
      <div className="container mx-auto px-4 relative z-10 pt-24 pb-8">
        <div className="text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold font-space-grotesk text-white animate-fade-in">
            Zema Digital Marketing
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 relative z-10 flex-1 flex items-center justify-center">
        <div className="max-w-4xl mx-auto text-center text-white">
          {/* Main Headline */}
          <h2 className="text-5xl md:text-7xl font-bold font-space-grotesk mb-6 leading-tight">
            Professional Digital
            <span className="block">
              <span className="text-accent">Marketing</span> Solutions
            </span>
          </h2>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
            Zema Digital Marketing helps businesses thrive in the digital world through strategic social media marketing, 
            content creation, and TikTok expertise that drives real engagement.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="glass-card rounded-2xl p-6 bg-white/10 backdrop-blur-sm border border-white/20">
              <div className="flex items-center justify-center gap-2 mb-2">
                <TrendingUp className="w-6 h-6 text-accent" />
                <span className="text-2xl font-bold text-white">G-Power & Five Star Elevator</span>
              </div>
              <p className="text-white/80">TikTok Marketing Success</p>
            </div>
            <div className="glass-card rounded-2xl p-6 bg-white/10 backdrop-blur-sm border border-white/20">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Zap className="w-6 h-6 text-accent" />
                <span className="text-2xl font-bold text-white">100K+</span>
              </div>
              <p className="text-white/80">Engagements Driven</p>
            </div>
            <div className="glass-card rounded-2xl p-6 bg-white/10 backdrop-blur-sm border border-white/20">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Sparkles className="w-6 h-6 text-accent" />
                <span className="text-2xl font-bold text-white">Years</span>
              </div>
              <p className="text-white/80">Experience</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="glow-button text-lg px-8 py-6 rounded-xl" onClick={scrollToContact}>
              Let's Grow Your Brand
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="text-lg px-8 py-6 rounded-xl bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm"
              onClick={scrollToPortfolio}
            >
              View My Work
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/80 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
