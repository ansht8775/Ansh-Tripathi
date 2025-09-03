import { Heart, Linkedin, Github, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-card/50 border-t border-border py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-6">
          {/* Social Links */}
          <div className="flex items-center justify-center space-x-4">
            <Button
              variant="outline"
              size="lg"
              className="portfolio-card"
              asChild
            >
              <a href="https://www.linkedin.com/in/ansh-tripathi-b96844278" target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-5 h-5 mr-2" />
                LinkedIn
              </a>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="portfolio-card"
              asChild
            >
              <a href="https://github.com/ansht8775" target="_blank" rel="noopener noreferrer">
                <Github className="w-5 h-5 mr-2" />
                GitHub
              </a>
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="portfolio-card"
              asChild
            >
              <a href="mailto:ansht8775@gmail.com">
                <Mail className="w-5 h-5 mr-2" />
                Email
              </a>
            </Button>
          </div>

          <p className="text-sm text-muted-foreground">
            © {currentYear} Ansh Tripathi. All rights reserved.
          </p>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;