import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import siteContent from '@/data/siteContent.json';
import legal from '@/data/legal.json';

export const metadata: Metadata = {
  title: 'Privacy notice | Hair by Renee Klein',
  description: 'How Hair by Renee Klein, in Porto, Portugal, uses and protects personal data.',
  alternates: { canonical: '/privacy' },
};

const { contact, site } = siteContent;

type Section = { heading: string; paragraphs?: string[]; items?: { term: string; text: string }[] };
type Version = { lang: string; title: string; updated: string; sections: Section[] };

const address = `${contact.addressLine1}, ${contact.postalCode} ${contact.city}, Portugal`;

// Keep both languages in step, and update the date when the content changes.
// If a service is added or replaced (hosting, booking, analytics), it must be changed here too.
const versions: Version[] = [
  {
    lang: 'en',
    title: 'Privacy notice',
    updated: 'Last updated: 19 December 2026',
    sections: [
      {
        heading: 'Who is responsible',
        paragraphs: [
          `${legal.name}, trading as ${site.name}, ${address}, is responsible for your personal data (the “controller”).`,
          `For privacy questions or requests, write to ${legal.email}. Appointments can’t be made or changed by email.`,
        ],
      },
      {
        heading: 'What is used, and why',
        items: [
          {
            term: 'Booking an appointment',
            text: 'Your name, contact details, chosen service and appointment time, to arrange and provide the appointment. Legal basis: our contract with you. Without these details, a booking can’t be made.',
          },
          {
            term: 'Calls, SMS and WhatsApp',
            text: 'Your phone number and what you write, to answer you and arrange appointments. Legal basis: our contract with you, or steps you ask for before one.',
          },
          {
            term: 'Allergies and sensitivities',
            text: 'If you choose to share these, they are used only to make your service safe. Legal basis: your explicit consent, which you can withdraw at any time.',
          },
          {
            term: 'Invoices and payments',
            text: 'Invoice details, such as your name and tax number if you give them. Legal basis: tax law.',
          },
          {
            term: 'Complaints',
            text: 'Your contact details and what happened, to reply and resolve the problem. Legal basis: legal obligations and our legitimate interest in handling disputes.',
          },
          {
            term: 'Visiting this website',
            text: 'The web server processes your IP address, browser type and the pages requested, to deliver the site and keep it secure. Legal basis: our legitimate interest in running a secure website.',
          },
          {
            term: 'Visitor statistics',
            text: 'We use Umami, hosted by the website’s developer, to see which pages are visited. It records the page, the referring site, browser, device type, language and approximate location. Your IP address is used to work out the location and to create a code that counts visits, but is not stored with the statistics. Legal basis: our legitimate interest in understanding how the site is used.',
          },
          {
            term: 'Google reviews',
            text: 'Some public Google reviews are shown with the reviewer’s public name. Legal basis: our legitimate interest in showing clients’ opinions. If one is yours and you want it removed, just ask.',
          },
        ],
      },
      {
        heading: 'Cookies',
        paragraphs: [
          'This website sets no cookies, and shows no ads. The statistics tool checks your browser for an opt-out setting, and stores nothing on your device.',
          'The Google map loads only if you click “Show the map”. Google then receives your IP address and may set cookies.',
          'The booking page, WhatsApp, Instagram and Google are separate websites with their own cookies and privacy policies.',
        ],
      },
      {
        heading: 'Who receives data',
        items: [
          {
            term: 'Setmore',
            text: 'Runs the online booking page and stores appointments.',
          },
          {
            term: 'DigitalOcean',
            text: 'Hosts the website (United States) and the visitor statistics (Germany).',
          },
          {
            term: 'The website’s developer',
            text: 'Maintains the website and the statistics.',
          },
          { term: 'WhatsApp (Meta)', text: 'If you contact us there.' },
          { term: 'Google', text: 'If you load the map.' },
          {
            term: 'Accountants and authorities',
            text: 'Where the law requires it, such as for tax or complaints.',
          },
        ],
        paragraphs: ['Your data is never sold.'],
      },
      {
        heading: 'Data outside the EU',
        paragraphs: [
          'Some of these companies process data in the United States. DigitalOcean relies on the EU–US Data Privacy Framework, with the European Commission’s standard contractual clauses as a fallback. Setmore acts under a data processing addendum. Write to us for more information about these safeguards.',
        ],
      },
      {
        heading: 'How long data is kept',
        items: [
          {
            term: 'Bookings and messages',
            text: 'While you are a client, and afterwards only as long as needed to handle questions or claims.',
          },
          {
            term: 'Allergies and sensitivities',
            text: 'Until you withdraw consent or stop being a client.',
          },
          { term: 'Invoices', text: 'For the period required by tax law.' },
          {
            term: 'Complaints',
            text: 'Until resolved, and then for as long as the law requires.',
          },
          { term: 'Server logs', text: 'Only as long as needed for security and troubleshooting.' },
          {
            term: 'Visitor statistics',
            text: 'As long as they are useful for comparing visits over time.',
          },
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: [
          'You can ask to see, correct, delete or receive a copy of your data, or to limit how it is used. You can withdraw consent at any time, which doesn’t affect earlier use.',
          'You can object to any use based on legitimate interest, including visitor statistics.',
          'No decisions about you are made automatically.',
          'You can also complain to the Portuguese data protection authority, the Comissão Nacional de Proteção de Dados (cnpd.pt), or to the authority where you live in the EU.',
        ],
      },
    ],
  },
  {
    lang: 'pt',
    title: 'Aviso de privacidade',
    updated: 'Última atualização: 19 de dezembro de 2026',
    sections: [
      {
        heading: 'Quem é responsável',
        paragraphs: [
          `${legal.name}, com o nome comercial ${site.name}, ${address}, é responsável pelo tratamento dos seus dados pessoais.`,
          `Para questões ou pedidos sobre privacidade, escreva para ${legal.email}. Não é possível fazer ou alterar marcações por email.`,
        ],
      },
      {
        heading: 'Que dados são usados e porquê',
        items: [
          {
            term: 'Marcações',
            text: 'O seu nome, contactos, serviço escolhido e hora da marcação, para organizar e prestar o serviço. Fundamento: o contrato consigo. Sem estes dados não é possível fazer a marcação.',
          },
          {
            term: 'Chamadas, SMS e WhatsApp',
            text: 'O seu número de telefone e o que escreve, para lhe responder e combinar marcações. Fundamento: o contrato consigo ou diligências prévias a seu pedido.',
          },
          {
            term: 'Alergias e sensibilidades',
            text: 'Se optar por as partilhar, são usadas apenas para que o serviço seja seguro. Fundamento: o seu consentimento explícito, que pode retirar a qualquer momento.',
          },
          {
            term: 'Faturas e pagamentos',
            text: 'Dados de faturação, como o nome e o NIF, se os indicar. Fundamento: a lei fiscal.',
          },
          {
            term: 'Reclamações',
            text: 'Os seus contactos e o que aconteceu, para responder e resolver o problema. Fundamento: obrigações legais e o interesse legítimo em tratar litígios.',
          },
          {
            term: 'Visitas a este site',
            text: 'O servidor trata o seu endereço IP, o tipo de navegador e as páginas pedidas, para apresentar o site e mantê-lo seguro. Fundamento: o interesse legítimo em manter um site seguro.',
          },
          {
            term: 'Estatísticas de visitas',
            text: 'Usamos o Umami, alojado pelo responsável técnico pelo site, para saber que páginas são visitadas. Regista a página, o site de origem, o navegador, o tipo de dispositivo, o idioma e a localização aproximada. O seu endereço IP é usado para determinar a localização e criar um código que conta as visitas, mas não é guardado com as estatísticas. Fundamento: o interesse legítimo em compreender a utilização do site.',
          },
          {
            term: 'Avaliações do Google',
            text: 'São mostradas algumas avaliações públicas do Google com o nome público de quem as escreveu. Fundamento: o interesse legítimo em mostrar a opinião dos clientes. Se uma delas for sua e quiser que seja retirada, basta pedir.',
          },
        ],
      },
      {
        heading: 'Cookies',
        paragraphs: [
          'Este site não instala cookies nem mostra publicidade. A ferramenta de estatísticas verifica se o seu navegador tem uma opção de exclusão e não guarda nada no seu dispositivo.',
          'O mapa do Google só é carregado se clicar em “Show the map”. Nesse caso, o Google recebe o seu endereço IP e pode instalar cookies.',
          'A página de marcações, o WhatsApp, o Instagram e o Google são sites independentes, com os seus próprios cookies e políticas de privacidade.',
        ],
      },
      {
        heading: 'Quem recebe os dados',
        items: [
          {
            term: 'Setmore',
            text: 'Gere a página de marcações online e guarda as marcações.',
          },
          {
            term: 'DigitalOcean',
            text: 'Aloja o site (Estados Unidos) e as estatísticas de visitas (Alemanha).',
          },
          {
            term: 'Responsável técnico pelo site',
            text: 'Faz a manutenção do site e das estatísticas.',
          },
          { term: 'WhatsApp (Meta)', text: 'Se nos contactar por essa via.' },
          { term: 'Google', text: 'Se carregar o mapa.' },
          {
            term: 'Contabilistas e autoridades',
            text: 'Quando a lei o exige, por exemplo em matéria fiscal ou de reclamações.',
          },
        ],
        paragraphs: ['Os seus dados nunca são vendidos.'],
      },
      {
        heading: 'Dados fora da UE',
        paragraphs: [
          'Algumas destas empresas tratam dados nos Estados Unidos. A DigitalOcean baseia-se no Quadro de Privacidade de Dados UE-EUA e, em alternativa, nas cláusulas contratuais-tipo da Comissão Europeia. A Setmore atua ao abrigo de uma adenda sobre tratamento de dados. Escreva-nos para obter mais informações sobre estas garantias.',
        ],
      },
      {
        heading: 'Durante quanto tempo são guardados',
        items: [
          {
            term: 'Marcações e mensagens',
            text: 'Enquanto for cliente e, depois, apenas o tempo necessário para tratar questões ou reclamações.',
          },
          {
            term: 'Alergias e sensibilidades',
            text: 'Até retirar o consentimento ou deixar de ser cliente.',
          },
          { term: 'Faturas', text: 'Durante o prazo exigido pela lei fiscal.' },
          {
            term: 'Reclamações',
            text: 'Até estarem resolvidas e, depois, durante o prazo exigido por lei.',
          },
          {
            term: 'Registos do servidor',
            text: 'Apenas o tempo necessário para segurança e resolução de problemas.',
          },
          {
            term: 'Estatísticas de visitas',
            text: 'Enquanto forem úteis para comparar visitas ao longo do tempo.',
          },
        ],
      },
      {
        heading: 'Os seus direitos',
        paragraphs: [
          'Pode pedir para consultar, corrigir, apagar ou receber uma cópia dos seus dados, ou para limitar a sua utilização. Pode retirar o consentimento a qualquer momento, sem afetar a utilização anterior.',
          'Pode opor-se a qualquer utilização baseada no interesse legítimo, incluindo as estatísticas de visitas.',
          'Não são tomadas decisões automatizadas a seu respeito.',
          'Pode também apresentar queixa à Comissão Nacional de Proteção de Dados (cnpd.pt) ou à autoridade do país da UE onde vive.',
        ],
      },
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto w-full max-w-7xl px-4 pb-20 pt-32 sm:px-6 md:pb-28 md:pt-40 lg:px-8">
        <h1 className="font-display text-display-lg font-medium">Privacy</h1>
        <p lang="pt" className="mt-4 text-[16px] lg:hidden">
          <a href="#pt" className="underline underline-offset-4">
            Ler em português
          </a>
        </p>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {versions.map((v) => (
            <article
              key={v.lang}
              id={v.lang}
              lang={v.lang}
              className="scroll-mt-24 rounded-[2rem] border border-border bg-card p-7 text-[16px] leading-relaxed text-muted-foreground [overflow-wrap:anywhere] sm:p-9"
            >
              <h2 className="font-display text-3xl text-card-foreground">{v.title}</h2>
              <p className="mt-2 text-[15px]">{v.updated}</p>
              {v.sections.map((section) => (
                <section key={section.heading} className="mt-10">
                  <h3 className="font-display text-2xl text-card-foreground">{section.heading}</h3>
                  {section.items && (
                    <dl className="mt-3 space-y-3">
                      {section.items.map((item) => (
                        <div key={item.term}>
                          <dt className="font-semibold text-card-foreground">{item.term}</dt>
                          <dd>{item.text}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {section.paragraphs?.map((text) => (
                    <p key={text} className="mt-3">
                      {text}
                    </p>
                  ))}
                </section>
              ))}
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
