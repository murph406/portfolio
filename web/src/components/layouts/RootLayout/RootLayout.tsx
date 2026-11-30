import { Outlet } from "react-router"

import Footer from "@components/sections/Footer"
import Header from "@components/sections/Header"

import s from "./RootLayout.module.css"

export default function RootLayout() {
  return (
    <div className={s.layout}>
      <Header />
      <main className={s.main}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
