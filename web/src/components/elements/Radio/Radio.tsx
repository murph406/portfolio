import type { ComponentProps } from "react"

import s from "./Radio.module.css"

const variantClasses = {
  "primary": s.primary,
  "on-primary": s.onPrimary,
}

type RadioProps = Omit<ComponentProps<"input">, "type"> & {
  variant?: keyof typeof variantClasses
}

export default function Radio({ variant = "primary", className, ...rest }: RadioProps) {
  const classes = [s.radio, variantClasses[variant], className].filter(Boolean).join(" ")

  return <input type="radio" className={classes} {...rest} />
}
