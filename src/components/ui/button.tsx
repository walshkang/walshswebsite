import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 backdrop-blur-xl [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-200",
  {
    variants: {
      variant: {
        default: "bg-primary/20 text-foreground border border-primary/30 shadow-[0_8px_32px_0_rgba(var(--primary-rgb),0.15)] hover:bg-primary/30 hover:border-primary/50 hover:shadow-[0_8px_32px_0_rgba(var(--primary-rgb),0.25)] hover:translate-y-[-2px] active:translate-y-0 active:shadow-[0_4px_16px_0_rgba(var(--primary-rgb),0.2)]",
        destructive:
          "bg-destructive/20 text-foreground border border-destructive/30 shadow-[0_8px_32px_0_rgba(239,68,68,0.15)] hover:bg-destructive/30 hover:border-destructive/50 hover:shadow-[0_8px_32px_0_rgba(239,68,68,0.25)] hover:translate-y-[-2px] active:translate-y-0",
        outline:
          "border border-border/50 bg-background/40 shadow-[0_8px_32px_0_rgba(0,0,0,0.1)] hover:bg-accent/30 hover:border-accent/60 hover:shadow-[0_8px_32px_0_rgba(0,0,0,0.15)]",
        secondary:
          "bg-secondary/20 text-foreground border border-secondary/30 shadow-[0_8px_32px_0_rgba(0,0,0,0.1)] hover:bg-secondary/30 hover:border-secondary/50 hover:shadow-[0_8px_32px_0_rgba(0,0,0,0.15)] hover:translate-y-[-2px] active:translate-y-0",
        ghost: "hover:bg-accent/30 hover:backdrop-blur-xl",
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
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
