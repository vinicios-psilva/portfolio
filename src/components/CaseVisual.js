import { useState } from 'react';

function ExecutiveVisual() {
  return (
    <svg
      viewBox="0 0 640 360"
      className="case-svg-visual"
      role="img"
      aria-label="Representação visual de indicadores estratégicos de DRE, PMO e turnover"
    >
      <rect width="640" height="360" fill="#141416" />
      <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
        <line x1="40" y1="72" x2="600" y2="72" />
        <line x1="40" y1="152" x2="600" y2="152" />
        <line x1="40" y1="232" x2="600" y2="232" />
        <line x1="40" y1="304" x2="600" y2="304" />
      </g>
      <text x="40" y="48" fill="rgba(244,244,245,0.9)" fontSize="13" fontWeight="600" fontFamily="DM Sans, sans-serif">
        Visão Business Partner · DRE, PMO &amp; Turnover
      </text>
      {/* Clean executive metric columns */}
      <g fontFamily="DM Sans, sans-serif">
        <rect x="40" y="92" width="170" height="72" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" />
        <text x="58" y="118" fill="rgba(244,244,245,0.58)" fontSize="11">Custo de Contratação</text>
        <text x="58" y="146" fill="#60A5FA" fontSize="20" fontWeight="600">Modelo Analítico</text>

        <rect x="235" y="92" width="170" height="72" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" />
        <text x="253" y="118" fill="rgba(244,244,245,0.58)" fontSize="11">Impacto na Capacitação</text>
        <text x="253" y="146" fill="#E5A44C" fontSize="20" fontWeight="600">Perda Turnover</text>

        <rect x="430" y="92" width="170" height="72" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.1)" />
        <text x="448" y="118" fill="rgba(244,244,245,0.58)" fontSize="11">Portfólio &amp; Margem</text>
        <text x="448" y="146" fill="#F4F4F5" fontSize="20" fontWeight="600">DRE &amp; PMO</text>
      </g>
      {/* Waterfall / bridge bars */}
      <g>
        <rect x="64" y="218" width="58" height="86" rx="4" fill="#60A5FA" opacity="0.88" />
        <rect x="148" y="236" width="58" height="68" rx="4" fill="#93C5FD" opacity="0.65" />
        <rect x="232" y="202" width="58" height="102" rx="4" fill="#60A5FA" opacity="0.92" />
        <rect x="316" y="248" width="58" height="56" rx="4" fill="#E5A44C" opacity="0.85" />
        <rect x="400" y="214" width="58" height="90" rx="4" fill="#60A5FA" opacity="0.78" />
        <rect x="484" y="188" width="58" height="116" rx="4" fill="#E5A44C" opacity="0.92" />
      </g>
      <path d="M93 218 L177 236 L261 202 L345 248 L429 214 L513 188" fill="none" stroke="rgba(244,244,245,0.75)" strokeWidth="2" />
      <g fill="rgba(244,244,245,0.5)" fontSize="10" fontFamily="DM Sans, sans-serif" textAnchor="middle">
        <text x="93" y="324">M1</text>
        <text x="177" y="324">M2</text>
        <text x="261" y="324">M3</text>
        <text x="345" y="324">M4</text>
        <text x="429" y="324">M5</text>
        <text x="513" y="324">M6</text>
      </g>
    </svg>
  );
}

function SchemaVisual() {
  return (
    <svg
      viewBox="0 0 640 360"
      className="case-svg-visual"
      role="img"
      aria-label="Diagrama esquemático de arquitetura relacional e cloud"
    >
      <rect width="640" height="360" fill="#141416" />
      <text x="40" y="44" fill="rgba(244,244,245,0.9)" fontSize="13" fontWeight="600" fontFamily="DM Sans, sans-serif">
        Arquitetura Relacional &amp; Pipeline Cloud
      </text>
      {/* Connectors */}
      <g stroke="rgba(96,165,250,0.45)" strokeWidth="1.75" fill="none">
        <path d="M210 132 L255 132" />
        <path d="M210 242 L255 242" />
        <path d="M385 132 L430 185" />
        <path d="M385 242 L430 185" />
      </g>
      <g stroke="rgba(229,164,76,0.65)" strokeWidth="1.75" fill="none">
        <path d="M320 176 L320 198" />
      </g>
      {/* Table 1: Sources */}
      <g fontFamily="DM Sans, sans-serif">
        <rect x="40" y="92" width="170" height="80" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" />
        <text x="56" y="118" fill="#60A5FA" fontSize="12" fontWeight="600">SQL Server / PostgreSQL</text>
        <text x="56" y="139" fill="rgba(244,244,245,0.62)" fontSize="11">dim_colaborador · dim_curso</text>
        <text x="56" y="157" fill="rgba(244,244,245,0.62)" fontSize="11">fato_volumetria</text>

        <rect x="40" y="202" width="170" height="80" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" />
        <text x="56" y="228" fill="#E5A44C" fontSize="12" fontWeight="600">Supabase / MongoDB</text>
        <text x="56" y="249" fill="rgba(244,244,245,0.62)" fontSize="11">registros_operacionais</text>
        <text x="56" y="267" fill="rgba(244,244,245,0.62)" fontSize="11">logs_automacao</text>

        {/* Center ETL / Cloud */}
        <rect x="255" y="92" width="130" height="80" rx="10" fill="rgba(96,165,250,0.09)" stroke="rgba(96,165,250,0.35)" />
        <text x="320" y="124" fill="#F4F4F5" fontSize="12" fontWeight="600" textAnchor="middle">AWS Lambda</text>
        <text x="320" y="144" fill="rgba(244,244,245,0.68)" fontSize="11" textAnchor="middle">Python · ETL</text>

        <rect x="255" y="202" width="130" height="80" rx="10" fill="rgba(229,164,76,0.09)" stroke="rgba(229,164,76,0.35)" />
        <text x="320" y="234" fill="#F4F4F5" fontSize="12" fontWeight="600" textAnchor="middle">Power Query</text>
        <text x="320" y="254" fill="rgba(244,244,245,0.68)" fontSize="11" textAnchor="middle">Linguagem M · Azure</text>

        {/* Output */}
        <rect x="430" y="125" width="170" height="120" rx="10" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.18)" />
        <text x="448" y="154" fill="#F4F4F5" fontSize="12" fontWeight="600">Camada de Consumo</text>
        <text x="448" y="179" fill="#60A5FA" fontSize="11">Power BI · Real-Time</text>
        <text x="448" y="199" fill="#93C5FD" fontSize="11">Looker Studio</text>
        <text x="448" y="219" fill="#E5A44C" fontSize="11">Streamlit &amp; n8n</text>
      </g>
    </svg>
  );
}

export default function CaseVisual({ item, className = '' }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (item.visualType === 'executive') {
    return (
      <div className={`case-visual-frame ${className}`}>
        <ExecutiveVisual />
      </div>
    );
  }

  if (item.visualType === 'schema') {
    return (
      <div className={`case-visual-frame ${className}`}>
        <SchemaVisual />
      </div>
    );
  }

  if (!item.image || imgFailed) {
    return (
      <div className={`case-visual-frame case-visual-fallback ${className}`}>
        <div className="text-center px-3">
          <i className="bi bi-bar-chart-line fs-2 mb-2 d-block opacity-75" aria-hidden="true" />
          <span className="small fw-medium">{item.title}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`case-visual-frame ${className}`}>
      <img
        src={item.image}
        alt={item.imageAlt || item.title}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="case-visual-img"
      />
    </div>
  );
}
