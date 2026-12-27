import { PROFILE } from '@/data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container py-4">
        <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
          <div className="text-center text-md-start">
            <span className="site-footer-copy">
              © {year} {PROFILE.name}
            </span>
            <span className="site-footer-sep" aria-hidden="true">
              ·
            </span>
            <span className="site-footer-meta">{PROFILE.location}</span>
          </div>

          <div className="d-flex align-items-center gap-3">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-icon-link"
              aria-label="LinkedIn de Vinicios Pereira"
            >
              <i className="bi bi-linkedin" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-icon-link"
              aria-label="GitHub de Vinicios Pereira"
            >
              <i className="bi bi-github" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-icon-link"
              aria-label="WhatsApp de Vinicios Pereira"
            >
              <i className="bi bi-whatsapp" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.emailHref}
              className="footer-icon-link"
              aria-label="Enviar e-mail para Vinicios Pereira"
            >
              <i className="bi bi-envelope" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
