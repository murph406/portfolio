// The page generate.mjs screenshots, filling the viewport: the Logo alone, or the link preview image with ?asset=og
import { createRoot } from "react-dom/client"

import Logo from "@components/elements/Logo"

import "@/styles/global/index.css"
import OgImage from "./OgImage"
import s from "./render.module.css"

const isOgImage = new URLSearchParams(window.location.search).get("asset") === "og"

createRoot(document.getElementById("root")!).render(isOgImage ? <OgImage /> : <Logo className={s.icon} />)
