import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import siteContent from '@/data/siteContent.json';
import legal from '@/data/legal.json';

export const metadata: Metadata = {
  title: 'Imprint | Hair by Renee Klein',
  description: 'Legal and business information for Hair by Renee Klein, Porto, Portugal.',
  alternates: { canonical: '/imprint' },
};

const { site, contact } = siteContent;

// The same information in both languages: clients mostly read English, the law is Portuguese
const versions = [
  {
    lang: 'en',
    heading: 'Business information',
    labels: { name: 'Name', nif: 'Tax number (NIF)', address: 'Address', phone: 'Phone' },
    name: `${legal.name}, trading as ${site.name}`,
    emailLabel: 'Email for complaints and legal matters',
    emailNote:
      'Appointments can’t be made or changed by email. Please book online, call or message.',
    complaintsHeading: 'Complaints',
    complaints:
      'If something isn’t right, please get in touch first so it can be fixed. You can also file a complaint at any time in the official electronic complaints book:',
    complaintsProfile: `${site.name} in the complaints book`,
    disputesHeading: 'Consumer disputes',
    disputes:
      'If a dispute can’t be settled directly, consumers can take it to this alternative dispute resolution body:',
  },
  {
    lang: 'pt',
    heading: 'Informação legal',
    labels: { name: 'Nome', nif: 'NIF', address: 'Morada', phone: 'Telefone' },
    name: `${legal.name}, com o nome comercial ${site.name}`,
    emailLabel: 'Email para reclamações e assuntos legais',
    emailNote:
      'Não é possível fazer ou alterar marcações por email. Marque online, por telefone ou por mensagem.',
    complaintsHeading: 'Reclamações',
    complaints:
      'Se algo não correu bem, entre primeiro em contacto para que se possa resolver. Pode também apresentar uma reclamação, em qualquer altura, no Livro de Reclamações Eletrónico:',
    complaintsProfile: `${site.name} no Livro de Reclamações`,
    disputesHeading: 'Litígios de consumo',
    disputes:
      'Em caso de litígio que não seja possível resolver diretamente, o consumidor pode recorrer a esta entidade de resolução alternativa de litígios de consumo:',
  },
];

const linkClass = 'font-medium text-foreground underline underline-offset-4 hover:text-primary';
const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;

export default function ImprintPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto w-full max-w-7xl px-4 pb-20 pt-32 sm:px-6 md:pb-28 md:pt-40 lg:px-8">
        <h1 className="font-display text-display-lg font-medium">Imprint</h1>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {versions.map((v) => (
            <section
              key={v.lang}
              lang={v.lang}
              className="rounded-[2rem] border border-border bg-card p-7 text-[16px] leading-relaxed text-muted-foreground sm:p-9"
            >
              <h2 className="font-display text-3xl text-card-foreground">{v.heading}</h2>
              <dl className="mt-6 space-y-4 [&_dt]:text-[15px] [&_dd]:text-card-foreground">
                <div>
                  <dt>{v.labels.name}</dt>
                  <dd>{v.name}</dd>
                </div>
                <div>
                  <dt>{v.labels.nif}</dt>
                  <dd>{legal.nif}</dd>
                </div>
                <div>
                  <dt>{v.labels.address}</dt>
                  <dd>
                    {contact.venue}
                    <br />
                    {contact.addressLine1}
                    <br />
                    {contact.postalCode} {contact.city}, Portugal
                  </dd>
                </div>
                <div>
                  <dt>{v.labels.phone}</dt>
                  <dd>
                    <a href={telHref(contact.phone)} className={linkClass}>
                      {contact.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>{v.emailLabel}</dt>
                  <dd>
                    <a href={`mailto:${legal.email}`} className={linkClass}>
                      {legal.email}
                    </a>
                  </dd>
                  <dd className="!text-muted-foreground">{v.emailNote}</dd>
                </div>
              </dl>

              <h3 className="font-display mt-10 text-2xl text-card-foreground">
                {v.complaintsHeading}
              </h3>
              <p className="mt-3">{v.complaints}</p>
              <p className="mt-2">
                <a
                  href={legal.complaintsBook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  <span lang="pt">Livro de Reclamações</span> (livroreclamacoes.pt)
                </a>
              </p>
              {legal.complaintsBook.profileURL && (
                <p className="mt-2">
                  <a
                    href={legal.complaintsBook.profileURL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {v.complaintsProfile}
                  </a>
                </p>
              )}

              <h3 className="font-display mt-10 text-2xl text-card-foreground">
                {v.disputesHeading}
              </h3>
              <p className="mt-3">{v.disputes}</p>
              <address className="mt-2 not-italic">
                <a
                  href={legal.arbitration.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  <span lang="pt">{legal.arbitration.name}</span>
                </a>
                <br />
                {legal.arbitration.address}
                <br />
                <a href={telHref(legal.arbitration.phone)}>{legal.arbitration.phone}</a>
                <br />
                <a href={`mailto:${legal.arbitration.email}`}>{legal.arbitration.email}</a>
              </address>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
