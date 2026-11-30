import type { ReactNode } from "react"

import s from "./StatusCard.module.css"

type StatusCardProps = {
  code?: string
  title: string
  message: string
  // The actions, usually Buttons
  children?: ReactNode
}

// A centered card for pages that have nothing else to show
export default function StatusCard({ code, title, message, children }: StatusCardProps) {
  return (
    <div className={s.page}>
      <div className={s.card}>
        {code && <p className={s.code}>{code}</p>}
        <h1 className={s.title}>{title}</h1>
        <p className={s.message}>{message}</p>
        {children && <div className={s.actions}>{children}</div>}
      </div>
    </div>
  )
}
