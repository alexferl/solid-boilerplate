import { render } from "@solidjs/web"

import { Header } from "./components/Header.jsx"
import { Router } from "./router.jsx"
import "./style.css"

export function Layout(props) {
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

render(() => <App />, document.getElementById("app"))
