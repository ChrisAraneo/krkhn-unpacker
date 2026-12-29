# `LEGAL_NOTE_ENGLISH`

The legal note in English, as a list of lines.

The note tells the user, before anything happens:

- to use the program only on files they are allowed to access and change,
- that the game stays the property of its rights holders and that the program
  grants no rights to it,
- that sharing unpacked files can break copyright, trademark rights or the terms
  of the game,
- that packing can overwrite files, and that a separate backup is a good idea,
- that the program comes without any warranty,
- that the user is responsible for following the law and any agreements with
  others.

It also says that it is information and not legal advice.

This page is only a summary. The text that counts is the one in the source file.

In the code the note is stored like this:

- The constant has the type `readonly string[]`, with one item for each line on
  the screen. The lines are broken by hand so that they fit into a console, and
  an empty item is an empty line.
- `Object.freeze` makes sure that no code can change the note while the program
  is running.

The note is the first thing the program prints, in every run. The English and
the Polish version are printed together, because the user has not chosen a
language yet. The line around them is `LANGUAGE_RULE` from
[the language constants](../languages/consts.md). After the note comes
[the question whether the user accepts it](./create-acceptance-prompt.md).

[`LEGAL_NOTE_POLISH`](./polish-note.md) says the same in Polish. When you change
one of them, change both, so that they do not drift apart.
