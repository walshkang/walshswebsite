import { Link, useLocation } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";
import NavLink from "./NavLink";

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="w-full py-6 px-4 md:px-8 border-b-2 border-border/30 backdrop-blur-2xl bg-background/50 shadow-[0_8px_32px_0_rgba(0,0,0,0.1)]">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div className="flex-1" />
          <Link 
            to="/" 
            className="relative text-2xl font-medium text-foreground transition-all duration-300 hover:scale-105 hover:tracking-wide focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 rounded-lg px-6 py-3 backdrop-blur-2xl bg-background/30 hover:bg-primary/20 hover:shadow-[0_12px_48px_0_hsl(var(--primary)/0.3),inset_0_1px_0_0_rgba(255,255,255,0.1),0_0_20px_hsl(var(--primary)/0.2)] before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/10 before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300 before:rounded-lg overflow-hidden"
          >
            <span className="relative z-10">walsh kang</span>
          </Link>
          <div className="flex-1 flex justify-end">
            <ThemeToggle />
          </div>
        </div>
        
        <div className="flex gap-6 md:gap-10 items-center text-sm justify-center">
          <NavLink to="/" isActive={location.pathname === "/"}>
            home
          </NavLink>
          <NavLink to="/projects" isActive={location.pathname === "/projects"}>
            projects
          </NavLink>
          <NavLink to="/about" isActive={location.pathname === "/about"}>
            about me
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;