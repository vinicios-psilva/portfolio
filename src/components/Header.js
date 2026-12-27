import Head from 'next/head';

export default function Header({
  title = 'Vinicios Pereira | Análise de Dados & BI',
  description = 'Portfólio de Vinicios Pereira da Silva — Analista de Dados & Desenvolvedor Low-Code.',
}) {
  return (
    <Head>
      <title>{title}</title>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="description" content={description} />
    </Head>
  );
}
