import type { ReactNode } from "react"

import s from "./ResumeBlock.module.css"

type ResumeBlockProps = {
  title: string
  children: ReactNode
}

export default function ResumeBlock({ title, children }: ResumeBlockProps) {
  return (
    <div className={s.block}>
      <h3 className={s.heading}>{title}</h3>
      {children}
    </div>
  )
}
