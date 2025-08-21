import Section from '@/components/Section'
import ContactForm from '@/components/ContactForm'
import { site, about, experience, projects, skills, education } from '@/content/data'

export default function Page() {
  return (
    <main>
      <header className="py-14 md:py-20">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{site.name}</h1>
          <p className="mt-2 text-lg text-neutral-600">{site.role}</p>
          <p className="mt-4 max-w-2xl text-neutral-700">{site.headline}</p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-neutral-700">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-neutral-100 hover:bg-neutral-200">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </header>

      <Section id="about" title="About">
        <p className="text-neutral-800 leading-relaxed">{about.summary}</p>
      </Section>

      <Section id="experience" title="Experience">
        <ul className="space-y-6">
          {experience.map((job) => (
            <li key={`${job.company}-${job.period}`} className="rounded-lg border border-neutral-200 p-4">
              <div className="flex flex-col md:flex-row md:justify-between md:items-baseline gap-1">
                <div>
                  <p className="font-medium">{job.role}</p>
                  <p className="text-neutral-700">{job.company}</p>
                </div>
                <p className="text-neutral-600 text-sm">{job.period}</p>
              </div>
              <ul className="mt-3 list-disc pl-6 text-neutral-800 space-y-1">
                {job.bullets.map((b, idx) => (
                  <li key={idx}>{b}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="projects" title="Projects">
        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((p) => (
            <div key={p.name} className="rounded-lg border border-neutral-200 p-4">
              <h3 className="font-semibold text-lg">{p.name}</h3>
              <p className="mt-2 text-neutral-800">{p.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="text-xs px-2 py-1 rounded bg-neutral-100">{t}</span>
                ))}
              </div>
              {p.links && (
                <div className="mt-4 flex gap-3 text-sm">
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} className="text-primary hover:opacity-80" target="_blank" rel="noreferrer">{l.label}</a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </Section>

      <Section id="skills" title="Skills">
        <div className="flex flex-wrap gap-2">
          {skills.map((s) => (
            <span key={s} className="px-3 py-1.5 rounded-md bg-neutral-100">{s}</span>
          ))}
        </div>
      </Section>

      <Section id="education" title="Education">
        <ul className="space-y-4">
          {education.map((e) => (
            <li key={`${e.school}-${e.period}`} className="rounded-lg border border-neutral-200 p-4">
              <p className="font-medium">{e.school}</p>
              <p className="text-neutral-700">{e.degree}</p>
              <p className="text-neutral-600 text-sm">{e.period}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="contact" title="Contact">
        <ContactForm />
      </Section>

      <footer className="py-10">
        <div className="mx-auto max-w-4xl px-4 text-sm text-neutral-600">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </div>
      </footer>
    </main>
  )
}

