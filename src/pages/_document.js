import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="pt-BR">
      <Head>
        <meta charSet="utf-8" />
        <meta
          name="description"
          content="Portfólio de Vinicios Pereira da Silva — Analista de Dados & Desenvolvedor Low-Code especializado em Power BI, Looker Studio, Python, SQL, AWS e automação."
        />
        <meta property="og:title" content="Vinicios Pereira — Análise de Dados & BI" />
        <meta
          property="og:description"
          content="6 anos de experiência em Business Intelligence, planejamento operacional, automação de processos e IA Generativa."
        />
        <link rel="icon" type="image/svg+xml" href="/logo-mark.svg" />
        <link rel="alternate icon" href="/favicon.ico" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300..700;1,9..40,300..700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
