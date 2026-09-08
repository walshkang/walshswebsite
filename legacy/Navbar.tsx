import { ThemeToggle } from "./ThemeToggle";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { useMousePosition } from "@/hooks/useMousePosition";

const Navbar = () => {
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
        <div className="flex justify-center items-center gap-8">
          <h1 className="text-2xl font-medium text-emerald-50">
            <Link to="/" className="hover:text-emerald-200 transition-colors">walsh kang</Link>
          </h1>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;