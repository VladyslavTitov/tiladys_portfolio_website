import type { PriceSection } from '@/components/PriceExplorer';
import { priceLabel, ui, type ServiceDefinition } from '@/lib/services';
import { localizedPrice } from '@/lib/price-format';

const websiteOffer = {
  en: 'Website from €65 · Custom quote on request',
  de: 'Website ab 65 € · Individuelles Angebot auf Anfrage',
  uk: 'Сайт від 65 € · Індивідуальна пропозиція за запитом',
  ru: 'Сайт от 65 € · Индивидуальное предложение по запросу',
  sk: 'Web od 65 € · Individuálna ponuka na požiadanie',
  fr: 'Site web à partir de 65 € · Devis personnalisé sur demande',
};

function findPrice(sections: PriceSection[], code: string) {
  return sections.flatMap((section) => section.items).find((item) => item.code === code)?.price;
}

const pcEnquiry = {
  en: 'Get in touch to learn more. I’ll be happy to help.',
  de: 'Melden Sie sich, wenn Sie mehr erfahren möchten. Ich helfe Ihnen gerne weiter.',
  uk: 'Зв’яжіться зі мною, щоб дізнатися більше. Я з радістю допоможу.',
  ru: 'Свяжитесь со мной, чтобы узнать больше. Я с радостью помогу.',
  sk: 'Ozvite sa, ak chcete vedieť viac. Rád vám pomôžem.',
  fr: 'Contactez-moi pour en savoir plus. Je vous aiderai avec plaisir.',
};

export function ServicePrice({ service, sections, locale, disclaimer = false, primaryOnly = false }: { service: ServiceDefinition; sections: PriceSection[]; locale: string; disclaimer?: boolean; primaryOnly?: boolean }) {
  if (service.id === 'websites' || service.id === 'pc-laptop') {
    const messages = service.id === 'websites' ? websiteOffer : pcEnquiry;
    const message = messages[locale as keyof typeof messages] ?? messages.en;
    return (
      <div className="service-price-block">
        <div className="service-prices">
          <div className="service-price"><strong>{message}</strong></div>
        </div>
      </div>
    );
  }

  const copy = ui(locale);
  const refs = primaryOnly ? service.priceRefs.slice(0, 1) : service.priceRefs;
  const unavailable = refs.length > 1 && refs.every(ref => !findPrice(sections, ref.code));
  return (
    <div className="service-price-block">
      <div className={`service-prices${refs.length > 1 && !unavailable ? ' service-prices--multiple' : ''}`}>
        {unavailable ? <div className="service-price service-price--grouped"><span>{refs.map(ref => priceLabel(ref,locale)).join(' · ')}</span><strong>{copy.pricingUnavailable}</strong></div> : refs.map((ref) => {
          const price = findPrice(sections, ref.code);
          return (
            <div className="service-price" key={ref.code}>
              <span>{priceLabel(ref, locale)}</span>
              <strong>{price ? `${copy.from} ${localizedPrice(price.replace(/^от /, ''), locale)}` : copy.pricingUnavailable}</strong>
            </div>
          );
        })}
      </div>
      {disclaimer ? <p className="service-price-disclaimer">{copy.disclaimer}</p> : null}
    </div>
  );
}
