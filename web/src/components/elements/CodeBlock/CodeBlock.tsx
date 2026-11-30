import type { ComponentProps } from "react"

import s from "./CodeBlock.module.css"

// The code is passed as children; line breaks and spacing are kept as written
export default function CodeBlock({ className, children, ...rest }: ComponentProps<"pre">) {
  const classes = [s.codeBlock, className].filter(Boolean).join(" ")

  // Focusable, so long lines can be scrolled from the keyboard
  return (
    <pre tabIndex={0} {...rest} className={classes}>
      <code>{children}</code>
    </pre>
  )
}
