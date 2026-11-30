// First, so the global `base` layer is declared before any component's layer
import "@/styles/global/index.css"

import { StrictMode } from "react"

import { createRoot } from "react-dom/client"

import { RouterProvider } from "react-router/dom"

import router from "./router"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
