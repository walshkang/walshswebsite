import { Link, useLocation } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="w-full py-6 px-4 md:px-8 border-b border-border/40">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div className="flex-1" />
          <Link 
            to="/" 
            className="text-2xl font-medium text-foreground transition-all duration-300 hover:text-primary hover:scale-105 hover:tracking-wide focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-sm"
          >
            walsh kang
          </Link>
          <div className="flex-1 flex justify-end">
            <ThemeToggle />
          </div>
        </div>
        
        <div className="flex justify-between items-center text-sm max-w-6xl mx-auto">
          <Link 
            to="/" 
            className={`relative pb-1 transition-all duration-300 ease-in-out hover:translate-y-[-2px] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-sm ${
              location.pathname === "/" 
                ? "text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-accent" 
                : "text-muted-foreground hover:text-foreground after:absolute after:bottom-0 after:left-1/2 after:right-1/2 after:h-0.5 after:bg-primary after:transition-all after:duration-300 hover:after:left-0 hover:after:right-0"
            }`}
          >
            home
          </Link>
          <Link 
            to="/blog" 
            className={`relative pb-1 transition-all duration-300 ease-in-out hover:translate-y-[-2px] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-sm ${
              location.pathname === "/blog" 
                ? "text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-accent" 
                : "text-muted-foreground hover:text-foreground after:absolute after:bottom-0 after:left-1/2 after:right-1/2 after:h-0.5 after:bg-primary after:transition-all after:duration-300 hover:after:left-0 hover:after:right-0"
            }`}
          >
            blog
          </Link>
          <Link 
            to="/media" 
            className={`relative pb-1 transition-all duration-300 ease-in-out hover:translate-y-[-2px] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-sm ${
              location.pathname === "/media" 
                ? "text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-accent" 
                : "text-muted-foreground hover:text-foreground after:absolute after:bottom-0 after:left-1/2 after:right-1/2 after:h-0.5 after:bg-primary after:transition-all after:duration-300 hover:after:left-0 hover:after:right-0"
            }`}
          >
            queue
          </Link>
          <Link 
            to="/projects" 
            className={`relative pb-1 transition-all duration-300 ease-in-out hover:translate-y-[-2px] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-sm ${
              location.pathname === "/projects" 
                ? "text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-accent" 
                : "text-muted-foreground hover:text-foreground after:absolute after:bottom-0 after:left-1/2 after:right-1/2 after:h-0.5 after:bg-primary after:transition-all after:duration-300 hover:after:left-0 hover:after:right-0"
            }`}
          >
            projects
          </Link>
          <Link 
            to="/about"
            className={`relative pb-1 transition-all duration-300 ease-in-out hover:translate-y-[-2px] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-sm ${
              location.pathname === "/about" 
                ? "text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-accent" 
                : "text-muted-foreground hover:text-foreground after:absolute after:bottom-0 after:left-1/2 after:right-1/2 after:h-0.5 after:bg-primary after:transition-all after:duration-300 hover:after:left-0 hover:after:right-0"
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