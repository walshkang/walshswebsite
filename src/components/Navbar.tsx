import { Link, useLocation } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="w-full py-6 px-4 md:px-8 border-b border-border/20 backdrop-blur-xl bg-background/40">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div className="flex-1" />
          <Link 
            to="/" 
            className="text-2xl font-medium text-foreground transition-all duration-300 hover:text-primary hover:scale-105 hover:tracking-wide focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-sm px-4 py-2 backdrop-blur-xl bg-background/20 border border-border/30 hover:bg-primary/10 hover:border-primary/40 hover:shadow-[0_8px_32px_0_rgba(var(--primary-rgb),0.15)]"
          >
            walsh kang
          </Link>
          <div className="flex-1 flex justify-end">
            <ThemeToggle />
          </div>
        </div>
        
        <div className="flex gap-6 md:gap-10 items-center text-sm justify-center">
          <Link 
            to="/" 
            className={`relative px-4 py-2 rounded-md transition-all duration-300 ease-in-out backdrop-blur-xl border focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 ${
              location.pathname === "/" 
                ? "text-foreground bg-accent/30 border-accent/50 shadow-[0_8px_32px_0_rgba(0,0,0,0.1)]" 
                : "text-muted-foreground bg-background/20 border-border/30 hover:text-foreground hover:bg-accent/20 hover:border-accent/40 hover:shadow-[0_8px_32px_0_rgba(0,0,0,0.08)] hover:translate-y-[-2px] active:translate-y-0"
            }`}
          >
            home
          </Link>
          <Link 
            to="/projects" 
            className={`relative px-4 py-2 rounded-md transition-all duration-300 ease-in-out backdrop-blur-xl border focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 ${
              location.pathname === "/projects" 
                ? "text-foreground bg-accent/30 border-accent/50 shadow-[0_8px_32px_0_rgba(0,0,0,0.1)]" 
                : "text-muted-foreground bg-background/20 border-border/30 hover:text-foreground hover:bg-accent/20 hover:border-accent/40 hover:shadow-[0_8px_32px_0_rgba(0,0,0,0.08)] hover:translate-y-[-2px] active:translate-y-0"
            }`}
          >
            projects
          </Link>
          <Link 
            to="/about"
            className={`relative px-4 py-2 rounded-md transition-all duration-300 ease-in-out backdrop-blur-xl border focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 ${
              location.pathname === "/about" 
                ? "text-foreground bg-accent/30 border-accent/50 shadow-[0_8px_32px_0_rgba(0,0,0,0.1)]" 
                : "text-muted-foreground bg-background/20 border-border/30 hover:text-foreground hover:bg-accent/20 hover:border-accent/40 hover:shadow-[0_8px_32px_0_rgba(0,0,0,0.08)] hover:translate-y-[-2px] active:translate-y-0"
            }`}
          >
            about me
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;