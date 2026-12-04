/**
 * Fotografii de atmosferă (Unsplash, licență Unsplash).
 * IMPORTANT: sunt imagini ilustrative, NU lucrări realizate de atelier.
 * Când există fotografii reale din atelier, înlocuiește `id` cu o imagine
 * proprie (vezi README → „Fotografii”).
 */

export type Photo = {
  /** ID-ul fotografiei Unsplash (partea de după `photo-` din URL). */
  id: string
  /** Text alternativ (accesibilitate + SEO). */
  alt: string
  /** Punct focal pentru object-position, ex. '50% 40%'. */
  focus?: string
  /**
   * Fotografie proprie (are prioritate față de `id`), ex. '/photos/atelier-1.jpg'
   * — fișierul se pune în folderul `public/photos/`.
   */
  src?: string
}

export const photos = {
  heroCutting: {
    id: '1718184021018-d2158af6b321',
    alt: 'Croitor tăind cu foarfeca o stofă închisă la culoare, cu un centimetru de croitorie alături',
    focus: '50% 45%',
  },
  introTweed: {
    id: '1584184924103-e310d9dc82fc',
    alt: 'Mâini care lucrează o bucată de stofă din lână pe o masă de lemn',
  },
  introSilk: {
    id: '1536867520774-5b4f2628a69b',
    alt: 'Mătase în nuanțe calde, cu centimetru de croitorie și foarfece',
  },
  serviceTrousers: {
    id: '1612353318597-702ae55258cb',
    alt: 'Centimetru de croitorie așezat pe o stofă închisă, lângă mașina de cusut',
    focus: '60% 50%',
  },
  serviceSuits: {
    id: '1600091166971-7f9faad6c1e2',
    alt: 'Sacou în carouri pe un manechin de croitorie',
  },
  serviceDresses: {
    id: '1774009501393-bac5a0a11afc',
    alt: 'Rochie albă pe un manechin, într-o vitrină luminoasă',
  },
  serviceRepairs: {
    id: '1785061731121-abd4fb53150e',
    alt: 'Detaliu al unui fermoar metalic cusut pe material textil',
  },
  galleryHandStitch: {
    id: '1568288796918-03e7d93306bd',
    alt: 'Cusătură de mână: ac și ață trecute prin material alb',
  },
  gallerySwatches: {
    id: '1633655442356-ab2dbc69c772',
    alt: 'Mostre de stofă și nasturi așezate pe masa de lucru',
  },
  galleryPresserFoot: {
    id: '1497997092403-f091fcf5b6c4',
    alt: 'Piciorușul mașinii de cusut pe o stofă neagră',
  },
  gallerySpools: {
    id: '1749855539867-dd03d9f195a4',
    alt: 'Foarfece de croitorie și mosoare de lemn pe fundal deschis',
  },
  galleryMachine: {
    id: '1773511237767-0e324389922a',
    alt: 'Mașină de cusut lucrând pe un material deschis la culoare',
  },
  galleryRack: {
    id: '1633655442432-620aa55d7ac1',
    alt: 'Sacouri pe umerașe de lemn, pe o bară de cupru',
  },
  principlesJacket: {
    id: '1585412459212-8def26f7e84c',
    alt: 'Sacou negru așezat pe o masă de lemn',
  },
} satisfies Record<string, Photo>

export type PhotoKey = keyof typeof photos
