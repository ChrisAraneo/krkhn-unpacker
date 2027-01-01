import { reduce } from 'lodash-es';
import { HEADER_SIZE } from '../consts';
import { computeTableRegionSize } from './compute-table-region-size';
import type { ArchiveTable } from '../types/archive-table';
import type { TableLayout } from './types/table-layout';

export const computeTableLayout = (tables: readonly ArchiveTable[]): TableLayout =>
  reduce(
    tables,
    (layout: TableLayout, table): TableLayout => ({
      moves: { ...layout.moves, [table.regionOffset]: layout.dataStart },
      dataStart: layout.dataStart + computeTableRegionSize(table),
    }),
    { moves: {}, dataStart: HEADER_SIZE },
  );
