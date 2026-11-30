import resume from "@/generated/resume.json"

const { firstName, lastName } = resume.header

export default `${firstName} ${lastName}`
