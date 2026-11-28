import { localizedAlternates, siteName, siteUrl } from '@/lib/seo';
import { pageSeo } from '@/lib/seo-copy';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  ClipboardList,
  ExternalLink,
  Globe2,
  Headphones,
  Laptop,
  MessageSquareText,
  Search,
  ShieldCheck,
  Store,
  UsersRound,
  Wrench,
} from 'lucide-react';
import { Shell } from '@/components/Shell';
import { t } from '@/lib/i18n';
import { homePageCopy } from '@/lib/home-page-copy';

const serviceIcons = [Globe2, Laptop, Store, Headphones, UsersRound];
const serviceAnchors = ['websites', 'pc-laptop', 'google-business', 'business-it', 'personal-it'];
const processIcons = [MessageSquareText, Search, ClipboardList, Wrench, ShieldCheck];

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${siteUrl}/#website`,
  url: `${siteUrl}/`,
  name: siteName,
  alternateName: ['TiLADYS', 'tiladys.com'],
  publisher: { '@id': `${siteUrl}/#business` },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { title, description } = pageSeo(locale, 'home');
  return {
    title: { absolute: `${siteName} | ${title}` },
    description,
    alternates: localizedAlternates(locale),
  };
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const c = t(locale);
  const extra = homePageCopy(locale);

  return (
    <Shell locale={locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      <section className="hero">
        <div>
          <span className="eyebrow">{extra.eyebrow}</span>
          <h1>{c.hero}</h1>
          <p>{c.sub}</p>
          <div className="actions">
            <Link className="primary" href="#services-heading">
              {extra.viewServices} <ArrowRight aria-hidden="true" />
            </Link>
            <Link className="secondary secondary--light" href={`/${locale}/contact`}>
              {c.header.getHelp}
            </Link>
          </div>
          <div className="trust">
            <span><ShieldCheck aria-hidden="true" />{extra.trust[0]}</span>
            <span>{extra.trust[1]}</span>
            <span>{extra.trust[2]}</span>
          </div>
        </div>
        <Image src="/hero/tiladys-hero.png" width={760} height={600} alt={extra.heroAlt} priority />
      </section>

      <section className="services-section section" aria-labelledby="services-heading">
        <div className="section-title">
          <small>{c.home.servicesKicker}</small>
          <h2 id="services-heading">
            {c.home.servicesTitle} <span>{c.home.servicesAccent}</span>
          </h2>
          <p>{c.home.servicesIntro}</p>
        </div>

        <div className="service-cards">
          {c.home.services.map((service, index) => {
            const Icon = serviceIcons[index];
            return (
              <article className="service-card" id={serviceAnchors[index]} key={service.title}>
                <div className="service-card__icon"><Icon aria-hidden="true" /></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>
                  {service.items.map((item: string) => (
                    <li key={item}><Check aria-hidden="true" size={16} />{item}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <Link className="primary services-section__button" href={`/${locale}/contact#contact-form`}>
          {c.home.ctaPrimary} <ArrowRight aria-hidden="true" size={18} />
        </Link>
      </section>

      {/* <section className="section alt">
        <div className="section-title">
          <small>{extra.projectsKicker}</small>
          <h2>{c.projects}</h2>
        </div>
        <div className="project-grid">
          {[2, 3, 4, 5].map((number, index) => (
            <article key={number}>
              <Image src={`/portfolio/placeholders/project-${number}.png`} width={550} height={330} alt={extra.projectCategories[index]} />
              <h3>{extra.projectCategories[index]}</h3>
              <p>{extra.projectPlaceholder}</p>
            </article>
          ))}
        </div>
        <Link className="secondary center" href={`/${locale}/portfolio`}>{extra.seeAllPortfolio}</Link>
      </section> */}

      <section className="process-section section" aria-labelledby="process-heading">
        <div className="section-title process-section__title">
          <small>{c.home.processKicker}</small>
          <h2 id="process-heading">{c.home.processTitle}</h2>
        </div>

        <ol className="process-steps">
          {c.home.processSteps.map((step, index) => {
            const Icon = processIcons[index];
            return (
              <li key={step.title} className="process-step">
                <div className="process-step__number">{index + 1}</div>
                <div className="process-step__icon"><Icon aria-hidden="true" /></div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="home-cta-wrap">
        <div className="home-cta">
          <div className="home-cta__icon"><Headphones aria-hidden="true" /></div>
          <div className="home-cta__copy">
            <h2>{c.home.ctaTitle}</h2>
            <p>{c.home.ctaText}</p>
          </div>
          <div className="home-cta__actions">
            <Link className="primary" href={`/${locale}/contact`}>
              {c.home.ctaPrimary} <ArrowRight aria-hidden="true" size={18} />
            </Link>
            <Link className="secondary secondary--light" href={`/${locale}/contact#contact-form`}>
              {c.home.ctaSecondary} <ExternalLink aria-hidden="true" size={17} />
            </Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}
