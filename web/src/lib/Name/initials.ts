import resume from "@/generated/resume.json"

const { firstName, lastName } = resume.header

export default `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
