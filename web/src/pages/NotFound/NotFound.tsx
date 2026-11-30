import { useNavigate } from "react-router"

import Button from "@components/elements/Button"
import fullName from "@lib/Name/fullName"

import s from "./NotFound.module.css"

export default function NotFound() {
  const navigate = useNavigate()
  // A fresh tab has nowhere to go back to
  const canGoBack = window.history.length > 1

  function goBack() {
    navigate(-1)
  }

  return (
    <>
      <title>{`Page not found | ${fullName}`}</title>
      <div className={s.page}>
        <div className={s.card}>
          <p className={s.code}>404</p>
          <h1 className={s.title}>Page Not Found</h1>
          <p className={s.message}>The link may be broken, or the page may have moved.</p>
          <div className={s.actions}>
            {canGoBack && (
              <Button variant="primary-outline" onClick={goBack}>
                Go back
              </Button>
            )}
            <Button href="/">Go home</Button>
          </div>
        </div>
      </div>
    </>
  )
}
