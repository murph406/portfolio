import resume from "@/generated/resume.json"

import ResumeBlock from "@components/sections/Resume/ResumeBlock"

import s from "../Resume.module.css"

export default function Education() {
  return (
    <ResumeBlock title="Education">
      {resume.education.map(({ school, degree, startDate, endDate }) => (
        <article key={school}>
          <h4 className={s.entryTitle}>{degree}</h4>
          <p className={s.meta}>
            {school} · {startDate} – {endDate}
          </p>
        </article>
      ))}
    </ResumeBlock>
  )
}
