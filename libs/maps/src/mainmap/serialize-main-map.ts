import { map } from 'lodash-es';
import { pipe } from 'remeda';
import { createJoinedBytes } from '@krkhn/common';
import { createGridBytes } from '../grid/create-grid-bytes';
import { createMainMap } from './create-main-map';
import type { MainMap } from './types/main-map';

export const serializeMainMap = (mainMap: MainMap): Uint8Array =>
  pipe(createMainMap(mainMap.layers, mainMap.traps, mainMap.season), (sized) =>
    createJoinedBytes([
      ...map(sized.layers, (layer) => createGridBytes(layer)),
      sized.traps,
      new Uint8Array([sized.season]),
    ]),
  );
