import { computeLinearAddress } from '../../image/compute-linear-address';
import { readTextAt } from '../read-text-at';
import type { ExecutableImage } from '../../image/types/executable-image';
import type { ExecutableText } from '../types/executable-text';
import type { TextIndex } from '../types/text-index';

export const createExecutableText = (
  image: ExecutableImage,
  index: TextIndex,
  at: number,
): ExecutableText => ({
  at,
  address: computeLinearAddress(image, at) ?? 0,
  size: index.sizes.get(at) ?? 0,
  text: readTextAt(image.data, at),
  pointers: index.pointers.get(at) ?? [],
});
