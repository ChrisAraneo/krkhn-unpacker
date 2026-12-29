# `QuestionMessages`

Everything the program asks, and what it says while it is asking.

The program takes no command-line options. It asks for what it needs to know,
one question at a time, and keeps the answers for the next run. These texts are
therefore not help texts. They are the program's half of a conversation.

Every field is a `string`. The words in braces are filled in by
[`formatMessage`](../format-message.md). A field that ends in `Hint` is a second
line that explains the question above it.

These texts ask what to do:

| Field        | Text                                           |
| ------------ | ---------------------------------------------- |
| `mode`       | The question whether to unpack or to pack.     |
| `modeUnpack` | The first choice: unpack the game.             |
| `modePack`   | The second choice: pack edited resources back. |

These are about the game:

| Field            | Text                                                                                                           | Places             |
| ---------------- | -------------------------------------------------------------------------------------------------------------- | ------------------ |
| `gameName`       | The question what the game is called. This is the only answer that is never kept, so it is asked in every run. |                    |
| `gameNameHint`   | Where the user can find that name.                                                                             |                    |
| `gameNameNeeded` | The complaint when the name was left empty.                                                                    |                    |
| `game`           | The question where the game is.                                                                                |                    |
| `gameHint`       | What is accepted: the folder of the game, a folder above it, or the disc image.                                |                    |
| `gameUnknown`    | The complaint when the game is not in that folder.                                                             | `{name}`, `{path}` |

These belong to unpacking:

| Field             | Text                                                                                     |
| ----------------- | ---------------------------------------------------------------------------------------- |
| `out`             | The question where the unpacked files should go.                                         |
| `originals`       | The question whether to keep the original bytes of files that cannot be rebuilt exactly. |
| `originalsHint`   | How much space that takes and what it is good for.                                       |
| `frames`          | The question whether to write each frame of a sprite as a picture of its own.            |
| `videoFrames`     | The question whether to write each frame of a video as a picture.                        |
| `videoFramesHint` | The warning that this is slow and writes a lot.                                          |

These belong to packing:

| Field          | Text                                                                                 | Places   |
| -------------- | ------------------------------------------------------------------------------------ | -------- |
| `input`        | The question which unpacked folder holds the edited files.                           |          |
| `treeUnknown`  | The complaint when this program did not write that folder.                           | `{path}` |
| `where`        | The question where to write the result.                                              |          |
| `whereFolder`  | The first choice: a folder of its own.                                               |          |
| `whereInPlace` | The second choice: the game itself, with a backup of every file that is overwritten. |          |
| `packOut`      | The question which folder that is. It is only asked after the first choice.          |          |
| `loose`        | The question whether to write only the changed files instead of whole archives.      |          |
| `dryRun`       | The question whether to only show what would be written.                             |          |

These are shown before the work starts:

| Field         | Text                                        | Places             |
| ------------- | ------------------------------------------- | ------------------ |
| `plan`        | The line above the plan.                    |                    |
| `planUnpack`  | The plan when unpacking.                    | `{game}`, `{out}`  |
| `planPack`    | The plan when packing into a folder.        | `{input}`, `{out}` |
| `planInPlace` | The plan when packing into the game itself. | `{input}`, `{out}` |
| `start`       | The question whether to start.              |                    |
| `stopped`     | The answer to a no: nothing was done.       |                    |

The remaining texts are used around the answers:

| Field           | Text                                                                              | Places    |
| --------------- | --------------------------------------------------------------------------------- | --------- |
| `keep`          | Says what pressing Enter keeps.                                                   | `{value}` |
| `yesNo`         | Reminds the user which answers are possible.                                      |           |
| `yes`, `no`     | The two words, used to show what Enter keeps.                                     |           |
| `languageName`  | The name of the language. The language question uses it to show what Enter keeps. |           |
| `answerUnknown` | The complaint when an answer was not understood.                                  |           |
| `pathNeeded`    | The complaint when a folder was left empty.                                       |           |
| `saved`         | Says where the answers were kept for the next run.                                | `{path}`  |
| `notSaved`      | Says that the answers could not be kept.                                          | `{path}`  |
| `noWords`       | Printed when the program was started with extra words, which it ignores.          |           |

All texts of the program are kept in a catalogue, one for each language.
`QuestionMessages` is the part of a catalogue that belongs to the questions.
They start after the user has accepted the legal note and chosen a language.
Those two questions are not in here, because they have to be asked in both
languages. See
[`createAcceptancePrompt`](../../legal/create-acceptance-prompt.md) and
[`createLanguagePrompt`](../../languages/create-language-prompt.md).

The answers to the yes-or-no questions are read with
[`readYesNo`](../../answers/read-yes-no.md).
