import { type ChangeEvent, type ComponentProps, useState } from "react"

type Value = ComponentProps<"input">["value"]

// A controlled value is counted as given; otherwise the count follows typing
export default function useCharacterCount(value: Value, defaultValue: Value) {
  const [typedLength, setTypedLength] = useState(String(defaultValue ?? "").length)
  const length = value === undefined ? typedLength : String(value).length

  function countChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setTypedLength(event.target.value.length)
  }

  return [length, countChange] as const
}
