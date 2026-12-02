import { createRouter } from "@solidjs/router"
import { NotFound } from "./pages/_404.jsx"
import { Home } from "./pages/Home/index.jsx"

export const Router = createRouter({
  routes: [
    { path: "/", component: Home },
    { path: "*404", component: NotFound },
  ],
})
