import fieldIds from "@lib/Field/fieldIds"

type Parts = {
  description?: string
  error?: string
  showCount?: boolean
  // An aria-describedby the caller passed, kept in front
  existing?: string
}

// The control's aria-describedby: only the parts that are actually rendered
export default function fieldDescribedBy(id: string, { description, error, showCount, existing }: Parts) {
  const ids = fieldIds(id)
  const describedBy = [existing, description && ids.description, error && ids.error, showCount && ids.count]
    .filter(Boolean)
    .join(" ")

  return describedBy || undefined
}
