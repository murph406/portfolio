import { type ChangeEvent, type ComponentProps, useId } from "react"

import Field from "@components/composites/Field"
import TextArea from "@components/elements/TextArea"
import useCharacterCount from "@hooks/useCharacterCount"
import fieldDescribedBy from "@lib/Field/fieldDescribedBy"

type TextAreaFieldProps = Omit<ComponentProps<typeof TextArea>, "variant" | "className"> & {
  label: string
  description?: string
  error?: string
}

export default function TextAreaField({ label, description, error, onChange, ...rest }: TextAreaFieldProps) {
  const generatedId = useId()
  const id = rest.id ?? generatedId
  const showCount = rest.maxLength !== undefined
  const [length, countChange] = useCharacterCount(rest.value, rest.defaultValue)

  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    countChange(event)
    onChange?.(event)
  }

  return (
    <Field
      id={id}
      label={label}
      description={description}
      error={error}
      count={showCount ? `${length}/${rest.maxLength}` : undefined}>
      <TextArea
        {...rest}
        id={id}
        aria-invalid={error ? true : rest["aria-invalid"]}
        aria-describedby={fieldDescribedBy(id, {
          description,
          error,
          showCount,
          existing: rest["aria-describedby"],
        })}
        onChange={handleChange}
      />
    </Field>
  )
}
