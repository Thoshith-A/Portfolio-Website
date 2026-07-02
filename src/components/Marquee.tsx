interface Props {
  items: string[]
}

/** Infinite editorial marquee strip (CSS-driven; pauses for reduced motion). */
export default function Marquee({ items }: Props) {
  const doubled = [...items, ...items]
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee-track">
        {doubled.map((it, i) => (
          <span className="marquee-item" key={i}>
            {it}
            <span className="dot">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
