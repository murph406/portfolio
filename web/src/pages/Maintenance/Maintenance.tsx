import resume from "@/generated/resume.json"

import LogoField from "@components/composites/LogoField"

import s from "./Maintenance.module.css"

export default function Maintenance() {
  return (
    <>
      <title>{`Maintenance | ${resume.header.name}`}</title>
      <main className={s.page}>
        <LogoField />
        <p className={s.message}>Down for maintenance. Back soon.</p>
      </main>
    </>
  )
}
