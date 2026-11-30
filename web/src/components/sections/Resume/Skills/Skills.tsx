import resume from "@/generated/resume.json"

import ResumeBlock from "@components/sections/Resume/ResumeBlock"

import s from "./Skills.module.css"

export default function Skills() {
  return (
    <ResumeBlock title="Skills">
      <dl className={s.skills}>
        {resume.skills.map(({ label, items }) => (
          <div key={label}>
            <dt className={s.label}>{label}</dt>
            <dd className={s.items}>{items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </ResumeBlock>
  )
}
