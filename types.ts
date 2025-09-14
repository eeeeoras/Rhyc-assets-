import {
  AssetType,
  Perspective,
  ArtStyle,
  Resolution,
} from './constants';

export interface FormState {
  assetType: AssetType;
  perspective: Perspective;
  artStyle: ArtStyle;
  specificStyle: string;
  description: string;
  assetName: string;
  isSeamless: boolean;
  colorPalette: string;
  resolution: Resolution;
  isTransparent: boolean;
  structureLevel: string; // "0" for none, "1"-"6" for levels, "all" for all levels
}

export interface GeneratedImage {
  src: string;
  level: number;
  resolutionValid: boolean | null;
}
