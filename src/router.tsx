import { createRouter } from "@solidjs/router"

import { NotFound } from "./pages/_404"
import { Home } from "./pages/Home"

export const Router = createRouter({
  routes: [
    { path: "/", component: Home },
    { path: "*404", component: NotFound },
  ],
})
