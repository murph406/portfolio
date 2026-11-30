import Education from "./Education"
import Experience from "./Experience"
import Projects from "./Projects"
import s from "./Resume.module.css"
import Skills from "./Skills"
import Summary from "./Summary"
import Volunteer from "./Volunteer"

// The JSON's header block (name, location, email, website) is left out: the Hero already introduces me
export default function Resume() {
  return (
    <section className={s.resume}>
      <h2 className={s.title}>Resume</h2>
      <Summary />
      <Skills />
      <Experience />
      <Projects />
      <Volunteer />
      <Education />
    </section>
  )
}
