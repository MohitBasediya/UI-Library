import * as React from "react"
import { cn } from "../../lib/util"

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex w-full focus:outline-none focus:ring-2 focus:ring-none md:text-sm px-[10px] xl:px-[10px] 2xl:px-[12px] 3xl:px-[0.625vw] py-[4px] xl:py-[4px] 2xl:py-[6px] 3xl:py-[0.36vw] text-[12px] xl:text-[12px] 2xl:text-[14px] 3xl:text-[0.729vw] rounded-none leading-[140%]",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
