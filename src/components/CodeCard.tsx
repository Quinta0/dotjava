import { useEffect, useMemo, useState } from "react"
import { highlightJava } from "@/lib/highlight"
import { CheckIcon, CopyIcon } from "@/components/icons"

type Props = {
    code: string
    output: string
}

export default function CodeCard({ code, output }: Props) {
    const [copied, setCopied] = useState(false)
    const highlighted = useMemo(() => highlightJava(code), [code])

    useEffect(() => {
        if (!copied) return
        const timer = setTimeout(() => setCopied(false), 2000)
        return () => clearTimeout(timer)
    }, [copied])

    async function copy() {
        try {
            await navigator.clipboard.writeText(code)
            setCopied(true)
        } catch {
            // Clipboard can be blocked (e.g. insecure context); the code is still selectable.
        }
    }

    return (
        <figure className="code-card">
            <div className="code-head">
                <span className="label">Main.java</span>
                <button type="button" className="copy-button" onClick={copy} data-copied={copied}>
                    {copied ? <CheckIcon /> : <CopyIcon />}
                    <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
                </button>
            </div>
            <pre className="code">
                <code>{highlighted}</code>
            </pre>
            <div className="output">
                <span className="badge">Output</span>
                <pre>
                    <samp>{output}</samp>
                </pre>
            </div>
        </figure>
    )
}
