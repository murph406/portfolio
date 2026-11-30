import resume from "@/generated/resume.json"

import profile from "@assets/images/profile.jpg"
import Button from "@components/elements/Button"

import s from "./Hero.module.css"

const { name, location } = resume.header
const downloadName = `${name.replaceAll(" ", "-")}-Resume.docx`

export default function Hero() {
  return (
    <section className={s.hero}>
      <div className={s.inner}>
        <div>
          <h1 className={s.name}>{name}</h1>
          <p className={s.role}>Full stack software engineer · {location}</p>
        </div>
        <img className={s.photo} src={profile} alt={`Portrait of ${name}`} width={634} height={640} />
        <div>
          <h2 className={s.tagline}>
            I build it, ship it, and keep it <em>running</em>.
          </h2>
          <Button className={s.download} href="/resume.docx" download={downloadName}>
            Download resume
          </Button>
        </div>
      </div>
    </section>
  )
}
