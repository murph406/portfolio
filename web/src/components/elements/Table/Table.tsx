import { type ComponentProps, useId } from "react"

import s from "./Table.module.css"

type TableProps = ComponentProps<"table"> & {
  // Names the table; shown above it like a field's label
  caption: string
}

// Rows are passed as native <thead> and <tbody> children
export default function Table({ caption, className, children, ...rest }: TableProps) {
  const captionId = useId()
  const classes = [s.table, className].filter(Boolean).join(" ")

  return (
    <div className={s.wrapper}>
      {/* Outside the box and not a <caption>, so it never overlaps the border or scrolls away */}
      <div id={captionId} className={s.caption}>
        {caption}
      </div>
      {/* Focusable, so a wide table can be scrolled from the keyboard */}
      <div className={s.scroll} role="region" aria-labelledby={captionId} tabIndex={0}>
        <table {...rest} className={classes} aria-labelledby={captionId}>
          {children}
        </table>
      </div>
    </div>
  )
}
