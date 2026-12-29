# `UnpackMessages`

The lines the program prints while it unpacks the resources of the game.

Every field is a `string`. The words in braces are filled in by
[`formatMessage`](../format-message.md). The lines are printed in the order of
this table.

| Field         | Printed                                                                                   | Places                           |
| ------------- | ----------------------------------------------------------------------------------------- | -------------------------------- |
| `started`     | As the first line.                                                                        | `{game}`                         |
| `gameFound`   | When the game was found. `{image}` is the disc image, and it is empty when there is none. | `{path}`, `{image}`              |
| `archive`     | For each archive that was unpacked.                                                       | `{name}`, `{entries}`, `{files}` |
| `executable`  | When texts were found in the game's executable. Texts are stored in groups called pools.  | `{texts}`, `{pools}`             |
| `loose`       | For the files that lie outside the archives, such as saves and options.                   | `{files}`                        |
| `originals`   | When the original bytes were kept.                                                        | `{assets}`, `{bytes}`            |
| `noOriginals` | When the user chose not to keep them. It takes the place of `originals`.                  |                                  |
| `manifest`    | When the manifest, the list of everything that was unpacked, was written.                 | `{assets}`                       |
| `finished`    | As the last line.                                                                         | `{files}`, `{bytes}`, `{out}`    |

All texts of the program are kept in a catalogue, one for each language.
`UnpackMessages` is the part of a catalogue that belongs to unpacking. Because
both languages have to match this interface, a line that is missing in one of
them is a compile error and not a blank line on the screen.

The matching lines for the other direction are in
[`PackMessages`](./pack-messages.md).
