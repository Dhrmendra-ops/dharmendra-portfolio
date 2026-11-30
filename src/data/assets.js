const folder = '/assets/Project/Ice%20on%20fire';

function imageAsset(name, width, height, alt, sizes = '(max-width: 720px) 90vw, (max-width: 1100px) 45vw, 30vw', caption = '') {
  const variants = [480, 960, 1600]
    .filter((size) => size < width)
    .concat(width)
    .filter((size, index, list) => list.indexOf(size) === index)
    .sort((a, b) => a - b);

  return {
    src: `${folder}/${name}.png`,
    srcSet: variants
      .map((size) => `${folder}/${name}-${size}.webp ${size}w`)
      .join(', '),
    sizes,
    width,
    height,
    alt,
    caption,
  };
}

export const ICE_ASSETS = {
  paneerSkewers: imageAsset(
    'poster-paneer-skewers',
    1080,
    1350,
    'Paneer tikka skewers with the Ice on Fire logo badge and Paneer Lover tag.',
    undefined,
    'FRESH FROM THE FIRE'
  ),
  frenchFry: imageAsset(
    'poster-french-fry',
    1080,
    1350,
    'Red French Fry typography poster with the Ice on Fire checkerboard fry box.',
    undefined,
    'HOUSE ICON · CHECKERBOARD FRIES'
  ),
  paneerButterMasala: imageAsset(
    'poster-paneer-butter-masala',
    5429,
    7200,
    'Paneer butter masala bowl on an Ice on Fire Order Now poster.'
  ),
  noodleYellow: imageAsset(
    'poster-noodle-yellow',
    1081,
    1351,
    'Yellow Bite a Delicious noodle campaign poster.'
  ),
  noodleRed: imageAsset(
    'poster-noodle-red',
    1086,
    1351,
    'Red Spicy Noodle Bite campaign poster.'
  ),
  womanTable: imageAsset(
    'lifestyle-woman-table',
    5429,
    7200,
    'Woman enjoying a meal at an Ice on Fire checkerboard table against a warm yellow background.',
    undefined,
    'MADE FOR THE MOMENT'
  ),
  dessertCake: imageAsset(
    'lifestyle-dessert-cake',
    1080,
    1350,
    'A slice of chocolate cake served on a dark red velvet box.'
  ),
  apron: imageAsset(
    'brand-apron',
    1080,
    1350,
    'Ice on Fire branded apron mockup.',
    undefined,
    'THE EMBER KITCHEN CREW'
  ),
  packaging: imageAsset(
    'brand-packaging',
    1080,
    1350,
    'Hands holding Ice on Fire checkerboard food packaging with a logo sticker.',
    undefined,
    'Wrapped in flame'
  ),
  pattern: imageAsset(
    'brand-pattern',
    1961,
    1959,
    'Repeating red and cream Ice on Fire checkerboard brand pattern.',
    '24px'
  ),
  menuRed: imageAsset(
    'menu-red',
    5429,
    7200,
    'Red Ice on Fire menu poster reading Menu, Good Food. Great Mood.',
    '(max-width: 720px) 90vw, 60vw'
  ),
  menuBlack: imageAsset(
    'menu-black',
    5429,
    7200,
    'Black and cream illustrated Ice on Fire menu.',
    '(max-width: 720px) 90vw, 60vw'
  ),
  video: {
    src: `${folder}/ad-video.mp4`,
    poster: `${folder}/poster-paneer-skewers-960.webp`,
    alt: 'Ice on Fire restaurant campaign film.',
  },
};

export const SIGNATURE_MENU = [
  {
    id: 'volcano-fries',
    name: 'Volcano Checkerboard Fries',
    description: 'Crispy golden fries, smoky chilli dust, and the signature checkerboard crunch.',
    category: 'Crispy Fries',
    label: 'House favourite',
    price: '₹220',
    image: ICE_ASSETS.frenchFry,
  },
  {
    id: 'paneer-tikka',
    name: 'Charred Paneer Tikka',
    description: 'Artisanal malai paneer, charred over live fire with our signature spice blend.',
    category: 'Flame Grill',
    label: 'Paneer lover',
    price: '₹340',
    image: ICE_ASSETS.paneerSkewers,
  },
  {
    id: 'butter-masala',
    name: 'Paneer Butter Masala',
    description: 'Slow-simmered tomato gravy, silky paneer, and a finish made for sharing.',
    category: 'Heritage Bowls',
    label: 'Comfort classic',
    price: '₹320',
    image: ICE_ASSETS.paneerButterMasala,
  },
  {
    id: 'yellow-noodles',
    name: 'Bite a Delicious',
    description: 'Wok-tossed noodles with a mellow golden chilli glaze.',
    category: 'Noodles',
    label: 'Golden hour',
    price: '₹260',
    image: ICE_ASSETS.noodleYellow,
  },
  {
    id: 'red-noodles',
    name: 'Spicy Noodle Bite',
    description: 'A lively red-chilli noodle bowl with a slow-building kick.',
    category: 'Noodles',
    label: 'Turn up the heat',
    price: '₹280',
    image: ICE_ASSETS.noodleRed,
  },
  {
    id: 'lava-cake',
    name: 'Molten Lava Cake',
    description: 'A warm, rich chocolate centre in a crisp cocoa shell.',
    category: 'Desserts',
    label: 'Dessert theatre',
    price: '₹190',
    image: ICE_ASSETS.dessertCake,
  },
];

export const MENU_FILTERS = [
  'All signatures',
  'Flame Grill',
  'Crispy Fries',
  'Noodles',
  'Heritage Bowls',
  'Desserts',
];

export const CAMPAIGN_WALL = [
  {
    id: 'noodle-yellow',
    image: ICE_ASSETS.noodleYellow,
    caption: 'Bite a Delicious',
    detail: 'A golden hit of noodle energy.',
  },
  {
    id: 'noodle-red',
    image: ICE_ASSETS.noodleRed,
    caption: 'Spicy Noodle Bite',
    detail: 'Heat, type, and a little attitude.',
  },
  {
    id: 'paneer-masala',
    image: ICE_ASSETS.paneerButterMasala,
    caption: 'Order Now',
    detail: 'Comfort food with a little fire.',
  },
  {
    id: 'french-fry',
    image: ICE_ASSETS.frenchFry,
    caption: 'French Fry',
    detail: 'The checkerboard classic, out in the wild.',
  },
  {
    id: 'dessert-cake',
    image: ICE_ASSETS.dessertCake,
    caption: 'A little molten magic',
    detail: 'Save a little room for dessert.',
  },
  {
    id: 'brand-packaging',
    image: ICE_ASSETS.packaging,
    caption: 'Wrapped in flame',
    detail: 'A takeaway moment made to travel.',
  },
];
