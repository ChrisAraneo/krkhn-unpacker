import { createJoinedBytes } from '@krkhn/common';
import { PICTURE_PALETTE_MARKER } from './consts';
import { serializePicturePixels } from './internal/serialize-picture-pixels';
import { createPaletteBytes } from '../palettes/create-palette-bytes';
import type { Picture } from './types/picture';

export const serializePicture = (picture: Picture): Uint8Array =>
  createJoinedBytes([
    picture.header,
    serializePicturePixels(picture.pixels, picture.width, picture.height),
    new Uint8Array([PICTURE_PALETTE_MARKER]),
    createPaletteBytes(picture.colors),
  ]);
