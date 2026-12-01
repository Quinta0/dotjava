import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { Mark, MoonIcon, SunIcon } from "@/components/icons"

type Theme = "light" | "dark"

function currentTheme(): Theme {
    const set = document.documentElement.dataset.theme
    if (set === "light" || set === "dark") return set
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

export default function TopBar() {
    const [scrolled, setScrolled] = useState(false)
    const [theme, setTheme] = useState<Theme>(currentTheme)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 0)
        onScroll()
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => window.removeEventListener("scroll", onScroll)
    }, [])

    function toggleTheme() {
        const next: Theme = theme === "dark" ? "light" : "dark"
        document.documentElement.dataset.theme = next
        try {
            localStorage.setItem("theme", next)
        } catch {
            // Storage can be unavailable; the choice just won't be remembered.
        }
        setTheme(next)
    }

    return (
        <header className="topbar" data-scrolled={scrolled}>
            <div className="container topbar-inner">
                <Link to="/" className="wordmark title-s" aria-label="Dot Java, home">
                    <Mark />
                    Dot Java
                </Link>
                <div className="topbar-actions">
                    <a className="topbar-link label" href="https://github.com/Quinta0/dotjava" target="_blank" rel="noreferrer">
                        GitHub
                    </a>
                    <button
                        type="button"
                        className="icon-button"
                        onClick={toggleTheme}
                        aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                    >
                        {theme === "dark" ? <SunIcon /> : <MoonIcon />}
                    </button>
                </div>
            </div>
        </header>
    )
}
