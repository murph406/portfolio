import { type ChangeEvent, type ComponentProps, useId } from "react"

import Field from "@components/composites/Field"
import TextInput from "@components/elements/TextInput"
import useCharacterCount from "@hooks/useCharacterCount"
import fieldDescribedBy from "@lib/Field/fieldDescribedBy"

type TextInputFieldProps = Omit<ComponentProps<typeof TextInput>, "variant" | "className"> & {
  label: string
  description?: string
  error?: string
}

export default function TextInputField({ label, description, error, onChange, ...rest }: TextInputFieldProps) {
  const generatedId = useId()
  const id = rest.id ?? generatedId
  const showCount = rest.maxLength !== undefined
  const [length, countChange] = useCharacterCount(rest.value, rest.defaultValue)

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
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
      <TextInput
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
