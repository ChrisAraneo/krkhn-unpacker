# `runEffect`

Runs a function on a value and gives the value back.

```ts
runEffect<T>(value: T, effect: (value: T) => void): T
```

| Name     | Description                                      |
| -------- | ------------------------------------------------ |
| `value`  | The value to pass to the effect.                 |
| `effect` | The function to run. What it returns is ignored. |
| returns  | The same `value`. It is not a copy.              |

The whole body is `match(effect(value)).otherwise(() => value)`:

1. `effect(value)` runs first, because it is the argument of `match`.
2. `match` receives whatever the effect returned. There is no pattern that looks
   at it.
3. `otherwise` is therefore always the branch that is taken, and it returns the
   original `value`.

So `match` does not decide anything here. It lets the function run something and
return something else in a single expression, without a function body made of
statements.

The function is made for a `pipe`, where every step hands its result to the next
one. A step that only **does** something, like writing into an array or printing
a line, returns `undefined` and would break the chain. Wrapped in `runEffect`,
the step does its work and the value travels on.

A common case is an array that is created, filled and returned in one
expression.

Three things are good to know:

- When the effect throws, the error is not caught.
- The effect is not awaited. With an `async` function the value comes back
  before the work is finished.
- When the effect changes the object it is given, the caller sees the change,
  because it is the same object.

For example:

```ts
runEffect(new Uint8Array(3), (bytes) => bytes.set([7], 1)); // [0, 7, 0]
runEffect(5, (value) => console.log(value)); // 5 (and 5 is printed)
```
