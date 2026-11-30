import type { ComponentProps } from "react"

import s from "./Button.module.css"

const variantClasses = {
  "primary": s.primary,
  "on-primary": s.onPrimary,
  "primary-outline": s.primaryOutline,
  "on-primary-outline": s.onPrimaryOutline,
}

// With an href it's a real link, so downloads and navigation keep native link behavior
type ButtonProps = { variant?: keyof typeof variantClasses } & (
  | (ComponentProps<"button"> & { href?: undefined })
  | (ComponentProps<"a"> & { href: string })
)

export default function Button({ variant = "primary", className, ...props }: ButtonProps) {
  const classes = [s.button, variantClasses[variant], className].filter(Boolean).join(" ")

  if (props.href !== undefined) return <a className={classes} {...props} />

  const { type = "button", ...rest } = props
  return <button type={type} className={classes} {...rest} />
}
