import { portfolio } from '../../data/portfolio'

function About() {
  const { profile } = portfolio

  return (
    <div id="about" className="lg:col-span-6">
      <div className="flex flex-col gap-4">
        <div className="font-mono-meta text-xs uppercase tracking-wider text-[var(--ink-muted)]">
          06 / About
        </div>

        <h2 className="font-display text-xl font-bold tracking-tight text-[var(--ink)] sm:text-2xl">
          {profile.aboutHeading}
        </h2>

        <p className="text-[15px] leading-relaxed text-[var(--ink-secondary)]">
          {profile.aboutBio}
        </p>

        <div className="grid grid-cols-1 gap-x-5 gap-y-2 text-sm sm:grid-cols-2">
          {profile.rightNow.map((item) => (
            <div key={item.label} className="flex items-start gap-2">
              <span
                className="mt-0.5 shrink-0 font-mono-meta text-xs text-[var(--accent)]"
                aria-hidden="true"
              >
                →
              </span>
              <span>
                <strong>{item.label}:</strong> {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default About