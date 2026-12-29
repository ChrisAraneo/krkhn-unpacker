export interface PaletteDocument {
  kind: string;
  header: string;
  colors: readonly (readonly number[])[];
}
