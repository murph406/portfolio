import resume from "@/generated/resume.json"

import ResumeBlock from "@components/sections/Resume/ResumeBlock"

import s from "../Resume.module.css"

export default function Projects() {
  return (
    <ResumeBlock title="Projects">
      {resume.projects.map(({ name, descriptor, startDate, endDate, bullets }) => (
        <article key={name}>
          <h4 className={s.entryTitle}>{name}</h4>
          <p className={s.meta}>
            {descriptor} · {startDate} – {endDate}
          </p>
          <ul className={s.bullets}>
            {bullets.map(({ text }) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </article>
      ))}
    </ResumeBlock>
  )
}
