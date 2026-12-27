/**
 * What the program asks before it goes on.  Asked in both languages, for the
 * same reason the note itself is printed in both.
 */
export const createAcceptancePrompt = (): readonly string[] => [
  'Type yes to accept and go on, anything else to stop.',
  'Wpisz tak, aby zaakceptować i kontynuować; cokolwiek innego przerwie pracę.',
];
