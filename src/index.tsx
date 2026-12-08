import { render } from "@solidjs/web"
import type { ParentComponent } from "solid-js"

import { Header } from "./components/Header"
import { Router } from "./router"
import "./style.css"

export const Layout: ParentComponent = (props) => {
  return (
    <>
      <Header />
      <main>{props.children}</main>
    </>
  )
}

export function App() {
  return <Router>{(props) => <Layout {...props} />}</Router>
}

const root = document.getElementById("app")
if (!root) throw new Error("Missing #app element")

render(() => <App />, root)
