import { Card, CardContent } from "@/components/ui/card";
import { Code, Palette, Share2, Zap } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Code,
      title: "Frontend Development",
      description: "Creating responsive, interactive web applications with modern technologies and best practices."
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Designing intuitive and beautiful user interfaces that provide exceptional user experiences."
    },
    {
      icon: Share2,
      title: "Content Creation",
      description: "Sharing knowledge through tutorials, articles, and educational content to help fellow developers."
    },
    {
      icon: Zap,
      title: "Performance Focus",
      description: "Optimizing applications for speed, accessibility, and search engine visibility."
    }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            I'm a passionate frontend developer and content creator who loves turning ideas into beautiful, 
            functional web experiences. With a strong foundation in modern web technologies and a keen eye 
            for design, I create digital solutions that not only look great but also deliver exceptional user experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {highlights.map((item, index) => (
            <Card key={index} className="bg-gradient-secondary border-border hover:shadow-glow transition-all duration-300 group">
              <CardContent className="p-6 text-center">
                <div className="mb-4 inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-primary group-hover:shadow-glow transition-all duration-300">
                  <item.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-secondary border-border hover:shadow-glow transition-all duration-300">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
                    My Journey
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    My journey in web development began with curiosity and has evolved into a passion for creating 
                    digital experiences that make a difference. I believe in continuous learning and staying updated 
                    with the latest technologies and trends.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Beyond coding, I enjoy sharing my knowledge through content creation, helping other developers 
                    learn and grow in their careers. I'm always excited about new challenges and opportunities to 
                    collaborate on innovative projects.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                    <span className="font-medium">Problem Solving</span>
                    <span className="text-primary">95%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                    <span className="font-medium">Team Collaboration</span>
                    <span className="text-primary">90%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                    <span className="font-medium">Learning Agility</span>
                    <span className="text-primary">95%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                    <span className="font-medium">Communication</span>
                    <span className="text-primary">85%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;