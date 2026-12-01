import type { ReactNode } from "react"

// A deliberately tiny Java highlighter: enough to make structure readable,
// no dependency, no parsing. Order matters: comments and strings first so
// keywords inside them are left alone.
const TOKEN = new RegExp(
    [
        String.raw`(?<comment>//[^\n]*)`,
        String.raw`(?<string>"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)')`,
        String.raw`(?<annotation>@(?!interface)\w+)`,
        String.raw`\b(?<keyword>abstract|boolean|break|byte|case|catch|char|class|continue|default|do|double|else|enum|extends|false|final|finally|float|for|if|implements|import|instanceof|int|interface|long|new|null|permits|private|protected|public|record|return|sealed|short|static|super|switch|this|throw|throws|true|try|var|void|while|yield)\b|@interface`,
    ].join("|"),
    "g",
)

export function highlightJava(code: string): ReactNode[] {
    const nodes: ReactNode[] = []
    let last = 0

    for (const match of code.matchAll(TOKEN)) {
        const kind = Object.entries(match.groups ?? {}).find(([, value]) => value !== undefined)?.[0] ?? "keyword"
        if (match.index > last) nodes.push(code.slice(last, match.index))
        nodes.push(
            <span key={match.index} className={`tok-${kind}`}>
                {match[0]}
            </span>,
        )
        last = match.index + match[0].length
    }

    if (last < code.length) nodes.push(code.slice(last))
    return nodes
}
