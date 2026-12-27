import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ARTICLES, PROFILE } from '@/data/portfolio';

const CATEGORIES = ['Todos', ...Array.from(new Set(ARTICLES.map((a) => a.category)))];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [selectedArticle, setSelectedArticle] = useState(null);

  const filteredArticles =
    activeCategory === 'Todos'
      ? ARTICLES
      : ARTICLES.filter((article) => article.category === activeCategory);

  useEffect(() => {
    if (!selectedArticle) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedArticle(null);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedArticle]);

  return (
    <div className="vp-shell">
      <Header
        title="Artigos | Vinicios Pereira — Análise de Dados & BI"
        description="Notas técnicas sobre Business Intelligence, Power BI, Looker Studio, pipelines híbridos, Cálculo de Erlang, People Analytics e automação com IA."
      />
      <Navbar />

      <main className="vp-main">
        <section className="container vp-container py-5">
          <div className="d-flex flex-column flex-lg-row align-items-lg-end justify-content-between gap-3 mb-4">
            <div>
              <p className="vp-kicker mb-2">Notas técnicas · {PROFILE.shortName}</p>
              <h1 className="vp-hero-title fs-1 mb-2">Artigos sobre Dados</h1>
              <p className="vp-section-lead mb-0">
                Bastidores de arquitetura, decisões práticas de BI, automação e planejamento
                operacional.
              </p>
            </div>

            <div className="vp-filter-bar" role="tablist" aria-label="Filtrar artigos por tema">
              {CATEGORIES.map((category) => (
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
            <div className="col-12 col-lg-8">
              <div className="row g-4">
                {filteredArticles.map((article) => (
                  <div key={article.id} className="col-12 col-md-6">
                    <button
                      type="button"
                      className="vp-case-card"
                      onClick={() => setSelectedArticle(article)}
                      aria-label={`Ler artigo ${article.title}`}
                    >
                      <div className="case-visual-frame">
                        <img
                          src={article.image}
                          alt={article.imageAlt}
                          referrerPolicy="no-referrer"
                          className="case-visual-img"
                        />
                      </div>
                      <div className="vp-case-body">
                        <div className="vp-case-meta mb-2">
                          <span>{article.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{article.readTime}</span>
                        </div>
                        <h2 className="vp-case-title">{article.title}</h2>
                        <p className="vp-case-desc">{article.summary}</p>
                        <div className="vp-case-footer">
                          <span className="text-white-50">{article.date}</span>
                          <span>
                            Ler artigo <i className="bi bi-arrow-right" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <aside className="col-12 col-lg-4">
              <div className="vp-surface-panel position-sticky" style={{ top: '92px' }}>
                <h2 className="vp-skill-title mb-3">Posts recentes</h2>
                <div>
                  {ARTICLES.map((article) => (
                    <button
                      key={article.id}
                      type="button"
                      className="vp-recent-link"
                      onClick={() => setSelectedArticle(article)}
                    >
                      <img
                        src={article.image}
                        alt={article.imageAlt}
                        referrerPolicy="no-referrer"
                        className="vp-recent-thumb"
                      />
                      <div>
                        <div className="small fw-semibold text-white">{article.title}</div>
                        <div className="vp-case-meta mt-1">{article.date}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer />

      {/* Article reader modal */}
      {selectedArticle && (
        <div
          className="vp-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedArticle(null);
            }
          }}
        >
          <div className="vp-modal-dialog">
            <button
              type="button"
              className="vp-modal-close"
              aria-label="Fechar artigo"
              onClick={() => setSelectedArticle(null)}
            >
              <i className="bi bi-x-lg" aria-hidden="true" />
            </button>

            <div className="case-visual-frame">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.imageAlt}
                referrerPolicy="no-referrer"
                className="case-visual-img"
              />
            </div>

            <div className="vp-modal-content">
              <div className="vp-case-meta mb-2">
                <span>{selectedArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedArticle.date}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedArticle.readTime}</span>
              </div>

              <h2 id="article-modal-title" className="vp-section-title mb-4">
                {selectedArticle.title}
              </h2>

              {selectedArticle.content.map((paragraph, index) => (
                <p key={index} className="vp-modal-text">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
