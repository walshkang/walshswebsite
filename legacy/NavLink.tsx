import { Link } from "react-router-dom";
import { useRef } from "react";
import { useMousePosition } from "@/hooks/useMousePosition";
import { cn } from "@/lib/utils";

interface NavLinkProps {
  to: string;
  isActive: boolean;
  children: React.ReactNode;
}

const NavLink = ({ to, isActive, children }: NavLinkProps) => {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const { x, y, isHovering } = useMousePosition(linkRef);

  return (
    <Link
      ref={linkRef}
      to={to}
      className={cn(
        "relative px-5 py-2.5 rounded-lg transition-all duration-300 ease-in-out backdrop-blur-2xl border-2 focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:ring-offset-2 overflow-hidden",
        "before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/10 before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300",
        "after:absolute after:w-[150px] after:h-[150px] after:rounded-full after:blur-2xl after:opacity-0 hover:after:opacity-70 after:transition-opacity after:duration-200 after:pointer-events-none after:bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.5)_0%,transparent_70%)]",
        isActive
          ? "text-emerald-50 bg-gradient-to-br from-emerald-800/70 via-emerald-900/50 to-emerald-800/70 border-emerald-700/70 shadow-[0_8px_32px_0_rgba(16,185,129,0.3),inset_0_1px_0_0_rgba(255,255,255,0.1)]"
          : "text-emerald-200 bg-gradient-to-br from-emerald-900/40 via-emerald-950/30 to-emerald-900/40 border-emerald-800/50 hover:text-emerald-50 hover:from-emerald-800/50 hover:via-emerald-900/40 hover:to-emerald-800/50 hover:border-emerald-700/60 hover:shadow-[0_12px_48px_0_rgba(16,185,129,0.25),inset_0_1px_0_0_rgba(255,255,255,0.05)] hover:translate-y-[-3px] active:translate-y-0"
      )}
      style={{
        ...(isHovering && {
          '--mouse-x': `${x}px`,
          '--mouse-y': `${y}px`,
          '--after-left': `calc(${x}px - 75px)`,
          '--after-top': `calc(${y}px - 75px)`,
        } as React.CSSProperties),
      }}
    >
      <span className="relative z-10">
        {children}
      </span>
      <style dangerouslySetInnerHTML={{
        __html: `
          a::after {
            left: var(--after-left, 50%);
            top: var(--after-top, 50%);
          }
        `
      }} />
    </Link>
  );
};

export default NavLink;
