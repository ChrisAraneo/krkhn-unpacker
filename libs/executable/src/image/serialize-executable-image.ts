import type { ExecutableImage } from './types/executable-image';

export const serializeExecutableImage = (image: ExecutableImage): Uint8Array => image.data;
