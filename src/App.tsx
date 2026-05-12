import { router } from "@components/Router"
import { RouterProvider } from "react-router-dom"

export const App = () => {

    return (
      <>
        <RouterProvider router={router} />
      </>
    )
}