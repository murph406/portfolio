// The ids a field's parts share, so the control can point at the text under it
export default function fieldIds(id: string) {
  return {
    description: `${id}-description`,
    error: `${id}-error`,
    count: `${id}-count`,
  }
}
