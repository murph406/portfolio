import type { ComponentProps } from "react"

// With an href it's a real link, so downloads and navigation keep native link behavior
type ButtonProps =
  | (ComponentProps<"button"> & { href?: undefined })
  | (ComponentProps<"a"> & { href: string })

export default function Button(props: ButtonProps) {
  if (props.href !== undefined) return <a {...props} />

  const { type = "button", ...rest } = props
  return <button type={type} {...rest} />
}
