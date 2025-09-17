import { Github, Linkedin, Instagram, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-secondary relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-primary opacity-10"></div>
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Profile Placeholder */}
          <div className="mb-8 relative">
            <div className="w-48 h-48 mx-auto rounded-full bg-gradient-secondary border-4 border-primary shadow-glow flex items-center justify-center">
              <div className="w-24 h-24 rounded-full bg-gradient-primary opacity-20"></div>
            </div>
            <div className="absolute inset-0 w-48 h-48 mx-auto rounded-full bg-gradient-primary opacity-10 animate-pulse"></div>
          </div>

          {/* Name and Title */}
          <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            BN Soumika Kiran
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8">
            Frontend Developer & Content Creator
          </p>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
            Passionate about creating beautiful, interactive web experiences and sharing knowledge through content creation. 
            Always exploring new technologies and building amazing digital solutions.
          </p>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 mb-12">
            <Button variant="outline" size="lg" className="hover:shadow-glow transition-all duration-300">
              <Github className="w-5 h-5 mr-2" />
              GitHub
            </Button>
            <Button variant="outline" size="lg" className="hover:shadow-glow transition-all duration-300">
              <Linkedin className="w-5 h-5 mr-2" />
              LinkedIn
            </Button>
            <Button variant="outline" size="lg" className="hover:shadow-glow transition-all duration-300">
              <Instagram className="w-5 h-5 mr-2" />
              Instagram
            </Button>
          </div>

          {/* CTA Button */}
          <Button 
            onClick={scrollToContact}
            size="lg" 
            className="bg-gradient-primary hover:shadow-glow transition-all duration-300 text-lg px-8 py-6"
          >
            Let's Connect
            <ArrowDown className="w-5 h-5 ml-2 animate-bounce" />
          </Button>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-primary rounded-full opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-gradient-primary rounded-full opacity-10 animate-pulse delay-1000"></div>
    </section>
  );
};

export default Hero;