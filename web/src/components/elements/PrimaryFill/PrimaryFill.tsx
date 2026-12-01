import type { ComponentProps } from "react"

import s from "./PrimaryFill.module.css"

type PrimaryFillProps = ComponentProps<"div">

// The green gradient fill, with the text color that goes on it
export default function PrimaryFill({ className, ...rest }: PrimaryFillProps) {
  const classes = [s.fill, className].filter(Boolean).join(" ")

  return <div {...rest} className={classes} />
}
