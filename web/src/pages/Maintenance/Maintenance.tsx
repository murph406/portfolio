import LogoField from "@components/composites/LogoField"
import fullName from "@lib/Name/fullName"

import s from "./Maintenance.module.css"

export default function Maintenance() {
  return (
    <>
      <title>{`Maintenance | ${fullName}`}</title>
      <main className={s.page}>
        <LogoField />
        <p className={s.message}>Down for maintenance. Back soon.</p>
      </main>
    </>
  )
}
