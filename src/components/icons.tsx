import type { SVGProps } from "react"

// Kanso icons: 24 px grid, 1.5 px stroke, butt caps, mitred joins, outline.
function Icon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="butt"
            strokeLinejoin="miter"
            aria-hidden="true"
            focusable="false"
            {...props}
        />
    )
}

export const ArrowRightIcon = () => (
    <Icon>
        <path d="M4 12h15M13 6l6 6-6 6" />
    </Icon>
)

export const ArrowLeftIcon = () => (
    <Icon>
        <path d="M20 12H5M11 6l-6 6 6 6" />
    </Icon>
)

export const CopyIcon = () => (
    <Icon>
        <path d="M8 8h12v12H8z" />
        <path d="M16 8V4H4v12h4" />
    </Icon>
)

export const CheckIcon = () => (
    <Icon>
        <path d="M4 12.5l5 5L20 6.5" />
    </Icon>
)

export const SunIcon = () => (
    <Icon>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" />
    </Icon>
)

export const MoonIcon = () => (
    <Icon>
        <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
    </Icon>
)

/** The ".J" mark, drawn rather than typeset so it matches everywhere. */
export const Mark = () => (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <rect width="32" height="32" rx="7" fill="var(--text)" />
        <circle cx="9" cy="23" r="2.25" fill="var(--canvas)" />
        <path d="M18 7.5h5.5v11a4.5 4.5 0 0 1-9 0" fill="none" stroke="var(--canvas)" strokeWidth="2.5" />
    </svg>
)
