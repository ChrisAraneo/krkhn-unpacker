# Hashing constants

The numbers behind the two checksums the project uses: CRC-32 and SHA-256.

CRC-32 uses these constants:

| Constant           | Value        | Meaning                                                                                                                                      |
| ------------------ | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `CRC32_POLYNOMIAL` | `0xedb88320` | The number that defines this kind of CRC. It is the standard CRC-32 polynomial with its bits in reverse order, the same one PNG and ZIP use. |
| `CRC32_SEED`       | `0xffffffff` | The value the checksum starts from. The result is combined with it once more at the end.                                                     |
| `CRC32_TABLE_SIZE` | `256`        | The number of entries in the lookup table, one for each value a byte can have.                                                               |
| `CRC32_ROUNDS`     | `8`          | The steps needed to work out one entry of the table, one for each bit of a byte.                                                             |

A PNG file ends every one of its chunks with a CRC-32. The unpacker writes
pictures as PNG, so it has to calculate these checksums.

A CRC-32 is calculated with a lookup table, which is faster than going through
the data bit by bit.

1. **The table is built once.** For each of the `CRC32_TABLE_SIZE` byte values,
   the value is shifted right by one bit `CRC32_ROUNDS` times. Whenever the bit
   that falls out is a 1, the result is combined with `CRC32_POLYNOMIAL` using
   XOR.
2. **The checksum starts at `CRC32_SEED`.** For each byte of data, the lowest
   byte of the checksum XOR the data byte selects an entry of the table. The
   checksum is shifted right by 8 bits and combined with that entry.
3. **At the end the checksum is XORed with `CRC32_SEED`**, which flips all of
   its bits.

To check an implementation, use the text `123456789`. Its CRC-32 is
`0xcbf43926`.

SHA-256 needs only one constant:

| Constant         | Value      | Meaning                                                       |
| ---------------- | ---------- | ------------------------------------------------------------- |
| `HASH_ALGORITHM` | `'sha256'` | The name of the algorithm, as Node's `createHash` expects it. |

It is used for a fingerprint of a whole file. When a game is unpacked, the hash
of each original resource is written into the manifest, which records what every
resource looked like in the game.
