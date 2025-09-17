import { Mail, Phone, Github, Linkedin, Instagram, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-secondary">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Let's Work Together
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
            I'm currently open to new opportunities and exciting projects. 
            Let's connect and create something amazing together!
          </p>
          <Badge variant="secondary" className="bg-gradient-primary text-primary-foreground text-sm px-4 py-2">
            🚀 Open to Work
          </Badge>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="bg-background/50 border-border hover:shadow-glow transition-all duration-300 backdrop-blur-sm">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl mb-4">Get In Touch</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8">
                {/* Contact Information */}
                <div className="space-y-6">
                  <div className="flex items-center space-x-4 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors duration-300">
                    <Mail className="w-6 h-6 text-primary" />
                    <div>
                      <p className="font-medium">Email</p>
                      <a 
                        href="mailto:soumika.gownivari@gmail.com" 
                        className="text-muted-foreground hover:text-primary transition-colors duration-300"
                      >
                        soumika.gownivari@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors duration-300">
                    <Phone className="w-6 h-6 text-primary" />
                    <div>
                      <p className="font-medium">Phone</p>
                      <a 
                        href="tel:6304802413" 
                        className="text-muted-foreground hover:text-primary transition-colors duration-300"
                      >
                        +91 6304802413
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors duration-300">
                    <MapPin className="w-6 h-6 text-primary" />
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-muted-foreground">India</p>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="space-y-6">
                  <h3 className="text-xl font-semibold mb-4 text-center md:text-left">
                    Connect With Me
                  </h3>
                  
                  <div className="space-y-4">
                    <Button 
                      variant="outline" 
                      className="w-full justify-start hover:shadow-glow transition-all duration-300"
                      asChild
                    >
                      <a href="#" target="_blank" rel="noopener noreferrer">
                        <Github className="w-5 h-5 mr-3" />
                        View Profile on GitHub
                      </a>
                    </Button>

                    <Button 
                      variant="outline" 
                      className="w-full justify-start hover:shadow-glow transition-all duration-300"
                      asChild
                    >
                      <a href="#" target="_blank" rel="noopener noreferrer">
                        <Linkedin className="w-5 h-5 mr-3" />
                        Connect on LinkedIn
                      </a>
                    </Button>

                    <Button 
                      variant="outline" 
                      className="w-full justify-start hover:shadow-glow transition-all duration-300"
                      asChild
                    >
                      <a href="#" target="_blank" rel="noopener noreferrer">
                        <Instagram className="w-5 h-5 mr-3" />
                        Follow on Instagram
                      </a>
                    </Button>
                  </div>

                  <div className="mt-8 p-4 rounded-lg bg-gradient-primary/10 border border-primary/20">
                    <p className="text-sm text-center text-muted-foreground">
                      Ready to discuss your next project? 
                      <br />
                      <span className="font-medium text-primary">Let's make it happen!</span>
                    </p>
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

export default Contact;