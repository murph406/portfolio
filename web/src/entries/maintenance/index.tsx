// First, so the global `base` layer is declared before any component's layer
import "@/styles/global/index.css"

import { StrictMode } from "react"

import { createRoot } from "react-dom/client"

import Maintenance from "@pages/Maintenance"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Maintenance />
  </StrictMode>,
)
