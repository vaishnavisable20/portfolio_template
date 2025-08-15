import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Globe, 
  Smartphone, 
  Palette, 
  Zap, 
  Users, 
  Heart 
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Responsive Web Design",
      description: "Creating visually appealing, mobile-friendly websites that work seamlessly across all devices and screen sizes.",
      features: [
        "Mobile-first approach",
        "Cross-browser compatibility",
        "Modern design principles",
        "Fast loading times"
      ]
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "UI/UX Design",
      description: "Designing intuitive user interfaces with focus on user experience, accessibility, and visual hierarchy.",
      features: [
        "User-centered design",
        "Wireframing & prototyping",
        "Visual design systems",
        "Usability testing"
      ]
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Interactive Development",
      description: "Adding dynamic functionality and smooth interactions to enhance user engagement and site performance.",
      features: [
        "JavaScript interactions",
        "Smooth animations",
        "Form validation",
        "Dynamic content"
      ]
    }
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 bg-card/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My <span className="hero-text">Services</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive web development services focused on creating exceptional user experiences
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card key={index} className="glass-card hover-lift group h-full">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 p-3 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 w-fit">
                  {service.icon}
                </div>
                <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm text-primary">Key Features:</h4>
                  <ul className="space-y-1">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-sm text-muted-foreground flex items-center gap-2">
                        <Heart className="w-3 h-3 text-accent fill-current" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Service Approach */}
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold">Collaborative Approach</h3>
              <p className="text-sm text-muted-foreground">
                Working closely with clients to understand their vision and requirements
              </p>
            </div>
            
            <div className="space-y-3">
              <div className="mx-auto w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                <Zap className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-semibold">Performance Focus</h3>
              <p className="text-sm text-muted-foreground">
                Optimizing for speed, accessibility, and search engine visibility
              </p>
            </div>
            
            <div className="space-y-3">
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Smartphone className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold">Modern Standards</h3>
              <p className="text-sm text-muted-foreground">
                Following current web standards and best practices for maintainable code
              </p>
            </div>
          </div>

          <div className="pt-8">
            <Button 
              size="lg" 
              onClick={scrollToContact}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3"
            >
              Start Your Project
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;