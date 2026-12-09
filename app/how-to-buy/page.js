import PageIntro from '@/components/molecules/PageIntro/PageIntro';
import HowToBuy from '@/components/organisms/HowToBuy/HowToBuy';
import { howToBuy as copy, meta } from '@/content/copy';

export const metadata = { title: meta.howToBuyTitle, description: copy.body };

export default function HowToBuyPage() {
  return (
    <div className="container page-end">
      <PageIntro eyebrow={copy.eyebrow} title={copy.title} body={copy.body} />
      <HowToBuy />
    </div>
  );
}
