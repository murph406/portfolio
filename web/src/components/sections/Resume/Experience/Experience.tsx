import resume from "@/generated/resume.json"

import ResumeBlock from "@components/sections/Resume/ResumeBlock"

import s from "../Resume.module.css"

export default function Experience() {
  return (
    <ResumeBlock title="Experience">
      {resume.experience.map(({ title, company, startDate, endDate, bullets }) => (
        <article key={`${company}-${startDate}`}>
          <h4 className={s.entryTitle}>{title}</h4>
          <p className={s.meta}>
            {company} · {startDate} – {endDate}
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
