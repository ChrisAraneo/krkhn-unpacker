# `PackMessages`

The lines the program prints while it packs edited resources back into the game.

Every field is a `string`. The words in braces are filled in by
[`formatMessage`](../format-message.md).

| Field            | Printed                                                                                                                                | Places                             |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| `started`        | As the first line. Says what is packed and where it goes.                                                                              | `{input}`, `{out}`                 |
| `manifest`       | After the manifest of the unpacked folder was read.                                                                                    | `{assets}`, `{version}`            |
| `archiveRebuilt` | For each archive with at least one changed entry.                                                                                      | `{name}`, `{changed}`, `{entries}` |
| `executable`     | For each executable with edited texts.                                                                                                 | `{name}`, `{changed}`              |
| `looseWritten`   | For each edited file that lives outside the archives.                                                                                  | `{name}`                           |
| `nothingChanged` | When nothing was edited, instead of the lines about changes.                                                                           |                                    |
| `loose`          | When only the changed files are written, instead of whole archives. The game reads such loose files before its archives.               | `{files}`                          |
| `imageArchives`  | When some archives exist only inside the disc image. Nothing can be written back into an image, so they go into a folder of their own. | `{files}`, `{path}`                |
| `backup`         | When the game itself is overwritten and the old files were kept.                                                                       | `{path}`                           |
| `dryRun`         | As the last line, when the user asked to see the changes without writing them.                                                         |                                    |
| `finished`       | As the last line, when the files were written.                                                                                         | `{files}`, `{bytes}`, `{out}`      |

All texts of the program are kept in a catalogue, one for each language.
`PackMessages` is the part of a catalogue that belongs to packing. Because both
languages have to match this interface, a line that is missing in one of them is
a compile error and not a blank line on the screen.

What can go wrong while packing is described by
[`ProblemMessages`](./problem-messages.md).
