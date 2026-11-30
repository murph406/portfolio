import type { ComponentProps } from "react"

import s from "./Checkbox.module.css"

const variantClasses = {
  "primary": s.primary,
  "on-primary": s.onPrimary,
}

type CheckboxProps = Omit<ComponentProps<"input">, "type"> & {
  variant?: keyof typeof variantClasses
}

export default function Checkbox({ variant = "primary", className, ...rest }: CheckboxProps) {
  const classes = [s.checkbox, variantClasses[variant], className].filter(Boolean).join(" ")

  return <input type="checkbox" className={classes} {...rest} />
}
