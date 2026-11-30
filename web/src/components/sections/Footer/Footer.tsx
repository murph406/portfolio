import resume from "@/generated/resume.json"

import LogoField from "@components/composites/LogoField"

import s from "./Footer.module.css"

const { title, location } = resume.header

export default function Footer() {
  return (
    <footer className={s.footer}>
      <LogoField />
      <p className={s.role}>
        {title} · {location}
      </p>
    </footer>
  )
}
