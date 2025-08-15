import { Card, CardContent } from '@/components/ui/card';
import { GraduationCap, Target, Code } from 'lucide-react';

const About = () => {
  const education = [
    {
      degree: "B.Tech in Electronics and Communication",
      institution: "Kavikulguru Institute of Technology and Science, Ramtek",
      university: "Rashtrasant Tukdoji Maharaj Nagpur University",
      year: "Expected 2027",
      icon: <GraduationCap className="w-6 h-6" />
    },
    {
      degree: "Higher Secondary Education",
      institution: "G.B.M.M Jr. College",
      university: "Science Stream",
      year: "2023",
      icon: <GraduationCap className="w-6 h-6" />
    }
  ];

  return (
    <section id="about" className="py-20 bg-card/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="hero-text">Me</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Learn more about my journey, education, and aspirations in web development
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Introduction */}
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <Code className="w-8 h-8 text-primary" />
                <h3 className="text-2xl font-semibold">My Story</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                I'm Vaishnavi Sable, a dedicated student with a strong interest in web development, 
                passionate about learning and developing new skills. I enjoy taking on challenges, 
                working collaboratively, and applying my knowledge to real-world situations.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My goal is to become a full-stack developer, driven by a love for problem-solving 
                and clean, functional web design. I believe in continuous learning and staying 
                updated with the latest technologies and best practices.
              </p>
            </div>

            <div className="flex items-center gap-3 p-4 glass-card rounded-lg">
              <Target className="w-6 h-6 text-accent" />
              <div>
                <h4 className="font-semibold">Career Focus</h4>
                <p className="text-sm text-muted-foreground">
                  Aspiring Full-Stack Developer specializing in modern web technologies
                </p>
              </div>
            </div>
          </div>

          {/* Education Timeline */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-center mb-8">Educational Journey</h3>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <Card key={index} className="glass-card hover-lift">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="text-primary mt-1">
                        {edu.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-lg mb-2">{edu.degree}</h4>
                        <p className="text-muted-foreground mb-1">{edu.institution}</p>
                        <p className="text-sm text-muted-foreground mb-2">{edu.university}</p>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                          {edu.year}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;