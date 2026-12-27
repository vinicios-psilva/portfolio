import { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CaseVisual from '@/components/CaseVisual';
import {
  PROFILE,
  HIGHLIGHTS,
  CASE_CATEGORIES,
  CASES,
  SKILL_GROUPS,
} from '@/data/portfolio';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [selectedCase, setSelectedCase] = useState(null);

  const filteredCases =
    activeCategory === 'Todos'
      ? CASES
      : CASES.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!selectedCase) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedCase(null);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCase]);

  return (
    <div className="vp-shell">
      <Header
        title="Home | Vinicios Pereira — Análise de Dados & BI"
        description="Portfólio de Vinicios Pereira da Silva: Business Intelligence, Power BI, Looker Studio, Python, SQL, AWS Lambda, People Analytics e automação com IA."
      />
      <Navbar />

      <main className="vp-main">
        {/* Hero */}
        <section className="container vp-container py-5 text-center">
          <div className="py-2 py-md-4 d-flex flex-column align-items-center">
            <p className="vp-kicker mb-3">
              {PROFILE.location} · AWS Certified Cloud Practitioner
            </p>
            <h1 className="vp-hero-title mb-3">{PROFILE.name}</h1>
            <p className="vp-hero-role mb-3">{PROFILE.role}</p>
            <p className="vp-hero-sub mb-4">{PROFILE.tagline}</p>

            <div className="d-flex flex-wrap justify-content-center gap-3 mb-4">
              <a href="#projetos" className="btn-primary-vp">
                Ver projetos de dados
              </a>
              <a
                href="/curriculo-vinicios-pereira.pdf"
                download="Curriculo-Vinicios-Pereira-da-Silva.pdf"
                className="btn-secondary-vp"
              >
                <i className="bi bi-download" aria-hidden="true" /> Baixar currículo
              </a>
              <Link href="/sobre" className="btn-secondary-vp">
                Experiência
              </Link>
            </div>

            <ul className="social-links" aria-label="Redes sociais e contato">
              <li>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-link"
                  aria-label="LinkedIn"
                >
                  <i className="bi bi-linkedin" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-link"
                  aria-label="GitHub"
                >
                  <i className="bi bi-github" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-link"
                  aria-label="WhatsApp"
                >
                  <i className="bi bi-whatsapp" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.emailHref}
                  className="social-icon-link"
                  aria-label="E-mail"
                >
                  <i className="bi bi-envelope" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </section>

        {/* Key Metrics Strip */}
        <section className="container vp-container pb-5" aria-label="Indicadores de experiência">
          <div className="vp-metrics-grid">
            {HIGHLIGHTS.map((item) => (
              <div key={item.label} className="text-center text-md-start">
                <div className="vp-metric-value tabular-nums">{item.value}</div>
                <div className="vp-metric-label">{item.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects & Cases (Data Analytics only) */}
        <section id="projetos" className="container vp-container py-4">
          <div className="d-flex flex-column flex-lg-row align-items-lg-end justify-content-between gap-3 mb-4">
            <div>
              <h2 className="vp-section-title mb-2">Análise de Dados &amp; Projetos</h2>
              <p className="vp-section-lead mb-0">
                Cases reais em Business Intelligence, monitoramento Real-Time, People Analytics,
                pipelines híbridos e automação com IA.
              </p>
            </div>

            <div className="vp-filter-bar" role="tablist" aria-label="Filtrar projetos por área">
              {CASE_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  className={`vp-filter-btn ${activeCategory === category ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="row g-4">
            {filteredCases.map((item) => (
              <div key={item.id} className="col-12 col-md-6 col-lg-4">
                <button
                  type="button"
                  className="vp-case-card"
                  onClick={() => setSelectedCase(item)}
                  aria-label={`Abrir detalhes do case ${item.title}`}
                >
                  <CaseVisual item={item} />
                  <div className="vp-case-body">
                    <div className="vp-case-meta mb-2">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.period}</span>
                    </div>
                    <h3 className="vp-case-title">{item.title}</h3>
                    <p className="vp-case-desc">{item.summary}</p>
                    <div className="vp-case-meta mt-3 tabular-nums">
                      <span>{item.tools.slice(0, 3).join(' · ')}</span>
                    </div>
                    <div className="vp-case-footer">
                      <span className="tabular-nums">{item.metric}</span>
                      <span>
                        Detalhes <i className="bi bi-arrow-right" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Tools & Stack */}
        <section id="ferramentas" className="container vp-container py-5 mt-3 vp-divider">
          <div className="mb-4">
            <h2 className="vp-section-title mb-2">Ferramentas &amp; Stack Tecnológica</h2>
            <p className="vp-section-lead mb-0">
              Ecossistema completo cobrindo ingestão, modelagem, visualização executiva,
              automação low-code, cloud e inteligência artificial aplicada.
            </p>
          </div>

          <div className="row g-4">
            {SKILL_GROUPS.map((group) => (
              <div key={group.id} className="col-12 col-md-6 col-lg-3">
                <div className="vp-skill-card">
                  <h3 className="vp-skill-title">{group.title}</h3>
                  <p className="vp-skill-desc">{group.description}</p>
                  <ul className="vp-skill-list">
                    {group.items.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact CTA */}
        <section className="container vp-container pt-2 pb-4">
          <div className="vp-contact-panel d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-4">
            <div>
              <h2 className="vp-section-title fs-4 mb-2">
                Vamos transformar dados em decisão?
              </h2>
              <p className="vp-section-lead mb-0">
                Disponível para conversas sobre projetos de BI, automação operacional,
                engenharia de dados e posições estratégicas em Análise de Dados.
              </p>
            </div>
            <div className="d-flex flex-wrap gap-3 flex-shrink-0">
              <a
                href={PROFILE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-vp"
              >
                <i className="bi bi-whatsapp" aria-hidden="true" /> WhatsApp
              </a>
              <a href={PROFILE.emailHref} className="btn-secondary-vp">
                <i className="bi bi-envelope" aria-hidden="true" /> E-mail
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Case detail modal */}
      {selectedCase && (
        <div
          className="vp-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedCase(null);
            }
          }}
        >
          <div className="vp-modal-dialog">
            <button
              type="button"
              className="vp-modal-close"
              aria-label="Fechar detalhes do projeto"
              onClick={() => setSelectedCase(null)}
            >
              <i className="bi bi-x-lg" aria-hidden="true" />
            </button>

            <CaseVisual item={selectedCase} />

            <div className="vp-modal-content">
              <div className="vp-case-meta mb-2">
                <span>{selectedCase.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedCase.organization}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedCase.period}</span>
              </div>

              <h2 id="case-modal-title" className="vp-section-title mb-3">
                {selectedCase.title}
              </h2>

              {selectedCase.imageNote && (
                <p className="vp-kicker mb-3">{selectedCase.imageNote}</p>
              )}

              <div className="vp-modal-section-label">Desafio</div>
              <p className="vp-modal-text">{selectedCase.challenge}</p>

              <div className="vp-modal-section-label">Solução &amp; Arquitetura</div>
              <p className="vp-modal-text">{selectedCase.solution}</p>

              <div className="vp-modal-section-label">Resultado</div>
              <p className="vp-modal-text">{selectedCase.result}</p>

              <div className="vp-modal-section-label">Ferramentas utilizadas</div>
              <p className="vp-case-meta mb-0">{selectedCase.tools.join(' · ')}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
