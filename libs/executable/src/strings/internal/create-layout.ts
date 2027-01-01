import { map, reduce, size } from 'lodash-es';
import { pipe } from 'remeda';
import { match } from 'ts-pattern';
import { NUL_BYTE, createJoinedBytes, createSizedBytes } from '@krkhn/common';
import { TERMINATOR_SIZE } from '../consts';
import type { LayoutEntry } from '../types/layout-entry';
import type { LayoutScan } from '../types/layout-scan';
import type { OffsetEntry } from '../types/offset-entry';
import type { PoolLayout } from '../types/pool-layout';
import type { TextPool } from '../types/text-pool';

const TERMINATOR = new Uint8Array([NUL_BYTE]);

const EMPTY: LayoutScan = { at: 0, parts: [], offsets: [], places: new Map() };

const toPlaced = (scan: LayoutScan, entry: LayoutEntry): LayoutScan => ({
  at: scan.at + size(entry.bytes) + TERMINATOR_SIZE,
  parts: [...scan.parts, entry.bytes, TERMINATOR],
  offsets: [...scan.offsets, [entry.textAt, scan.at]],
  places: new Map([...scan.places, [entry.key, scan.at]]),
});

const toShared = (scan: LayoutScan, entry: LayoutEntry): LayoutScan => ({
  ...scan,
  offsets: [...scan.offsets, [entry.textAt, scan.places.get(entry.key) ?? 0]],
});

const toScan = (entries: readonly LayoutEntry[], shared: boolean): LayoutScan =>
  reduce(
    entries,
    (scan, entry) =>
      match(shared && scan.places.has(entry.key))
        .with(true, () => toShared(scan, entry))
        .otherwise(() => toPlaced(scan, entry)),
    EMPTY,
  );

export const createLayout = (
  pool: TextPool,
  entries: readonly LayoutEntry[],
  shared: boolean,
): PoolLayout =>
  pipe(toScan(entries, shared), (scan) => ({
    at: pool.at,
    size: pool.size,
    used: scan.at,
    bytes: createSizedBytes(createJoinedBytes(scan.parts), pool.size),
    offsets: new Map(
      map(scan.offsets, ([textAt, offset]): OffsetEntry => [textAt, pool.at + offset]),
    ),
  }));
