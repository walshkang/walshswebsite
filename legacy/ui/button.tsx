import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { useMousePosition } from "@/hooks/useMousePosition"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 backdrop-blur-2xl relative overflow-hidden [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-200 before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/10 before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300 after:absolute after:w-[200px] after:h-[200px] after:rounded-full after:blur-3xl after:opacity-0 hover:after:opacity-60 after:transition-opacity after:duration-200 after:pointer-events-none after:bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.4)_0%,transparent_70%)] after:left-[calc(var(--mouse-x,50%)-100px)] after:top-[calc(var(--mouse-y,50%)-100px)]",
  {
    variants: {
      variant: {
        default: "bg-gradient-to-br from-primary/40 via-primary/20 to-primary/40 text-foreground border-2 border-primary/40 shadow-[0_8px_32px_0_hsl(var(--primary)/0.3),inset_0_1px_0_0_rgba(255,255,255,0.1)] hover:from-primary/50 hover:via-primary/30 hover:to-primary/50 hover:border-primary/60 hover:shadow-[0_12px_48px_0_hsl(var(--primary)/0.4),inset_0_1px_0_0_rgba(255,255,255,0.2),0_0_20px_hsl(var(--primary)/0.3)] hover:translate-y-[-3px] active:translate-y-0 active:shadow-[0_4px_16px_0_hsl(var(--primary)/0.25)]",
        destructive:
          "bg-gradient-to-br from-destructive/40 via-destructive/20 to-destructive/40 text-foreground border-2 border-destructive/40 shadow-[0_8px_32px_0_rgba(239,68,68,0.3),inset_0_1px_0_0_rgba(255,255,255,0.1)] hover:from-destructive/50 hover:via-destructive/30 hover:to-destructive/50 hover:border-destructive/60 hover:shadow-[0_12px_48px_0_rgba(239,68,68,0.4),inset_0_1px_0_0_rgba(255,255,255,0.2)] hover:translate-y-[-3px] active:translate-y-0",
        outline:
          "border-2 border-border/60 bg-gradient-to-br from-background/60 via-background/40 to-background/60 shadow-[0_8px_32px_0_rgba(0,0,0,0.15),inset_0_1px_0_0_rgba(255,255,255,0.05)] hover:from-accent/50 hover:via-accent/30 hover:to-accent/50 hover:border-accent/70 hover:shadow-[0_12px_48px_0_hsl(var(--accent)/0.3),inset_0_1px_0_0_rgba(255,255,255,0.1)] supports-[pointer:fine]:hover:translate-y-[-2px] active:translate-y-0",
        secondary:
          "bg-gradient-to-br from-secondary/40 via-secondary/20 to-secondary/40 text-foreground border-2 border-secondary/40 shadow-[0_8px_32px_0_rgba(0,0,0,0.15),inset_0_1px_0_0_rgba(255,255,255,0.05)] hover:from-secondary/50 hover:via-secondary/30 hover:to-secondary/50 hover:border-secondary/60 hover:shadow-[0_12px_48px_0_rgba(0,0,0,0.2),inset_0_1px_0_0_rgba(255,255,255,0.1)] hover:translate-y-[-3px] active:translate-y-0",
        ghost: "hover:bg-gradient-to-br hover:from-accent/50 hover:via-accent/30 hover:to-accent/50 hover:backdrop-blur-2xl hover:shadow-[0_8px_32px_0_hsl(var(--accent)/0.2)]",
        link: "text-primary underline-offset-4 hover:underline hover:underline-offset-8",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const internalRef = React.useRef<HTMLButtonElement>(null);
    const buttonRef = (ref as React.RefObject<HTMLButtonElement>) || internalRef;
    const { x, y, isHovering } = useMousePosition(buttonRef);
    
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={buttonRef}
        {...props}
        style={{
          ...props.style,
          ...(isHovering && {
            '--mouse-x': `${x}px`,
            '--mouse-y': `${y}px`,
          } as React.CSSProperties),
        }}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
