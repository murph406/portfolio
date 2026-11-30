import type { ComponentProps } from "react"

import s from "./Select.module.css"

const variantClasses = {
  "primary": s.primary,
  "on-primary": s.onPrimary,
}

type SelectProps = ComponentProps<"select"> & {
  // Shown until a choice is made; can't be picked again
  placeholder?: string
  variant?: keyof typeof variantClasses
}

export default function Select({ placeholder, variant = "primary", className, children, ...rest }: SelectProps) {
  const classes = [s.select, variantClasses[variant], className].filter(Boolean).join(" ")

  // Browsers skip a disabled option when choosing a default, so the placeholder is selected by value
  const startsEmpty = placeholder !== undefined && rest.value === undefined && rest.defaultValue === undefined

  return (
    <select className={classes} defaultValue={startsEmpty ? "" : undefined} {...rest}>
      {placeholder !== undefined && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {children}
    </select>
  )
}
