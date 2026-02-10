import { isMenuOpen, setIsMenuOpen } from "@/lib/state"
import { cn } from "@/lib/utils"
import { MessageCircle, X } from "lucide-solid"

const Button = () => {
  return (
    <button class={cn(`bg-primary rounded-full w-10 h-10 absolute right-7 bottom-7 cursor-pointer flex justify-center items-center`,
      "transition-all duration-300 hover:scale-105 p-2.5",
      isMenuOpen() && "rotate-90"
    )}
      onClick={() => setIsMenuOpen(p => !p)}
      aria-label={isMenuOpen() ? "Close support chat" : "Open support chat"}
    >
      <div class="absolute w-full h-full animate-ping top-0 bg-inherit rounded-full [animation-duration:_2s] -z-1 "></div>
        <MessageCircle
          class={cn(
            "w-full h-full transition-all duration-300 text-primary-foreground",
            isMenuOpen() && "scale-0 opacity-0"
          )}
        />
        <X
          class={cn(
            "absolute h-6 w-6 transition-all duration-300 text-primary-foreground",
            !isMenuOpen() && "scale-0 opacity-0"
          )}
        />
    </button>
  )
}

export default Button
