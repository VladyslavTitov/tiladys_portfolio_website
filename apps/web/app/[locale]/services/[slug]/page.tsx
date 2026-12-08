import { publicProductCatalogueEnabled } from '@/lib/public-product-catalogue';
import {ServiceExtras} from '@/components/services/ServiceExtras';
import { PublishedProducts } from '@/components/PublishedProducts';
import { Suspense } from 'react';
import Link from 'next/link';
import { SelectedWork } from '@/components/SelectedWork';
import {rebuildCopy} from '@/lib/rebuild-copy';
import { pcServiceArea, serviceAreaCopy } from '@/lib/service-area';
import { organizationStructuredData, jsonLd } from '@/lib/business';
import { notFound, permanentRedirect } from 'next/navigation';
import { ServiceDetail } from '@/components/services/ServiceDetail';
import { Shell } from '@/components/Shell';
import { getPublicPrices } from '@/lib/public-prices';
import { localizedMetadata, siteUrl } from '@/lib/seo';
import { isLegacyServiceId, isServiceId, legacyServiceRedirects, serviceById, serviceCopy, serviceIds, ui } from '@/lib/services';

export function generateStaticParams() { return serviceIds.map((slug) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isServiceId(slug)) return { robots: { index: false, follow: true } };
  const copy = serviceCopy(slug, locale);
  return localizedMetadata({ locale, pathname: `services/${slug}`, title: slug === 'pc-laptop' ? serviceAreaCopy(locale).title : locale === 'de' && slug === 'websites' ? 'Webdesign & Website-Erstellung in Mülheim an der Ruhr' : copy.metaTitle, description: slug === 'pc-laptop' ? serviceAreaCopy(locale).description : locale === 'de' && slug === 'websites' ? 'TiLADYS erstellt und betreut responsive Websites für Unternehmen und Selbstständige in Mülheim an der Ruhr.' : copy.metaDescription, image: serviceById[slug].detailImage ?? serviceById[slug].image });
}

export default async function ServicePage({ params, searchParams }: { params: Promise<{ locale: string; slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { locale, slug } = await params;
  if (isLegacyServiceId(slug)) {
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(await searchParams)) {
      if (Array.isArray(value)) value.forEach((item) => query.append(key, item));
      else if (value !== undefined) query.set(key, value);
    }
    const replacement = legacyServiceRedirects[slug];
    permanentRedirect(`/${locale}/services${replacement ? `/${replacement}` : ''}${query.size ? `?${query}` : ''}`);
  }
  if (!isServiceId(slug)) notFound();
  const sections = slug === 'websites' || slug === 'pc-laptop' ? [] : await getPublicPrices();
  const service = serviceById[slug];
  const copy = serviceCopy(slug, locale);
  const common = ui(locale);
  const area = rebuildCopy(locale);
  const url = `${siteUrl}/${locale}/services/${slug}`;
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'Service', name: copy.title, description: copy.short, url, provider: { '@id': organizationStructuredData['@id'] }, ...(slug === 'pc-laptop' ? { areaServed: pcServiceArea } : {}), hasOfferCatalog: { '@type': 'OfferCatalog', name: copy.title, itemListElement: copy.groups?.map((group) => ({ '@type': 'OfferCatalog', name: group.title, itemListElement: group.items.map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })) })) } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: common.breadcrumb, item: `${siteUrl}/${locale}/services` },
      { '@type': 'ListItem', position: 2, name: copy.title, item: url },
    ] },
  ];
  return <Shell locale={locale}><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} /><ServiceDetail locale={locale} service={service} sections={sections} />{['websites','pc-laptop','3d-printing'].includes(slug)?<ServiceExtras locale={locale} service={slug}/>:null}
  {slug==='3d-printing'?<section className="section"><div className="rebuild-grid">{area.printOptions.map((label,index)=><article className="rebuild-card" key={label}><div><h2>{label}</h2><Link className="primary" href={`/${locale}/contact?service=3d-printing&mode=${['file','idea','batch'][index]}`}>{area.start}</Link></div></article>)}</div><h2>{area.materials}</h2><p>{area.materialText}</p><p>{area.fileText}</p></section>:null}
  {['websites','3d-printing','pc-laptop'].includes(slug)?<Suspense fallback={<p role="status">{area.work}…</p>}><SelectedWork locale={locale} category={slug==='websites'?'web-development':slug==='3d-printing'?'3d-printing':'pc-support'} /></Suspense>:null}
  {publicProductCatalogueEnabled && ['websites','3d-printing'].includes(slug)?<><Suspense fallback={<p role="status">{area.browse}…</p>}><PublishedProducts locale={locale} type={slug==='websites'?'FRAMER_TEMPLATE':'MODEL_3D'}/></Suspense></>:null}
  {slug==='pc-laptop'?<section className="section"><div className="actions"><Link className="primary" href={`/${locale}/contact?service=pc-laptop&mode=local`}>{locale==='de'?'Hilfe vor Ort':'Local support'}</Link><Link className="secondary" href={`/${locale}/contact?service=pc-laptop&mode=remote`}>{locale==='de'?'Online-Hilfe':'Remote support'}</Link></div></section>:null}{slug === 'pc-laptop' ? <section className="section" aria-labelledby="pc-service-area"><h2 id="pc-service-area">{serviceAreaCopy(locale).title}</h2><p>{serviceAreaCopy(locale).text}</p></section> : null}</Shell>;
}
