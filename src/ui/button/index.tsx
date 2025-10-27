import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../lib/util"

const buttonVariants = cva(
  "leading-[100%] inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary",
        verifybtn: "flex items-center justify-center hover:bg-[#768FB5] hover:text-[#FFF] gap-2 cursor-pointer px-3 py-0.5 bg-[#768FB5] text-[#FFF] font-medium text-sm rounded-none border border-[#6480AB]",
        dropdownbtn: 'text-[12px] xl:text-[12px] 2xl:text-[14px] 3xl:text-[0.729vw] rounded-none justify-between focus:ring-0 focus:outline-none w-full leading-[140%]',
        skybluegradient:'text-[16px] lg:text-[16px] xl:text-[16px] 2xl:text-[16px] 3xl:text-[0.833vw] leading-[140%] px-[20px] lg:px-[20px] xl:px-[22px] 2xl:px-[24px] 3xl:px-[1.25vw] py-[12px] lg:py-[12px] xl:py-[13px] 2xl:py-[13px] 3xl:py-[0.633vw] rounded-none'
      },
      size: {
        default: "px-4 py-2",
        sm: "px-4 py-1 rounded-none",
        lg: "h-11 rounded-md px-8",
        xl:"h-20",
        md:'px-[22px] md:px-[22px] xl:px-[24px] 3xl:px-[1.25vw] py-[12px] md:py-[12px] xl:py-[12px] 3xl:py-[0.625vw]',
        icon: "h-10 w-10",
        dropbtnsize:'px-[10px] xl:px-[10px] 2xl:px-[12px] 3xl:px-[0.625vw] py-[4px] xl:py-[4px] 2xl:py-[6px] 3xl:py-[0.36vw]'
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
