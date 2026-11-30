import LogoField from "@components/composites/LogoField"
import StatusCard from "@components/sections/StatusCard"
import fullName from "@lib/Name/fullName"

import s from "./Maintenance.module.css"

export default function Maintenance() {
  return (
    <>
      <title>{`Maintenance | ${fullName}`}</title>
      <header className={s.header}>
        <LogoField className={s.logo} />
      </header>
      <main className={s.page}>
        <StatusCard title="Down for Maintenance" message="A few updates are underway. Please check back soon." />
      </main>
    </>
  )
}
