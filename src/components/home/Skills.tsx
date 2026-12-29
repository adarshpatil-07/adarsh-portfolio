import { portfolio } from '../../data/portfolio'

function Skills() {
  return (
    <div id="skills" className="space-y-8 lg:col-span-5">
      <div>
        <div className="mb-1 font-mono-meta text-xs text-[var(--ink-muted)]">04 / Technical Stack</div>
        <h2 className="mb-4 font-display text-xl font-bold tracking-tight text-[var(--ink)] sm:text-2xl">Skills</h2>

        <div className="surface space-y-4 rounded-xl p-5">
          {portfolio.skills.map((skillGroup) => (
            <div key={skillGroup.group}>
              <div className="mb-2 font-mono-meta text-xs text-[var(--ink-muted)]">{skillGroup.group}</div>
              <div className="flex flex-wrap gap-1.5">
                {skillGroup.items.map((skill) => (
                  <span key={skill} className="surface-muted rounded-md px-2.5 py-1 text-xs font-medium text-[var(--ink)]">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Skills
