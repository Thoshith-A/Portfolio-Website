import { useEffect, useRef } from 'react'
import SplitText from './SplitText'
import Reveal from './Reveal'
import { projects } from '../data/projects'
import { useStore } from '../lib/store'

/**
 * Selected work. Each flagship project is presented like a luxury product
 * page. Hovering a project nudges the artifact toward that project's accent
 * by reporting a chapter index into the store.
 */
export default function Work() {
  return (
    <section id="work" className="section" aria-label="Selected work">
      <div className="container">
        <Reveal>
          <p className="section-index">05 — Selected Work</p>
        </Reveal>
        {/* keeps the heading outline intact (h1 → h2 → h3 project names) */}
        <h2 className="sr-only">Selected work</h2>

        {projects.map((p) => (
          <WorkItem key={p.index} project={p} />
        ))}
      </div>
    </section>
  )
}

function WorkItem({ project }: { project: (typeof projects)[number] }) {
  const ref = useRef<HTMLDivElement>(null)
  const setChapter = useStore((s) => s.setChapter)

  // optional: report into view (kept lightweight; artifact morph is scroll-driven)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (e) => e[0].isIntersecting && setChapter(Number(project.index)),
      { threshold: 0.5 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [project.index, setChapter])

  const name = <SplitText lines={[project.name]} as="h3" className="work-name" />

  return (
    <div ref={ref} className="work-item">
      <p className="label-mono" style={{ marginBottom: '1.4rem' }}>
        {project.meta}
      </p>
      {project.link ? (
        <a
          className="work-name-link"
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="hover"
          aria-label={`Visit ${project.name} (opens in a new tab)`}
        >
          {name}
        </a>
      ) : (
        name
      )}
      <p className="work-tagline">{project.tagline}</p>
      <Reveal delay={0.05}>
        <p className="work-desc" style={{ marginTop: '1.6rem' }}>
          {project.description}
        </p>
        <div className="role-tags" style={{ marginTop: '1.4rem' }}>
          {project.stack.map((s) => (
            <span className="chip" key={s}>
              {s}
            </span>
          ))}
        </div>
        {project.link && (
          <a
            className="work-visit"
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
          >
            View live <span className="arrow">↗</span>
          </a>
        )}
      </Reveal>
    </div>
  )
}
