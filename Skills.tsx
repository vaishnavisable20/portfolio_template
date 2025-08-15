import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Code2, 
  Palette, 
  Smartphone, 
  Globe, 
  Accessibility, 
  Zap 
} from 'lucide-react';

const Skills = () => {
  const skills = [
    {
      category: "Frontend Technologies",
      icon: <Code2 className="w-6 h-6" />,
      items: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
      color: "primary"
    },
    {
      category: "Design & UX",
      icon: <Palette className="w-6 h-6" />,
      items: ["UX Best Practices", "Visual Design", "User Interface"],
      color: "accent"
    },
    {
      category: "Mobile & Responsive",
      icon: <Smartphone className="w-6 h-6" />,
      items: ["Mobile-First Design", "Cross-Browser Compatibility", "Responsive Layouts"],
      color: "primary"
    },
    {
      category: "Web Standards",
      icon: <Globe className="w-6 h-6" />,
      items: ["Semantic HTML", "Web Standards", "SEO Optimization"],
      color: "accent"
    },
    {
      category: "Accessibility",
      icon: <Accessibility className="w-6 h-6" />,
      items: ["WCAG Guidelines", "Screen Reader Support", "Keyboard Navigation"],
      color: "primary"
    },
    {
      category: "Performance",
      icon: <Zap className="w-6 h-6" />,
      items: ["Performance Optimization", "Fast Loading", "Code Efficiency"],
      color: "accent"
    }
  ];

  const skillLevels = [
    { skill: "HTML & CSS", level: 90 },
    { skill: "JavaScript", level: 75 },
    { skill: "Responsive Design", level: 85 },
    { skill: "UX/UI Design", level: 70 },
    { skill: "Web Performance", level: 65 },
    { skill: "Accessibility", level: 60 }
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My <span className="hero-text">Skills</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Technologies and expertise I bring to web development projects
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skills.map((skillGroup, index) => (
            <Card key={index} className="glass-card hover-lift group">
              <CardContent className="p-6">
                <div className={`flex items-center gap-3 mb-4 text-${skillGroup.color}`}>
                  {skillGroup.icon}
                  <h3 className="font-semibold text-lg">{skillGroup.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, skillIndex) => (
                    <Badge 
                      key={skillIndex} 
                      variant="secondary"
                      className={`bg-${skillGroup.color}/10 text-${skillGroup.color} hover:bg-${skillGroup.color}/20 transition-colors`}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Skill Progress Bars */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-semibold text-center mb-8">Proficiency Levels</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {skillLevels.map((item, index) => (
              <div key={index} className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-medium">{item.skill}</span>
                  <span className="text-sm text-muted-foreground">{item.level}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-accent rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${item.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;