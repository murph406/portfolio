import resume from "@/generated/resume.json"

import ResumeBlock from "@components/sections/Resume/ResumeBlock"

import s from "../Resume.module.css"

export default function Volunteer() {
  return (
    <ResumeBlock title="Volunteer">
      {resume.volunteer.map(({ organization, role, description }) => (
        <article key={organization}>
          <h4 className={s.entryTitle}>{role}</h4>
          <p className={s.meta}>{organization}</p>
          <p className={s.text}>{description}</p>
        </article>
      ))}
    </ResumeBlock>
  )
}
