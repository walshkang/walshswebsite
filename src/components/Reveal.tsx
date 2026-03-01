import { useEffect, useRef, useState, type ReactNode, ElementType } from "react";
import { cn } from "@/lib/utils";

type RevealDirection = "up" | "left" | "right" | "scale";

type RevealProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
  id?: string;
  delay?: number;
  direction?: RevealDirection;
};

const hiddenClasses: Record<RevealDirection, string> = {
  up: "opacity-0 translate-y-4",
  left: "opacity-0 translate-x-8",
  right: "opacity-0 -translate-x-8",
  scale: "opacity-0 scale-95",
};

const visibleClasses: Record<RevealDirection, string> = {
  up: "opacity-100 translate-y-0",
  left: "opacity-100 translate-x-0",
  right: "opacity-100 translate-x-0",
  scale: "opacity-100 scale-100",
};

export default function Reveal({
  as: Tag = "div",
  children,
  className,
  threshold = 0.15,
  rootMargin = "0px 0px -10% 0px",
  once = true,
  id,
  delay = 0,
  direction = "up",
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            if (once) observer.disconnect();
          } else if (!once) {
            setInView(false);
          }
        });
      },
      { threshold, rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return (
    <Tag
      ref={ref as any}
      id={id}
      data-in-view={inView}
      className={cn(
        "transition-all duration-700",
        inView ? visibleClasses[direction] : hiddenClasses[direction],
        className
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}


