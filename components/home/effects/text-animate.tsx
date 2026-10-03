import { cn } from "./cn"

interface TextAnimateProps {
  children: string
  className?: string
  delay?: number
}

/** Reveal in CSS, so the text also appears before (or without) JavaScript. */
export function TextAnimate({ children, className, delay = 0 }: TextAnimateProps) {
  return (
    <span className={cn("text-animate", className)} style={{ animationDelay: `${delay}s` }}>
      {children}
    </span>
  )
}
