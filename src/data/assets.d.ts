interface ImageAsset {
  src: string;
  srcSet: string;
  sizes: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
}

export const ICE_ASSETS: {
  paneerSkewers: ImageAsset;
  frenchFry: ImageAsset;
  paneerButterMasala: ImageAsset;
  noodleYellow: ImageAsset;
  noodleRed: ImageAsset;
  womanTable: ImageAsset;
  dessertCake: ImageAsset;
  apron: ImageAsset;
  packaging: ImageAsset;
  pattern: ImageAsset;
  menuRed: ImageAsset;
  menuBlack: ImageAsset;
  video: { src: string; poster: string; alt: string };
};

export const SIGNATURE_MENU: Array<{
  id: string;
  name: string;
  description: string;
  category: string;
  label: string;
  price: string;
  image: ImageAsset;
}>;

export const MENU_FILTERS: string[];

export const CAMPAIGN_WALL: Array<{
  id: string;
  image: ImageAsset;
  caption: string;
  detail: string;
}>;
