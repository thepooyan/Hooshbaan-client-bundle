import { cn } from "@/lib/utils"
import type { ParentProps } from "solid-js"

interface p extends ParentProps {
  class?: string
  ref?: HTMLDivElement
}
const ScrollArea = ({children, class: className, ref}:p) => {
  return (
    <div class={
      cn("overflow-auto", className)
    }
      ref={ref}
    >
      {children}
    </div>
  )
}

export default ScrollArea
