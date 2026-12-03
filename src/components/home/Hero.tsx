import { ArrowRight, Download, ExternalLink } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { profile, resume, socialLinks } from '../../data/profile'
import Container from '../ui/Container'
import NeuralField from './NeuralField'

const ease = [0.22, 1, 0.36, 1] as const

export default function Hero() {
  const reduce = useReducedMotion()
  // Each child of the text column rises in turn; the side card follows.
  const rise = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay: 0.1 + i * 0.1, ease },
        }

  return (
    <section aria-labelledby="hero-heading" className="hero-surface relative overflow-hidden border-b border-line">
      <div aria-hidden="true" className="hero-aurora">
        <span />
        <span />
        <span />
      </div>
      <NeuralField />
      <Container size="lg" className="relative py-20 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-16">
          <div>
            {/* On small screens the side card sits below the buttons, so the
                photo also appears here, next to the eyebrow. */}
            <motion.div {...rise(0)} className="flex items-center gap-4 lg:block">
              <img
                src={profile.photo.src}
                alt={profile.photo.alt}
                width={512}
                height={512}
                className="size-16 shrink-0 rounded-full border border-line-strong object-cover sm:size-20 lg:hidden"
              />
              <p className="eyebrow">Applied AI/ML Engineering</p>
            </motion.div>

            <motion.h1
              {...rise(1)}
              id="hero-heading"
              className="mt-6 max-w-3xl text-4xl leading-[1.05] sm:text-5xl lg:text-6xl"
            >
              <span className="text-gradient">{profile.name}</span>
              <span className="mt-5 block text-lg font-medium tracking-normal text-balance text-ink-muted sm:text-xl lg:text-2xl">
                {profile.headline}
              </span>
            </motion.h1>

            <motion.p {...rise(2)} className="mt-8 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {profile.intro}
            </motion.p>

            <motion.div {...rise(3)} className="mt-10 flex flex-wrap items-center gap-3">
              <Link to="/projects" className="btn-primary group">
                View Projects
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>

              {resume.available ? (
                <a href={resume.href} download className="btn-secondary">
                  Download Resume
                  <Download className="size-4" aria-hidden="true" />
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  className="inline-flex cursor-not-allowed items-center gap-2 rounded-md border border-dashed border-line-strong px-5 py-2.5 text-sm font-medium text-ink-subtle"
                >
                  Download Resume
                  <Download className="size-4" aria-hidden="true" />
                </span>
              )}
            </motion.div>

            {resume.available ? null : (
              <p className="mt-3 max-w-md text-xs text-ink-subtle">
                The resume PDF is not published yet. Adding{' '}
                <code className="font-mono">public/resume.pdf</code> enables this download
                automatically.
              </p>
            )}

            <motion.ul {...rise(4)} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6">
              {socialLinks.map((link) =>
                link.available && link.href ? (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
                    >
                      {link.label}
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ) : (
                  <li key={link.id} className="text-sm text-ink-subtle">
                    {link.label}{' '}
                    <span className="font-mono text-xs tracking-[0.12em] uppercase">
                      (link pending)
                    </span>
                  </li>
                ),
              )}
            </motion.ul>
          </div>

          <motion.aside
            className="lg:sticky lg:top-24 lg:self-start"
            {...(reduce
              ? {}
              : {
                  initial: { opacity: 0, y: 28, scale: 0.98 },
                  animate: { opacity: 1, y: 0, scale: 1 },
                  transition: { duration: 0.9, delay: 0.35, ease },
                })}
          >
            <div className="surface-card spotlight card-lift p-6 backdrop-blur-sm">
              <div className="border-b border-line pb-5">
                <img
                  src={profile.photo.src}
                  alt=""
                  aria-hidden="true"
                  width={512}
                  height={512}
                  className="hidden aspect-square w-full rounded-lg border border-line object-cover ring-1 ring-accent/30 ring-offset-4 ring-offset-surface-raised lg:block"
                />
                <p className="text-sm font-medium text-ink lg:mt-5">{profile.name}</p>
                <p className="text-xs text-ink-muted">{profile.role}</p>
              </div>

              <dl className="mt-5 space-y-4">
                {profile.focusAreas.map((area) => (
                  <div key={area.label}>
                    <dt className="font-mono text-[0.65rem] tracking-[0.18em] text-ink-muted uppercase">
                      {area.label}
                    </dt>
                    <dd className="mt-1 text-sm text-ink-muted">{area.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.aside>
        </div>
      </Container>
    </section>
  )
}
