import { type ComponentProps, useId } from "react"

import fieldDescribedBy from "@lib/Field/fieldDescribedBy"
import fieldIds from "@lib/Field/fieldIds"

import s from "./Fieldset.module.css"

type FieldsetProps = ComponentProps<"fieldset"> & {
  // Names the whole group; screen readers announce it with the controls inside
  legend: string
  description?: string
  error?: string
}

// For controls that answer one question; a single labelled control doesn't need it
export default function Fieldset({ legend, description, error, className, children, ...rest }: FieldsetProps) {
  const generatedId = useId()
  const id = rest.id ?? generatedId
  const ids = fieldIds(id)
  const classes = [s.fieldset, className].filter(Boolean).join(" ")

  return (
    <fieldset
      {...rest}
      id={id}
      className={classes}
      aria-describedby={fieldDescribedBy(id, { description, error, existing: rest["aria-describedby"] })}>
      <legend className={s.legend}>{legend}</legend>
      {/* The border is on this box, not the fieldset, so the legend sits above it like a field's label */}
      <div className={s.group}>{children}</div>
      {description && (
        <span id={ids.description} className={s.description}>
          {description}
        </span>
      )}
      {error && (
        <span id={ids.error} className={s.error}>
          {error}
        </span>
      )}
    </fieldset>
  )
}
