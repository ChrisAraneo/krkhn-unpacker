/**
 * The language question, which has to be asked in both languages because it is
 * asked before the answer is known.
 */
export const createLanguagePrompt = (): readonly string[] => [
  'Choose a language / Wybierz język:',
  '  1) English',
  '  2) Polski',
];
