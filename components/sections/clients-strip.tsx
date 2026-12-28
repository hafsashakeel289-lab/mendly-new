import Image from 'next/image';
import { Container } from '@/components/ui/container';
import type { ClientsContent } from '@/content/clients';

interface ClientsStripProps {
  content: ClientsContent;
}

export function ClientsStrip({ content }: ClientsStripProps) {
  if (!content.items || content.items.length === 0) {
    return null;
  }

  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="relative z-10 border-b border-[#F9F4EE]/10 bg-[#0A1F17] py-12 text-[#F9F4EE] sm:py-14"
    >
      <Container>
        <h2
          id="clients-heading"
          className="mb-8 text-center text-xs font-medium uppercase tracking-[0.14em] text-[#F9F4EE]/68"
        >
          {content.title}
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {content.items.map((client) => {
            const img = (
              <Image
                src={client.logoSrc}
                alt={client.alt}
                width={128}
                height={32}
                referrerPolicy="no-referrer"
                className="h-8 w-auto object-contain opacity-65 transition-opacity hover:opacity-100"
              />
            );
            return client.href ? (
              <a
                key={client.id}
                href={client.href}
                rel="noopener noreferrer"
                className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EFB748]"
              >
                {img}
              </a>
            ) : (
              <div key={client.id}>{img}</div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
