import { cardImageSizes, relatedImageSizes } from '@/lib/image-sizes';
import Image from 'next/image';
import type { ServiceDefinition } from '@/lib/services';

export function ServiceVisual({ service, title, image, compact = false, thumbnail = false, priority = false }: { service: ServiceDefinition; title: string; image?: string; compact?: boolean; thumbnail?: boolean; priority?: boolean }) {
  const isPrintRender = !image && service.id === '3d-printing';
  const source = image ?? (isPrintRender ? '/illustrations/g03-practical-prints-1600.webp' : service.image);
  return (
    <div className={`service-visual ${compact ? 'service-visual--compact' : 'hero-visual'} ${isPrintRender ? 'service-visual--render' : 'service-visual--photo'}`}>
      <Image src={source} alt={title} fill sizes={thumbnail ? relatedImageSizes : compact ? cardImageSizes : '(max-width: 640px) calc(100vw - 84px), (max-width: 900px) 560px, (max-width: 1248px) 40vw, 440px'} priority={priority} />
    </div>
  );
}
