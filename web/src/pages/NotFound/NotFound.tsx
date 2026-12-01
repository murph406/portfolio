import { useNavigate } from "react-router"

import Button from "@components/elements/Button"
import Icon from "@components/elements/Icon"
import StatusCard from "@components/sections/StatusCard"
import fullName from "@lib/Name/fullName"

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
      <StatusCard code="404" title="Page Not Found" message="The link may be broken, or the page may have moved.">
        {canGoBack && (
          <Button variant="primary-outline" onClick={goBack}>
            <Icon name="back" />
            Go back
          </Button>
        )}
        <Button href="/">
          <Icon name="home" />
          Go home
        </Button>
      </StatusCard>
    </>
  )
}
