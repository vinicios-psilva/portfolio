import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Logo from '@/components/Logo';
import { PROFILE } from '@/data/portfolio';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/sobre', label: 'Sobre' },
  { href: '/blog', label: 'Artigos' },
];

export default function Navbar() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [router.pathname]);

  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <Link href="/" className="site-brand-link" aria-label="Página inicial - Vinicios Pereira">
          <Logo />
        </Link>

        <nav className="site-nav-desktop" aria-label="Navegação principal">
          {NAV_LINKS.map((item) => {
            const isActive = router.pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`site-nav-link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="site-header-actions">
          <a
            href={PROFILE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-vp"
          >
            Contato
          </a>

          <button
            type="button"
            className="site-menu-toggle"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <i className={`bi ${menuOpen ? 'bi-x-lg' : 'bi-list'}`} aria-hidden="true" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav-drawer" className="site-nav-mobile" aria-label="Menu mobile">
          <div className="container py-3 d-flex flex-column gap-2">
            {NAV_LINKS.map((item) => {
              const isActive = router.pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`site-nav-mobile-link ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={PROFILE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-vp text-center mt-2"
            >
              Entrar em contato
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
