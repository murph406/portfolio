import resume from "@/generated/resume.json"

import Hero from "@components/sections/Hero"
import Resume from "@components/sections/Resume"

export default function Home() {
  return (
    <>
      <title>{`Portfolio | ${resume.header.name}`}</title>
      <Hero />
      <Resume />
    </>
  )
}
