// The link preview image (og:image), laid out for a 1200x630 viewport
import resume from "@/generated/resume.json"

import profile from "@assets/images/profile.jpg"
import PrimaryFill from "@components/elements/PrimaryFill"
import fullName from "@lib/Name/fullName"

import s from "./OgImage.module.css"

const { title, location } = resume.header

export default function OgImage() {
  return (
    <PrimaryFill className={s.image}>
      <div>
        <h1 className={s.name}>{fullName}</h1>
        <p className={s.role}>{title}</p>
        <p className={s.location}>{location}</p>
      </div>
      <img className={s.photo} src={profile} alt="" />
    </PrimaryFill>
  )
}
