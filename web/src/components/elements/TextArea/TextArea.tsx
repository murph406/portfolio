import { type ComponentProps, useImperativeHandle, useRef } from "react"

import useAutoHeight from "@hooks/useAutoHeight"

import s from "./TextArea.module.css"

const variantClasses = {
  "primary": s.primary,
  "on-primary": s.onPrimary,
}

type TextAreaProps = ComponentProps<"textarea"> & {
  variant?: keyof typeof variantClasses
}

// rows only sets the height before the fallback measures; the CSS row limits apply otherwise
export default function TextArea({ variant = "primary", className, rows = 3, ref, ...rest }: TextAreaProps) {
  const classes = [s.textarea, variantClasses[variant], className].filter(Boolean).join(" ")

  const innerRef = useRef<HTMLTextAreaElement>(null)
  useImperativeHandle(ref, () => innerRef.current!, [])
  useAutoHeight(innerRef, rest.value)

  return <textarea ref={innerRef} className={classes} rows={rows} {...rest} />
}
