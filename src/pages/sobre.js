import Header from '@/components/Header';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  PROFILE,
  EXPERIENCES,
  SKILL_GROUPS,
  EDUCATION,
  CERTIFICATIONS,
} from '@/data/portfolio';

export default function Sobre() {
  return (
    <div className="vp-shell">
      <Header
        title="Sobre Mim | Vinicios Pereira — Analista de Dados"
        description="Currículo e trajetória profissional de Vinicios Pereira da Silva: 6 anos em BI, planejamento operacional, automação e AWS."
      />
      <Navbar />

      <main className="vp-main">
        {/* Summary */}
        <section className="container vp-container py-5">
          <div className="row g-4 align-items-stretch">
            <div className="col-12 col-lg-8">
              <div className="vp-surface-panel h-100">
                <p className="vp-kicker mb-2">
                  {PROFILE.location} · {PROFILE.phoneDisplay}
                </p>
                <h1 className="vp-hero-title fs-1 mb-2">{PROFILE.name}</h1>
                <p className="vp-hero-role mb-4">{PROFILE.role}</p>
                <p className="vp-modal-text mb-0">{PROFILE.summary}</p>
              </div>
            </div>

            <div className="col-12 col-lg-4">
              <div className="vp-surface-panel h-100 d-flex flex-column justify-content-between gap-4">
                <div>
                  <h2 className="vp-skill-title mb-3">Formação &amp; Certificação</h2>

                  {EDUCATION.map((edu) => (
                    <div key={edu.title} className="mb-3 pb-3 border-bottom border-secondary border-opacity-25">
                      <div className="fw-semibold text-white">{edu.title}</div>
                      <div className="small text-white-50 mt-1">{edu.institution}</div>
                      <div className="small mt-1" style={{ color: 'var(--vp-accent)' }}>
                        {edu.status}
                      </div>
                    </div>
                  ))}

                  {CERTIFICATIONS.map((cert) => (
                    <div key={cert.title}>
                      <div className="fw-semibold text-white">{cert.title}</div>
                      <div className="small text-white-50 mt-1">{cert.issuer}</div>
                      <p className="small text-white-50 mt-2 mb-0">{cert.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="d-flex flex-column gap-2">
                  <a
                    href="/curriculo-vinicios-pereira.pdf"
                    download="Curriculo-Vinicios-Pereira-da-Silva.pdf"
                    className="btn-primary-vp w-100"
                  >
                    <i className="bi bi-download" aria-hidden="true" /> Baixar currículo (PDF)
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary-vp w-100"
                  >
                    <i className="bi bi-linkedin" aria-hidden="true" /> LinkedIn
                  </a>
                  <a href={PROFILE.emailHref} className="btn-secondary-vp w-100">
                    <i className="bi bi-envelope" aria-hidden="true" /> {PROFILE.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Timeline */}
        <section className="container vp-container pb-5">
          <div className="mb-4">
            <h2 className="vp-section-title mb-2">Experiência Profissional</h2>
            <p className="vp-section-lead mb-0">
              Evolução contínua de operação e planejamento até liderança técnica de BI,
              automação e soluções com IA.
            </p>
          </div>

          <div className="vp-surface-panel">
            {EXPERIENCES.map((exp) => (
              <article key={`${exp.company}-${exp.role}`} className="vp-exp-item">
                <div className="d-flex flex-column flex-md-row align-items-md-baseline justify-content-between gap-1">
                  <div>
                    <h3 className="vp-exp-role mb-1">{exp.role}</h3>
                    <div className="vp-case-meta">
                      <span>{exp.company}</span>
                      <span aria-hidden="true">·</span>
                      <span>{exp.location}</span>
                    </div>
                  </div>
                  <div className="vp-case-meta tabular-nums">{exp.period}</div>
                </div>

                <ul className="vp-exp-bullets">
                  {exp.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Competencies */}
        <section className="container vp-container pb-5">
          <div className="mb-4">
            <h2 className="vp-section-title mb-2">Competências Técnicas</h2>
          </div>

          <div className="row g-4">
            {SKILL_GROUPS.map((group) => (
              <div key={group.id} className="col-12 col-md-6">
                <div className="vp-skill-card">
                  <h3 className="vp-skill-title">{group.title}</h3>
                  <p className="vp-skill-desc">{group.description}</p>
                  <p className="small text-white mb-0">{group.items.join(' · ')}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
