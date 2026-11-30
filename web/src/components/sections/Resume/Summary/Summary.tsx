import resume from "@/generated/resume.json"

import ResumeBlock from "@components/sections/Resume/ResumeBlock"

import s from "./Summary.module.css"

export default function Summary() {
  return (
    <ResumeBlock title="About me">
      <p className={s.text}>{resume.summary}</p>
    </ResumeBlock>
  )
}
