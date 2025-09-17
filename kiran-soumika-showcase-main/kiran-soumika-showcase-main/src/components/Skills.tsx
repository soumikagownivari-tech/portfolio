import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Skills = () => {
  const frontendSkills = [
    { name: "HTML", level: 90 },
    { name: "CSS", level: 70 },
    { name: "JavaScript", level: 50 },
    { name: "React", level: 65 },
    { name: "Tailwind CSS", level: 80 },
  ];

  const backendSkills = [
    { name: "Node.js", level: 45 },
    { name: "Express.js", level: 40 },
    { name: "MongoDB", level: 35 },
    { name: "REST APIs", level: 50 },
  ];

  const tools = [
    "VS Code", "Git", "GitHub", "Figma", "Photoshop", 
    "Postman", "Chrome DevTools", "npm/yarn"
  ];

  const programmingLanguages = [
    "C", "Java", "Python", "JavaScript", "TypeScript"
  ];

  const SkillBar = ({ name, level }: { name: string; level: number }) => (
    <div className="mb-6">
      <div className="flex justify-between mb-2">
        <span className="text-sm font-medium">{name}</span>
        <span className="text-sm text-muted-foreground">{level}%</span>
      </div>
      <div className="w-full bg-muted rounded-full h-2">
        <div 
          className="bg-gradient-primary h-2 rounded-full transition-all duration-1000 ease-out shadow-glow"
          style={{ width: `${level}%` }}
        ></div>
      </div>
    </div>
  );

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and the tools I use to bring ideas to life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Frontend Skills */}
          <Card className="bg-gradient-secondary border-border hover:shadow-glow transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-2xl bg-gradient-primary bg-clip-text text-transparent">
                Frontend Development
              </CardTitle>
            </CardHeader>
            <CardContent>
              {frontendSkills.map((skill) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} />
              ))}
            </CardContent>
          </Card>

          {/* Backend Skills */}
          <Card className="bg-gradient-secondary border-border hover:shadow-glow transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-2xl bg-gradient-primary bg-clip-text text-transparent">
                Backend Development
              </CardTitle>
            </CardHeader>
            <CardContent>
              {backendSkills.map((skill) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} />
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Tools */}
          <Card className="bg-gradient-secondary border-border hover:shadow-glow transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-2xl bg-gradient-primary bg-clip-text text-transparent">
                Tools & Technologies
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <Badge 
                    key={tool} 
                    variant="secondary" 
                    className="bg-muted hover:bg-gradient-primary hover:text-primary-foreground transition-all duration-300 cursor-default"
                  >
                    {tool}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Programming Languages */}
          <Card className="bg-gradient-secondary border-border hover:shadow-glow transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-2xl bg-gradient-primary bg-clip-text text-transparent">
                Programming Languages
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {programmingLanguages.map((lang) => (
                  <Badge 
                    key={lang} 
                    variant="secondary" 
                    className="bg-muted hover:bg-gradient-primary hover:text-primary-foreground transition-all duration-300 cursor-default"
                  >
                    {lang}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Skills;