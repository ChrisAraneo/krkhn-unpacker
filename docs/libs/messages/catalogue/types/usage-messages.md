# `UsageMessages`

The short introduction the program prints before its first question.

| Field     | Type                | Meaning                                                                                                                     |
| --------- | ------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `summary` | `string`            | One sentence that says what the program does.                                                                               |
| `lines`   | `readonly string[]` | The lines below it, which explain how to answer: the program takes no options, and Enter keeps what is offered in brackets. |

The introduction is printed once in every run, right after the user has chosen a
language and before the first question from
[`QuestionMessages`](./question-messages.md).

`lines` is a list and not one long text. Each language can break its sentences
where they fit the width of a console, and one language can use more lines than
the other.
