import type { ComponentType, SVGProps } from "react"

import { ArrowLeft, CodeXml, Download, House, RotateCw } from "lucide-react"

import s from "./Icon.module.css"

// The only place that knows the icon library. Any SVG component fits an entry
const icons = {
  back: ArrowLeft,
  code: CodeXml,
  download: Download,
  home: House,
  retry: RotateCw,
} satisfies Record<string, ComponentType<SVGProps<SVGSVGElement>>>

type IconProps = {
  name: keyof typeof icons
  className?: string
}

// Decorative only: the text beside it has to carry the meaning
export default function Icon({ name, className }: IconProps) {
  const Svg = icons[name]
  const classes = [s.icon, className].filter(Boolean).join(" ")

  return <Svg className={classes} aria-hidden="true" focusable="false" />
}
