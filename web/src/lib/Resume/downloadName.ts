import fullName from "@lib/Name/fullName"

// The file name a visitor gets, not the one it's served as
const downloadName = `${fullName.replaceAll(" ", "-")}-Resume.docx`

export default downloadName
