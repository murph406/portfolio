import type { ComponentProps } from "react"

import s from "./Blockquote.module.css"

type BlockquoteProps = ComponentProps<"blockquote"> & {
  // Who or what is quoted; `cite` stays the native source URL
  source?: string
}

export default function Blockquote({ source, className, ...rest }: BlockquoteProps) {
  const classes = [s.blockquote, className].filter(Boolean).join(" ")

  // The source sits outside the quote, since it isn't part of the quoted words
  return (
    <figure className={classes}>
      <blockquote {...rest} className={s.quote} />
      {source && (
        <figcaption className={s.source}>
          <cite>{source}</cite>
        </figcaption>
      )}
    </figure>
  )
}
