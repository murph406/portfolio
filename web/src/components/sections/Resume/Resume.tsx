import resume from "@/generated/resume.json"

import s from "./Resume.module.css"

// The header block (name, location, email, website) is left out: the Hero already introduces me
const { summary, skills, experience, projects, volunteer, education } = resume

export default function Resume() {
  return (
    <section className={s.resume}>
      <h2 className={s.title}>Resume</h2>

      <div className={s.block}>
        <h3 className={s.heading}>Summary</h3>
        <p className={s.text}>{summary}</p>
      </div>

      <div className={s.block}>
        <h3 className={s.heading}>Skills</h3>
        <dl className={s.skills}>
          {skills.map(({ label, items }) => (
            <div key={label}>
              <dt className={s.label}>{label}</dt>
              <dd className={s.items}>{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={s.block}>
        <h3 className={s.heading}>Experience</h3>
        {experience.map(({ title, company, startDate, endDate, bullets }) => (
          <article key={`${company}-${startDate}`}>
            <h4 className={s.entry}>{title}</h4>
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
      </div>

      <div className={s.block}>
        <h3 className={s.heading}>Projects</h3>
        {projects.map(({ name, descriptor, startDate, endDate, bullets }) => (
          <article key={name}>
            <h4 className={s.entry}>{name}</h4>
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
      </div>

      <div className={s.block}>
        <h3 className={s.heading}>Volunteer</h3>
        {volunteer.map(({ organization, role, description }) => (
          <article key={organization}>
            <h4 className={s.entry}>{role}</h4>
            <p className={s.meta}>{organization}</p>
            <p className={s.text}>{description}</p>
          </article>
        ))}
      </div>

      <div className={s.block}>
        <h3 className={s.heading}>Education</h3>
        {education.map(({ school, degree, startDate, endDate }) => (
          <article key={school}>
            <h4 className={s.entry}>{degree}</h4>
            <p className={s.meta}>
              {school} · {startDate} – {endDate}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
