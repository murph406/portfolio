import resume from "@/generated/resume.json"

import profile from "@assets/images/profile.jpg"
import Button from "@components/elements/Button"
import Icon from "@components/elements/Icon"
import fullName from "@lib/Name/fullName"

import s from "./Hero.module.css"

const { title, location } = resume.header
const downloadName = `${fullName.replaceAll(" ", "-")}-Resume.docx`
const repoUrl = "https://github.com/murph406/portfolio"

export default function Hero() {
  return (
    <section className={s.hero}>
      <div className={s.inner}>
        <div>
          <h1 className={s.name}>{fullName}</h1>
          <p className={s.role}>
            {title} · {location}
          </p>
        </div>
        <img className={s.photo} src={profile} alt={`Portrait of ${fullName}`} width={634} height={640} />
        <div>
          <h2 className={s.tagline}>
            I build it, ship it, and keep it <em>running</em>.
          </h2>
          <div className={s.actions}>
            <Button variant="on-primary" href="/resume.docx" download={downloadName}>
              <Icon name="download" />
              Download Resume
            </Button>
            <Button variant="on-primary-outline" href={repoUrl} target="_blank" rel="noreferrer">
              <Icon name="code" />
              View Code
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
