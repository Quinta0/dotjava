import { Route, Routes } from "react-router-dom"
import TopBar from "@/components/TopBar"
import Footer from "@/components/Footer"
import Home from "@/pages/Home"
import Section from "@/pages/Section"

export default function App() {
    return (
        <>
            <a className="skip-link label" href="#main" onClick={focusMain}>
                Skip to content
            </a>
            <TopBar />
            <main id="main" tabIndex={-1}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/topic/:id" element={<Section />} />
                    <Route path="*" element={<Section />} />
                </Routes>
            </main>
            <Footer />
        </>
    )
}

// With a hash router, "#main" would be read as a route, so move focus by hand.
function focusMain(event: React.MouseEvent) {
    event.preventDefault()
    document.getElementById("main")?.focus()
}
