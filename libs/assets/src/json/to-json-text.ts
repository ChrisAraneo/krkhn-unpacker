const INDENT = 2;

export const toJsonText = (value: unknown): string =>
  `${JSON.stringify(value, undefined, INDENT)}\n`;
