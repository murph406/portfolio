import type { ComponentProps } from "react"

import s from "./TextInput.module.css"

const variantClasses = {
  "primary": s.primary,
  "on-primary": s.onPrimary,
}

type TextInputProps = Omit<ComponentProps<"input">, "type"> & {
  type?: "text" | "email" | "password" | "search" | "tel" | "url"
  variant?: keyof typeof variantClasses
}

export default function TextInput({ type = "text", variant = "primary", className, ...rest }: TextInputProps) {
  const classes = [s.textInput, variantClasses[variant], className].filter(Boolean).join(" ")

  return <input type={type} className={classes} {...rest} />
}
