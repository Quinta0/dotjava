// The Kanso Mesh texture: small L-shaped strokes that grow heavier and closer
// toward one edge. Purely decorative, never placed behind text.

const WIDTH = 480
const HEIGHT = 280
const CELL = 8

function buildPath() {
    const parts: string[] = []
    let x = 0
    while (x < WIDTH) {
        const t = x / WIDTH                // 0 at the left edge, 1 at the right
        const gap = CELL * (3 - 2 * t)     // density varies from 1x to 3x
        const arm = 3 + 2 * t
        for (let y = 0; y < HEIGHT; y += gap) {
            parts.push(`M${x.toFixed(1)} ${y.toFixed(1)}v${arm.toFixed(1)}h${arm.toFixed(1)}`)
        }
        x += gap
    }
    return parts.join("")
}

const PATH = buildPath()

export default function Mesh() {
    return (
        <svg className="mesh" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
            <defs>
                <linearGradient id="mesh-fade" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0" stopColor="currentColor" stopOpacity="0" />
                    <stop offset="1" stopColor="currentColor" stopOpacity="1" />
                </linearGradient>
            </defs>
            <path d={PATH} fill="none" stroke="url(#mesh-fade)" strokeWidth="1" />
        </svg>
    )
}
