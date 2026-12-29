# `LEGAL_NOTE_POLISH`

The legal note in Polish, as a list of lines.

It says the same as [`LEGAL_NOTE_ENGLISH`](./english-note.md), point by point.
The Polish sentences are longer, so this version has a few more lines.

This page is only a summary. The text that counts is the one in the source file.

In the code the note is stored like this:

- The constant has the type `readonly string[]`, with one item for each line on
  the screen. The lines are broken by hand so that they fit into a console, and
  an empty item is an empty line.
- `Object.freeze` makes sure that no code can change the note while the program
  is running.
- The text contains Polish letters. An old Windows console shows them correctly
  only when it is set to UTF-8, which the command `chcp 65001` does.

The note is printed in every run, right below the English version and before the
program asks anything. Both are printed because the user has not chosen a
language yet. After the note comes
[the question whether the user accepts it](./create-acceptance-prompt.md).

When you change this note, change [`LEGAL_NOTE_ENGLISH`](./english-note.md) as
well, so that the two versions do not drift apart.
