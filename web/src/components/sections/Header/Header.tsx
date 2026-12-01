import { useRef } from "react"

import { useLocation } from "react-router"

import LogoField from "@components/composites/LogoField"
import Button from "@components/elements/Button"
import Icon from "@components/elements/Icon"
import useHandleNavigate from "@hooks/useHandleNavigate"
import useScrollShrink from "@hooks/useScrollShrink"
import fullName from "@lib/Name/fullName"
import downloadName from "@lib/Resume/downloadName"

import s from "./Header.module.css"

export default function Header() {
  const headerRef = useRef<HTMLElement>(null)
  useScrollShrink(headerRef)

  const handleNavigate = useHandleNavigate()
  const isHome = useLocation().pathname === "/"

  return (
    <header ref={headerRef} className={s.header}>
      <div className={s.statusBar} />
      <div className={s.backdrop} />
      <div className={s.content}>
        <button
          type="button"
          role="link"
          className={s.homeLink}
          aria-label={`${fullName} portfolio, home`}
          onClick={handleNavigate("/")}>
          <LogoField />
        </button>
        {isHome && (
          <div className={s.resume}>
            <Button className={s.resumeButton} href="/resume.docx" download={downloadName} aria-label="Download resume">
              <Icon name="download" />
              Download Resume
            </Button>
          </div>
        )}
      </div>
    </header>
  )
}
