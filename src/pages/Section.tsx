import { useEffect, useState } from "react"
import { Link, useParams, useSearchParams } from "react-router-dom"
import CodeCard from "@/components/CodeCard"
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons"
import { findSection, sections } from "@/content/lessons"

export default function Section() {
    const { id } = useParams<{ id: string }>()
    const [searchParams, setSearchParams] = useSearchParams()
    const section = findSection(id)
    const index = section ? sections.indexOf(section) : -1
    const [active, setActive] = useState(section?.lessons[0]?.id)

    // Open at the lesson named in ?lesson=..., otherwise at the top.
    useEffect(() => {
        const target = searchParams.get("lesson")
        const element = target ? document.getElementById(target) : null
        if (element) element.scrollIntoView()
        else window.scrollTo(0, 0)
        setActive(section?.lessons[0]?.id)
        // Only when the section changes; in-page jumps are handled by jumpTo.
    }, [id])

    // Light the side-nav item for the lesson currently being read.
    useEffect(() => {
        if (!section) return
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.find((entry) => entry.isIntersecting)
                if (visible) setActive(visible.target.id)
            },
            { rootMargin: "-20% 0px -70% 0px" },
        )
        for (const lesson of section.lessons) {
            const element = document.getElementById(lesson.id)
            if (element) observer.observe(element)
        }
        return () => observer.disconnect()
    }, [section])

    if (!section) {
        return (
            <div className="container empty">
                <p className="badge tertiary">Not found</p>
                <h1 className="display-m">{id ? `There’s no section called “${id}”.` : "This page doesn’t exist."}</h1>
                <Link to="/" className="button button-primary">See all sections</Link>
            </div>
        )
    }

    function jumpTo(lessonId: string) {
        document.getElementById(lessonId)?.scrollIntoView({ behavior: "smooth" })
        setSearchParams({ lesson: lessonId }, { replace: true })
    }

    const previous = sections[index - 1]
    const next = sections[index + 1]
    const number = index + 1

    return (
        <div className="container section-layout">
            <nav className="sidenav" aria-label="Lessons">
                <div className="sidenav-group">
                    <span className="badge">In this section</span>
                    <ul>
                        {section.lessons.map((lesson) => (
                            <li key={lesson.id}>
                                <button
                                    type="button"
                                    className="nav-item body-s"
                                    aria-current={active === lesson.id ? "location" : undefined}
                                    onClick={() => jumpTo(lesson.id)}
                                >
                                    {lesson.title}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="sidenav-group">
                    <span className="badge">Sections</span>
                    <ul>
                        {sections.map((other) => (
                            <li key={other.id}>
                                <Link
                                    to={`/topic/${other.id}`}
                                    className="nav-item body-s"
                                    aria-current={other.id === section.id ? "page" : undefined}
                                >
                                    {other.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </nav>

            <div className="section-main">
                <header className="section-head">
                    <p className="badge">
                        Section {number} of {sections.length}
                    </p>
                    <h1 className="display-l">{section.title}</h1>
                    <p className="body-l secondary measure">{section.summary}</p>
                </header>

                <hr className="character-line" />

                {section.lessons.map((lesson, lessonIndex) => (
                    <article key={lesson.id} id={lesson.id} className="lesson" aria-labelledby={`${lesson.id}-title`}>
                        <div className="lesson-head">
                            <span className="mono lesson-number">
                                {number}.{lessonIndex + 1}
                            </span>
                            <h2 id={`${lesson.id}-title`} className="headline">
                                {lesson.title}
                            </h2>
                            <p className="body-l measure">{lesson.summary}</p>
                        </div>
                        <CodeCard code={lesson.code} output={lesson.output} />
                        <p className="lesson-notes measure">{lesson.notes}</p>
                    </article>
                ))}

                <nav className="pager" aria-label="Sections">
                    {previous && (
                        <Link to={`/topic/${previous.id}`} className="button-tertiary">
                            <ArrowLeftIcon />
                            &nbsp;{previous.title}
                        </Link>
                    )}
                    {next ? (
                        <Link to={`/topic/${next.id}`} className="button button-primary pager-next">
                            Next: {next.title}
                            <ArrowRightIcon />
                        </Link>
                    ) : (
                        <Link to="/" className="button button-primary pager-next">
                            Back to all sections
                        </Link>
                    )}
                </nav>
            </div>
        </div>
    )
}
