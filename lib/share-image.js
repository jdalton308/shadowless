// Social preview image (1200×630) used by the Open Graph and Twitter tags on the main pages.
const image = {
  url: '/brand/og.png',
  width: 1200,
  height: 630,
  alt: 'Shadowless Card Co. · All vintage Pokémon · 1996–2003',
};

export const shareImage = {
  openGraph: { images: [image] },
  twitter: { card: 'summary_large_image', images: [image] },
};
