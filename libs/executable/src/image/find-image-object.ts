import { find } from 'lodash-es';
import type { ExecutableImage } from './types/executable-image';
import type { ImageObject } from './types/image-object';

export const findImageObject = (image: ExecutableImage, linear: number): ImageObject | undefined =>
  find(
    image.objects,
    (object) => linear >= object.base && linear < object.base + object.virtualSize,
  );
