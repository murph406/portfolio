import Hero from "@components/sections/Hero"
import Resume from "@components/sections/Resume"
import fullName from "@lib/Name/fullName"

export default function Home() {
  return (
    <>
      <title>{`Portfolio | ${fullName}`}</title>
      <Hero />
      <Resume />
    </>
  )
}
