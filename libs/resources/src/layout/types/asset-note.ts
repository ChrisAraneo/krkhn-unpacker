export interface AssetNote {
  path: string;
  kind: string;
  size: number;
  hash: string;
  exact: boolean;
  files: readonly string[];
}
