# `InstallConfig`

The configuration file of the game's installer, with its two useful fields taken
out.

| Field              | Type         | Meaning                                              |
| ------------------ | ------------ | ---------------------------------------------------- |
| `data`             | `Uint8Array` | The whole file as it was found, all 157 bytes.       |
| `destinationDrive` | `string`     | The letter of the drive the game was installed on.   |
| `cdPath`           | `string`     | The path to the CD data, without the NUL at the end. |

The game reads only `cdPath`. The rest of the file is the installer's own state:
a tentative sound card configuration and, from offset `0x17` on, uninitialised
memory. Nobody can tell what those bytes should be, so they are kept as they
were found and not made up.

When the file is written, `destinationDrive` and `cdPath` are placed over a copy
of `data`. All the other bytes stay the same, and a configuration that nobody
edited gives exactly the original file.

The object is used in both directions:

- **Unpacking.** The file is read into this object and saved as JSON. The drive
  and the path can be edited there, and `data` is stored as text with
  [`toBase64FromBytes`](../../../common/bytes/to-base64-from-bytes.md).
- **Packing.** The edited fields go back into the 157 bytes.

When there is no original file, `data` can be 157 zero bytes. The game accepts
that, because it only looks at the path.

The offsets are listed in [the install cfg constants](../consts.md).

For example:

```ts
const config: InstallConfig = {
  data: createFilledBytes(INSTALL_CFG_SIZE, NUL_BYTE),
  destinationDrive: 'C',
  cdPath: 'D:\\DATA',
};
```
