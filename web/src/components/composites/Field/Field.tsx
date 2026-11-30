import type { ReactNode } from "react"

import fieldIds from "@lib/Field/fieldIds"

import s from "./Field.module.css"

type FieldProps = {
  id: string
  label: string
  description?: string
  error?: string
  count?: string
  // The control, with the same id
  children: ReactNode
}

// The label and footer around a text control; for page surfaces only
export default function Field({ id, label, description, error, count, children }: FieldProps) {
  const ids = fieldIds(id)

  return (
    <div className={s.field}>
      <label htmlFor={id}>{label}</label>
      {children}
      {(description || error || count) && (
        <div className={s.footer}>
          <div>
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
          </div>
          {count && (
            <span id={ids.count} className={s.count}>
              {count}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
