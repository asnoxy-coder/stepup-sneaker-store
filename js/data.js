// Store products: id, name, photos (side/front/rear), stock count and price in USD.
const products = [
  {
    id: 'stepup-court-high',
    name: 'High-Top Red & White Sneakers',
    images: [
      {
        src: 'images/sneaker-court-side.png',
        alt: 'Sneaker, side view',
      },
      {
        src: 'images/sneaker-court-front.png',
        alt: 'Sneaker, front view',
      },
      {
        src: 'images/sneaker-court-rear.png',
        alt: 'Sneaker, rear view',
      },
    ],
    inStock: 14,
    price: 129
  },
  {
    id: 'stepup-retro-runner',
    name: 'Grey & Navy Retro Runners',
    images: [
      { src: 'images/sneaker-runner-side.png', alt: 'Retro runner, side view' },
      { src: 'images/sneaker-runner-front.png', alt: 'Retro runner, front view' },
      { src: 'images/sneaker-runner-rear.png', alt: 'Retro runner, rear view' },
    ],
    inStock: 7,
    price: 109
  },
  {
    id: 'stepup-chunky-mint',
    name: 'Chunky Sneakers with Mint Accents',
    images: [
      { src: 'images/sneaker-chunky-side.png', alt: 'Chunky sneaker, side view' },
      { src: 'images/sneaker-chunky-front.png', alt: 'Chunky sneaker, front view' },
      { src: 'images/sneaker-chunky-rear.png', alt: 'Chunky sneaker, rear view' },
    ],
    inStock: 23,
    price: 139
  },
  {
    id: 'stepup-minimal-black',
    name: 'Black Minimal Low-Tops',
    images: [
      { src: 'images/sneaker-minimal-side.png', alt: 'Black low-top, side view' },
      { src: 'images/sneaker-minimal-front.png', alt: 'Black low-top, front view' },
      { src: 'images/sneaker-minimal-rear.png', alt: 'Black low-top, rear view' },
    ],
    inStock: 3,
    price: 99
  },
  {
    id: 'stepup-skate-blue',
    name: 'Blue Skate Sneakers with Yellow Laces',
    images: [
      { src: 'images/sneaker-skate-side.png', alt: 'Blue skate sneaker, side view' },
      { src: 'images/sneaker-skate-front.png', alt: 'Blue skate sneaker, front view' },
      { src: 'images/sneaker-skate-rear.png', alt: 'Blue skate sneaker, rear view' },
    ],
    inStock: 0,
    price: 115
  },
  {
    id: 'stepup-trail-olive',
    name: 'Olive & Orange Trail Sneakers',
    images: [
      { src: 'images/sneaker-trail-side.png', alt: 'Trail sneaker, side view' },
      { src: 'images/sneaker-trail-front.png', alt: 'Trail sneaker, front view' },
      { src: 'images/sneaker-trail-rear.png', alt: 'Trail sneaker, rear view' },
    ],
    inStock: 11,
    price: 149
  },
];
