import Button from "@components/elements/Button"
import Icon from "@components/elements/Icon"
import StatusCard from "@components/sections/StatusCard"
import fullName from "@lib/Name/fullName"

function reload() {
  window.location.reload()
}

// Shown by the router when a route throws. Error details stay in the console
export default function RouteError() {
  return (
    <>
      <title>{`Something went wrong | ${fullName}`}</title>
      <StatusCard code="Oops" title="Something Went Wrong" message="An unexpected error occurred. Reloading may fix it.">
        <Button variant="primary-outline" onClick={reload}>
          <Icon name="retry" />
          Reload
        </Button>
        <Button href="/">
          <Icon name="home" />
          Go home
        </Button>
      </StatusCard>
    </>
  )
}
