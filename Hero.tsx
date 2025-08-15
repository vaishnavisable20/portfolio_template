import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import vaishnaviPortrait from '@/assets/vaishnavi-portrait.jpg';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="container mx-auto px-4 py-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left space-y-6 animate-slide-in-left">
            <div className="space-y-2">
              <h2 className="text-lg md:text-xl text-primary font-medium">
                Hello, I'm
              </h2>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold">
                <span className="hero-text">Vaishnavi</span>
                <br />
                <span className="text-foreground">Ajay Sable</span>
              </h1>
              <h3 className="text-xl md:text-2xl text-muted-foreground font-light">
                Aspiring Full Stack Developer
              </h3>
            </div>
            
            <p className="text-lg text-muted-foreground max-w-2xl text-balance">
              Turning ideas into functional, user-friendly web experiences. 
              Passionate about learning and developing new skills in web development.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                size="lg" 
                onClick={() => scrollToSection('portfolio')}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-8 py-3"
              >
                View My Work
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                onClick={() => scrollToSection('contact')}
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3"
              >
                Contact Me
              </Button>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex-1 flex justify-center lg:justify-end animate-slide-in-right">
            <div className="relative">
              <div className="w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-primary/20 shadow-glow">
                <img 
                  src={vaishnaviPortrait} 
                  alt="Vaishnavi Sable - Professional Portrait" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 rounded-full bg-gradient-accent opacity-10 animate-pulse-glow"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-float">
        <button 
          onClick={() => scrollToSection('about')}
          className="flex flex-col items-center text-muted-foreground hover:text-primary transition-colors"
        >
          <span className="text-sm mb-2">Scroll Down</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </button>
      </div>
    </section>
  );
};

export default Hero;