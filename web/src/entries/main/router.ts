import { createBrowserRouter } from "react-router"

import RootLayout from "@components/layouts/RootLayout"
import Home from "@pages/Home"
import NotFound from "@pages/NotFound"
import RouteError from "@pages/RouteError"
import Theme from "@pages/Theme"

const router = createBrowserRouter([
  {
    Component: RootLayout,
    // Catches errors in the layout itself, which takes the header and footer with it
    ErrorBoundary: RouteError,
    children: [
      {
        // A page's error shows inside the layout, keeping the header and footer
        ErrorBoundary: RouteError,
        children: [
          { path: "/", Component: Home },
          { path: "/theme", Component: Theme },
          { path: "*", Component: NotFound },
        ],
      },
    ],
  },
])

export default router
