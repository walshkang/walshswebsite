import { Link, useLocation } from "react-router-dom";
import { ThemeToggle } from "./ThemeToggle";
import NavLink from "./NavLink";
import { useRef } from "react";
import { useMousePosition } from "@/hooks/useMousePosition";

const Navbar = () => {
  const location = useLocation();
  const navRef = useRef<HTMLElement>(null);
  const { x, y, isHovering } = useMousePosition(navRef);

  return (
    <nav 
      ref={navRef}
      className="relative w-full py-6 px-4 md:px-8 border-b-2 border-emerald-900/30 backdrop-blur-2xl bg-gradient-to-r from-emerald-950 via-emerald-900 to-emerald-950 shadow-[0_8px_32px_0_rgba(0,0,0,0.2)] overflow-hidden"
      style={{
        ...(isHovering && {
          '--nav-mouse-x': `${x}px`,
          '--nav-mouse-y': `${y}px`,
        } as React.CSSProperties),
      }}
    >
      {/* Refraction spotlight effect */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-0 hover:opacity-100 transition-opacity duration-200"
        style={{
          background: isHovering 
            ? `radial-gradient(900px circle at ${x}px ${y}px, rgba(16,185,129,0.3), transparent 50%)`
            : undefined,
        }}
      />
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div className="flex-1" />
          <Link 
            to="/" 
            className="relative text-2xl font-medium text-emerald-50 transition-all duration-300 hover:scale-105 hover:tracking-wide rounded-lg px-6 py-3 backdrop-blur-2xl bg-gradient-to-br from-emerald-900/60 via-emerald-950/60 to-emerald-900/60 hover:from-emerald-800/70 hover:via-emerald-900/70 hover:to-emerald-800/70 hover:shadow-[0_12px_48px_0_rgba(16,185,129,0.3),inset_0_1px_0_0_rgba(255,255,255,0.1),0_0_20px_rgba(16,185,129,0.2)] before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/10 before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300 before:rounded-lg overflow-hidden outline-none"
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