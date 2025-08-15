import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Github, Globe } from 'lucide-react';

const Portfolio = () => {
  const projects = [
    {
      title: "Pizza Hut Clone",
      description: "A visually engaging replica website created with HTML, CSS, and JavaScript to simulate a real-world restaurant interface. Features responsive design, interactive menu, and smooth user experience.",
      image: "/api/placeholder/400/250",
      technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
      liveDemo: "#",
      github: "#",
      category: "Web Application"
    },
    {
      title: "Basic College Web Page",
      description: "A simple, clean HTML-only project showcasing academic institution details. Demonstrates semantic HTML structure, accessibility features, and clean typography for educational content.",
      image: "/api/placeholder/400/250",
      technologies: ["HTML5", "CSS3", "Semantic Markup"],
      liveDemo: "#",
      github: "#",
      category: "Static Website"
    }
  ];

  return (
    <section id="portfolio" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My <span className="hero-text">Portfolio</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A showcase of my web development projects and learning journey
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {projects.map((project, index) => (
            <Card key={index} className="glass-card hover-lift group overflow-hidden">
              <div className="relative overflow-hidden">
                <div className="aspect-video bg-gradient-card flex items-center justify-center">
                  <Globe className="w-16 h-16 text-muted-foreground/50" />
                </div>
                <div className="absolute inset-0 bg-gradient-accent opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </div>
              
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                    <Badge variant="secondary" className="mt-2 text-xs">
                      {project.category}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge 
                      key={techIndex}
                      variant="outline"
                      className="text-xs border-primary/30 text-primary"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex gap-3 pt-2">
                  <Button 
                    size="sm" 
                    className="flex items-center gap-2"
                    onClick={() => window.open(project.liveDemo, '_blank')}
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    className="flex items-center gap-2"
                    onClick={() => window.open(project.github, '_blank')}
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Portfolio Note */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 rounded-full">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
            <span className="text-sm text-primary font-medium">
              More projects coming soon as I continue learning and building!
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;