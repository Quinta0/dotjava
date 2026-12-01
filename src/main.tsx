import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { HashRouter } from "react-router-dom"
import "@fontsource/instrument-serif/latin-400.css"
import "@fontsource/jost/latin-400.css"
import "@fontsource/jost/latin-500.css"
import "@fontsource/geist-mono/latin-400.css"
import "@fontsource/geist-mono/latin-500.css"
import App from "./App"
import "./styles.css"

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <HashRouter>
            <App />
        </HashRouter>
    </StrictMode>,
)
