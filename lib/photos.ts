/** The hotel's own photographs, in public/media/inn as {name}-{width}.{webp,jpg}. */
export type Photo = { name: string; w: number; h: number; alt: string };

const p = (name: string, w: number, h: number, alt: string): Photo => ({ name, w, h, alt });

export const PHOTOS = {
  exteriorSunset: p('exterior-sunset', 1122, 1402, 'The Regal Inn at sunset, its name lit down the front, with the hills behind'),
  luxury: p('suite-canopy', 1086, 1448, 'Luxury Room: a four-poster bed with sheer drapes under a pine ceiling and chandelier'),
  executive: p('deluxe-room', 1122, 1402, 'Executive Room with a king bed and a wide window onto the valley'),
  duplex: p('loft-bed', 1122, 1402, 'Mudhouse Duplex: mud-plaster walls, pine, and a staircase up to the sleeping loft'),
  family: p('family-bunk', 1122, 1402, 'Family Room with wooden bunk beds and snow peaks through the window'),
};

/** The gallery, in viewing order. */
export const GALLERY: Photo[] = [
  p('exterior-dusk', 1086, 1448, 'The inn at dusk, lights on in every window'),
  p('lobby', 1448, 1086, 'The lobby: marble floor, leather sofas and the front desk'),
  p('suite-canopy-2', 1086, 1448, 'Luxury Room: four-poster bed with a carved pine canopy'),
  p('suite-jacuzzi', 1086, 1448, 'Luxury Room with a jacuzzi by the window, looking out to the hills'),
  p('entrance', 1448, 1086, 'The entrance porch with its timber ceiling and glass doors'),
  p('loft-room', 1122, 1402, 'Mudhouse Duplex: pine walls and a staircase up to the loft'),
  p('deluxe-valley', 1122, 1402, 'Executive Room with a valley window and a sitting corner'),
  p('facade-night', 1086, 1448, 'The front of the inn at night'),
  p('exterior-night', 1086, 1448, 'The Regal Inn by night on the Left Bank road'),
];

export const srcSet = (ph: Photo, ext: 'webp' | 'jpg') =>
  `/media/inn/${ph.name}-640.${ext} 640w, /media/inn/${ph.name}-${ph.w}.${ext} ${ph.w}w`;
export const fullSrc = (ph: Photo) => `/media/inn/${ph.name}-${ph.w}.jpg`;
