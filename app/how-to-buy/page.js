import PageIntro from '@/components/molecules/PageIntro/PageIntro';
import HowToBuy from '@/components/organisms/HowToBuy/HowToBuy';
import { howToBuy as copy, meta } from '@/content/copy';
import { shareImage } from '@/lib/share-image';

export const metadata = { title: meta.howToBuyTitle, description: copy.body, ...shareImage };

export default function HowToBuyPage() {
  return (
    <div className="container page-end">
      <PageIntro eyebrow={copy.eyebrow} title={copy.title} body={copy.body} />
      <HowToBuy />
    </div>
  );
}
