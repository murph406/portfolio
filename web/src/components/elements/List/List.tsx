import type { ComponentProps } from "react"

import s from "./List.module.css"

// Items are passed as native <li> children
type ListProps =
  | (ComponentProps<"ul"> & { ordered?: false })
  | (ComponentProps<"ol"> & { ordered: true })

export default function List(props: ListProps) {
  const classes = [s.list, props.className].filter(Boolean).join(" ")

  if (props.ordered) {
    const { ordered: _, ...rest } = props
    return <ol {...rest} className={classes} />
  }

  const { ordered: _, ...rest } = props
  return <ul {...rest} className={classes} />
}
