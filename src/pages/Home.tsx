import { Link } from "react-router-dom"
import Mesh from "@/components/Mesh"
import { ArrowRightIcon } from "@/components/icons"
import { lessonCount, sections } from "@/content/lessons"

export default function Home() {
    function showRunSteps() {
        document.getElementById("run")?.scrollIntoView({ behavior: "smooth" })
    }

    return (
        <div className="container">
            <section className="hero">
                <div className="hero-copy">
                    <p className="badge">Java 25 · {lessonCount} lessons</p>
                    <h1 className="display-xl">Learn Java one small program at a time.</h1>
                    <p className="body-l secondary measure">
                        Short lessons, from your first line of code to records and pattern matching. Every
                        example is a complete program you can run, shown with exactly what it prints.
                    </p>
                    <div className="hero-actions">
                        <Link to={`/topic/${sections[0].id}`} className="button button-primary">
                            Start with the basics
                        </Link>
                        <button type="button" className="button-tertiary" onClick={showRunSteps}>
                            How to run the examples
                        </button>
                    </div>
                </div>
                <Mesh />
            </section>

            <hr className="character-line" />

            <section className="block" aria-labelledby="sections-title">
                <div className="block-head">
                    <h2 id="sections-title" className="badge">Sections</h2>
                </div>
                <ol className="rows">
                    {sections.map((section, index) => (
                        <li key={section.id}>
                            <Link to={`/topic/${section.id}`} className="row">
                                <span className="mono row-number">{String(index + 1).padStart(2, "0")}</span>
                                <span className="row-body">
                                    <span className="title-m">{section.title}</span>
                                    <span className="body-s">{section.summary}</span>
                                </span>
                                <span className="row-meta body-s tnum">
                                    <span>{section.lessons.length} lessons</span>
                                    <ArrowRightIcon />
                                </span>
                            </Link>
                        </li>
                    ))}
                </ol>
            </section>

            <section id="run" className="block" aria-labelledby="run-title">
                <div className="block-head">
                    <h2 id="run-title" className="display-m">Run any example</h2>
                </div>
                <ol className="steps">
                    <li className="step">
                        <span className="mono">01</span>
                        <h3 className="title-s">Install Java 25</h3>
                        <p className="body-s">
                            Any JDK 25 or newer works, for example{" "}
                            <a className="text-link" href="https://adoptium.net" target="_blank" rel="noreferrer">
                                Eclipse Temurin
                            </a>
                            . Check with <code className="inline-code">java -version</code>.
                        </p>
                    </li>
                    <li className="step">
                        <span className="mono">02</span>
                        <h3 className="title-s">Save the code</h3>
                        <p className="body-s">
                            Use the Copy button on any example and paste it into a file called{" "}
                            <code className="inline-code">Main.java</code>.
                        </p>
                    </li>
                    <li className="step">
                        <span className="mono">03</span>
                        <h3 className="title-s">Run it</h3>
                        <p className="body-s">
                            In a terminal, run <code className="inline-code">java Main.java</code>. No separate
                            compile step, no project setup.
                        </p>
                    </li>
                </ol>
            </section>
        </div>
    )
}
