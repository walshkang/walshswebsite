import { Link } from "react-router-dom";
import { ArrowRight, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Home = () => {
  return (
    <div className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Gradient background effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5 animate-in fade-in duration-1000" />
      
      {/* Animated gradient orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />
      
      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div className="space-y-8 animate-in fade-in slide-in-from-left duration-700">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight hover-float">
                Hey, I'm{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Walsh Kang
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground font-light">
                Designer & Developer
              </p>
            </div>
            
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              I build thoughtful digital experiences at the intersection of design and technology. 
              Currently exploring urban mobility solutions and crafting interfaces that feel natural.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to="/projects">
                <Button size="lg" className="group hover-glow">
                  View My Work
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" size="lg" className="hover-float">
                  About Me
                </Button>
              </Link>
            </div>
            
            {/* Social links */}
            <div className="flex gap-4 pt-4">
              <a 
                href="https://github.com/walshkang" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-muted hover:bg-accent transition-colors hover-scale"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a 
                href="https://linkedin.com/in/walshkang" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-muted hover:bg-accent transition-colors hover-scale"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          {/* Right side - Profile image */}
          <div className="flex flex-col items-center animate-in fade-in slide-in-from-right duration-700 delay-150">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-full blur-2xl opacity-25 group-hover:opacity-50 transition-opacity duration-500" />
              <img
                src="/lovable-uploads/79822041-ba66-4ae4-903b-a4b70a9d19dd.png"
                alt="Walsh Kang - Designer & Developer"
                className="relative w-80 h-80 md:w-96 md:h-96 object-cover transition-all duration-500 ease-out hover:scale-105 hover:brightness-110 cursor-pointer hover-float"
                style={{
                  borderRadius: '41% 59% 48% 52% / 28% 73% 27% 72%'
                }}
              />
            </div>
            <p className="text-xs font-normal text-muted-foreground mt-6 transition-all duration-300 hover:text-foreground">
              photographer: charles kang
            </p>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-muted rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-muted-foreground rounded-full animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export default Home;