import { type ComponentProps, useId } from "react"

import Field from "@components/composites/Field"
import Select from "@components/elements/Select"
import fieldDescribedBy from "@lib/Field/fieldDescribedBy"

type SelectFieldProps = Omit<ComponentProps<typeof Select>, "variant" | "className"> & {
  label: string
  description?: string
  error?: string
}

export default function SelectField({ label, description, error, ...rest }: SelectFieldProps) {
  const generatedId = useId()
  const id = rest.id ?? generatedId

  return (
    <Field id={id} label={label} description={description} error={error}>
      <Select
        {...rest}
        id={id}
        aria-invalid={error ? true : rest["aria-invalid"]}
        aria-describedby={fieldDescribedBy(id, { description, error, existing: rest["aria-describedby"] })}
      />
    </Field>
  )
}
