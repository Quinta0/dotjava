// Runs every lesson's code with `java Main.java` and checks it prints exactly
// the `output` shown on the site. Needs JDK 25+ and Node 22.18+.
//
//   npm run verify            all lessons
//   npm run verify -- loops   only lessons whose id contains "loops"

import { execFileSync } from "node:child_process"
import { mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { sections } from "../src/content/lessons.ts"

const filter = process.argv[2] ?? ""
let failures = 0
let checked = 0

for (const section of sections) {
    for (const lesson of section.lessons) {
        if (!lesson.id.includes(filter)) continue
        checked++

        const dir = mkdtempSync(join(tmpdir(), "dotjava-"))
        writeFileSync(join(dir, "Main.java"), lesson.code)

        let actual: string
        try {
            actual = execFileSync("java", ["Main.java"], {
                cwd: dir,
                encoding: "utf8",
                timeout: 30_000,
                stdio: ["ignore", "pipe", "pipe"],
            })
        } catch (error) {
            const { stdout = "", stderr = "" } = error as { stdout?: string; stderr?: string }
            actual = `${stdout}${stderr}`
        } finally {
            rmSync(dir, { recursive: true, force: true })
        }

        const expected = lesson.output.trim()
        actual = actual.replace(/\r\n/g, "\n").trim()

        if (actual === expected) {
            console.log(`  ok    ${section.id}/${lesson.id}`)
        } else {
            failures++
            console.log(`  FAIL  ${section.id}/${lesson.id}`)
            console.log(`        expected:\n${indent(expected)}`)
            console.log(`        actual:\n${indent(actual)}`)
        }
    }
}

console.log(`\n${checked - failures} of ${checked} examples match their output.`)
process.exit(failures > 0 ? 1 : 0)

function indent(text: string) {
    return text.split("\n").map((line) => `          ${line}`).join("\n")
}
