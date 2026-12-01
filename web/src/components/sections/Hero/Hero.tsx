import resume from "@/generated/resume.json"

import profile from "@assets/images/profile.jpg"
import Button from "@components/elements/Button"
import Icon from "@components/elements/Icon"
import PrimaryFill from "@components/elements/PrimaryFill"
import useRotatingIndex from "@hooks/useRotatingIndex"
import heroId from "@lib/Hero/heroId"
import fullName from "@lib/Name/fullName"
import downloadName from "@lib/Resume/downloadName"

import s from "./Hero.module.css"

const { title, location } = resume.header
const repoUrl = "https://github.com/murph406/portfolio"
const taglineDelay = 9000

const taglines = [
  <>
    I build it, ship it, and keep it <em>running</em>.
  </>,
  <>
    From first <em>commit</em> to production.
  </>,
  <>
    I build the interface and everything <em>behind</em> it.
  </>,
]

export default function Hero() {
  const activeTagline = useRotatingIndex(taglines.length, taglineDelay)

  return (
    <section id={heroId} className={s.hero}>
      <PrimaryFill className={s.inner}>
        <div>
          <h1 className={s.name}>{fullName}</h1>
          <p className={s.role}>
            {title} · {location}
          </p>
        </div>
        <img className={s.photo} src={profile} alt={`Portrait of ${fullName}`} width={634} height={640} />
        <div>
          <h2 className={s.tagline}>
            {/* Screen readers get one steady line; the changing ones are visual only */}
            <span className={s.srOnly}>{taglines[0]}</span>
            <span className={s.rotator} aria-hidden="true">
              {taglines.map((tagline, index) => (
                <span key={index} className={s.line} data-active={index === activeTagline}>
                  {tagline}
                </span>
              ))}
            </span>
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
      </PrimaryFill>
    </section>
  )
}
