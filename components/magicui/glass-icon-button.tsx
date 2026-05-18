import * as React from "react"
import { cn } from "@/lib/utils"

export interface GlassIconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  iconSrc?: string
  color?: string
}

const GlassIconButton = React.forwardRef<HTMLButtonElement, GlassIconButtonProps>(
  ({ className, iconSrc = "/gamepad.svg", color = "#00ffff", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "relative flex items-center justify-center w-32 h-32 rounded-[2.5rem]",
          "bg-white/10 backdrop-blur-md",
          "border border-white/20",
          "shadow-[0_8px_32px_0_rgba(31,38,135,0.37)]",
          "transition-all duration-300 active:scale-95 hover:bg-white/20",
          "overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/30 before:to-transparent before:opacity-50 before:pointer-events-none",
          className
        )}
        {...props}
      >
        <div 
          className="relative z-10 w-20 h-20 flex items-center justify-center"
          style={{ 
            filter: `drop-shadow(0 0 12px ${color})`
          }}
        >
          <div 
            className="w-full h-full"
            style={{
              backgroundColor: color,
              WebkitMaskImage: `url(${iconSrc})`,
              WebkitMaskSize: 'contain',
              WebkitMaskPosition: 'center',
              WebkitMaskRepeat: 'no-repeat',
              maskImage: `url(${iconSrc})`,
              maskSize: 'contain',
              maskPosition: 'center',
              maskRepeat: 'no-repeat',
            }}
          />
        </div>
      </button>
    )
  }
)
GlassIconButton.displayName = "GlassIconButton"

export { GlassIconButton }
