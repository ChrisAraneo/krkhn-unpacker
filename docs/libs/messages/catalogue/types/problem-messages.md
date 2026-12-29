# `ProblemMessages`

The lines that tell the user what went wrong.

Every field is a `string`. The words in braces are filled in by
[`formatMessage`](../format-message.md).

These are the problems with folders and files:

| Field             | Problem                                                              | Places                |
| ----------------- | -------------------------------------------------------------------- | --------------------- |
| `gameNotFound`    | The game is not in the folder that was given.                        | `{name}`, `{path}`    |
| `inputNotFound`   | There is nothing to pack in the folder that was given.               | `{path}`              |
| `outputNotEmpty`  | The output folder already has files in it.                           | `{path}`              |
| `manifestMissing` | The folder has no manifest, so this program did not write it.        | `{path}`              |
| `manifestVersion` | The manifest was written by a version that this program cannot read. | `{path}`, `{version}` |
| `archiveMissing`  | The manifest names an archive that the game does not have.           | `{name}`, `{path}`    |

These are the problems with edited resources:

| Field             | Problem                                                            | Places                                  |
| ----------------- | ------------------------------------------------------------------ | --------------------------------------- |
| `assetUnreadable` | An edited file could not be read as the kind of file it should be. | `{path}`, `{kind}`, `{reason}`          |
| `assetTooLarge`   | An edited file is larger than the space it has to fit in.          | `{path}`, `{size}`, `{limit}`, `{name}` |

The edited texts of the executable have problems of their own. These texts are
stored in groups called pools. A pool has a fixed size, and the game finds a
text by its address.

| Field             | Problem                                                                                                                                     | Places                                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `textTooLong`     | The texts of a pool need more bytes than the pool has. The message names a text to shorten and by how much.                                 | `{address}`, `{size}`, `{limit}`, `{text}`, `{over}` |
| `textUnwritable`  | The text has characters that the game cannot write.                                                                                         | `{address}`, `{characters}`                          |
| `textFormat`      | The per-cent signs in the text no longer match the original. The game reads them as formatting instructions, such as `%s`, and would crash. | `{address}`                                          |
| `textAliased`     | The text shares its bytes with another one, and something in the game points into the middle of them. It cannot be changed.                 | `{address}`                                          |
| `textUnreachable` | The text would land at an address that is too high for the 16-bit pointer that has to hold it.                                              | `{address}`, `{size}`, `{limit}`                     |

The last three are about the run itself:

| Field             | Problem                                                      | Places     |
| ----------------- | ------------------------------------------------------------ | ---------- |
| `languageUnknown` | The answer to the language question was not understood.      |            |
| `legalRefused`    | The user did not accept the legal note, so nothing was done. |            |
| `failed`          | Something else went wrong.                                   | `{reason}` |

These lines are printed when a run cannot go on, or when an answer cannot be
used. While packing, all problems are collected and printed together, and
nothing is written as long as there is one. A half-written game would be worse
than no result.

`languageUnknown` and `legalRefused` are special. They are printed in **both**
languages, because at that point the user has not chosen one yet.
