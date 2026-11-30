import { type ChangeEvent, type ComponentProps, useId, useState } from "react"

import TextArea from "@components/elements/TextArea"

import s from "./TextAreaField.module.css"

type TextAreaFieldProps = Omit<ComponentProps<typeof TextArea>, "variant" | "className"> & {
  label: string
  description?: string
  error?: string
}

export default function TextAreaField({ label, description, error, onChange, ...rest }: TextAreaFieldProps) {
  const generatedId = useId()
  const id = rest.id ?? generatedId
  const descriptionId = `${id}-description`
  const errorId = `${id}-error`
  const countId = `${id}-count`
  const showCount = rest.maxLength !== undefined

  // A controlled value is counted as given; otherwise the count follows typing
  const [typedLength, setTypedLength] = useState(String(rest.defaultValue ?? "").length)
  const length = rest.value === undefined ? typedLength : String(rest.value).length

  const describedBy = [
    rest["aria-describedby"],
    description && descriptionId,
    error && errorId,
    showCount && countId,
  ]
    .filter(Boolean)
    .join(" ")

  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setTypedLength(event.target.value.length)
    onChange?.(event)
  }

  return (
    <div className={s.field}>
      <label className={s.label} htmlFor={id}>
        {label}
      </label>
      <TextArea
        {...rest}
        id={id}
        className={s.control}
        aria-invalid={error ? true : rest["aria-invalid"]}
        aria-describedby={describedBy || undefined}
        onChange={handleChange}
      />
      {(description || error || showCount) && (
        <div className={s.footer}>
          <div>
            {description && (
              <span id={descriptionId} className={s.description}>
                {description}
              </span>
            )}
            {error && (
              <span id={errorId} className={s.error}>
                {error}
              </span>
            )}
          </div>
          {showCount && (
            <span id={countId} className={s.count}>
              {length}/{rest.maxLength}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
