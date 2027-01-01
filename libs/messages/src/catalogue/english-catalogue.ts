import type { MessageCatalogue } from "./types/message-catalogue";

export const ENGLISH_CATALOGUE: MessageCatalogue = Object.freeze({
  name: 'krkhn-unpacker: unpack and repack game assets',
  language: 'English selected.',
  usage: {
    summary: 'Unpacks game assets and repacks modified ones back into the game.',
    lines: Object.freeze([
      'No flags or switches: the program asks for what it needs one step at a time,',
      'and remembers your answers. Press Enter to keep the value in [brackets].',
    ]),
  },
  question: {
    mode: 'What are we doing?',
    modeUnpack: '  1) unpack game assets',
    modePack: '  2) repack modified assets back into the game',
    gameName: 'What is the game called?',
    gameNameHint:
      '  use the same name as its .EXE file (case does not matter)',
    gameNameNeeded: 'Enter a game name.',
    game: 'Where is the game?',
    gameHint: '  installation folder, parent folder, or disc image',
    out: 'Where should unpacked assets be saved?',
    packOut: 'Where should the repacked game be saved?',
    input: 'Where are the unpacked assets with your changes?',
    originals: 'Keep the original bytes of anything that cannot be rebuilt 1:1?',
    originalsHint: '  ~200 MB; lets an unmodified game round-trip byte for byte',
    frames: 'Save each frame of a graphic set separately next to the sheet?',
    videoFrames: 'Also save every frame of videos as separate images?',
    videoFramesHint: '  slow and takes a lot of space',
    where: 'Where should the result be saved?',
    whereFolder: '  1) to a separate folder (leaves the game untouched)',
    whereInPlace: '  2) straight into the game (overwritten files go to .bak)',
    loose: 'Save only changed files as loose files (so the game reads them instead of archives)?',
    dryRun: 'Dry run (write nothing)?',
    start: 'Ready to start?',
    keep: 'Enter = {value}',
    yesNo: 'y/n',
    yes: 'yes',
    no: 'no',
    languageName: 'English',
    answerUnknown: "I don't understand that answer.",
    gameUnknown: 'There is no game "{name}" in {path}.',
    treeUnknown: '{path} is missing manifest.json. This program did not generate it.',
    pathNeeded: 'Enter a folder path.',
    plan: 'Plan:',
    planUnpack: '  unpack game from {game} to {out}',
    planPack: '  repack {input} to {out}',
    planInPlace: '  repack {input} straight into the game ({out})',
    stopped: 'Aborted. Nothing was changed.',
    saved: 'Answers saved to {path}. They will be the defaults next time.',
    notSaved: 'Failed to save answers to {path}.',
    noWords:
      'This program does not support command-line arguments; extra words after the name were ignored.',
  },
  unpack: {
    started: 'Unpacking: {game}',
    gameFound: 'Found game in {path}{image}',
    archive: '{name}: {entries} entries, wrote {files} files',
    executable: 'Texts: {texts} (pools: {pools})',
    loose: 'Loose files: wrote {files}',
    originals: 'Kept original bytes for {assets} assets ({bytes})',
    noOriginals: 'Skipped keeping original bytes (as chosen)',
    manifest: 'Wrote manifest ({assets} assets)',
    finished: 'Unpacked {files} files ({bytes}) to {out}',
  },
  pack: {
    started: 'Packing {input} -> {out}',
    manifest: 'Loaded manifest ({assets} assets, version {version})',
    archiveRebuilt: '{name}: rebuilt ({changed}/{entries} entries changed)',
    executable: '{name}: changed {changed} texts',
    looseWritten: '{name}: written with changes',
    nothingChanged:
      'No changes in the folder. The game is saved as is.',
    loose: 'Wrote {files} loose files (read before archives)',
    imageArchives:
      'Wrote {files} archives from the disc image to {path}. The image cannot be modified in place, so mount it or rebuild it.',
    backup: 'Backup: {path}',
    dryRun: 'Dry run; nothing was written',
    finished: 'Repacked {files} files ({bytes}) to {out}',
  },
  problem: {
    gameNotFound: 'No installed game "{name}" was found in {path}.',
    inputNotFound: 'Nothing to pack in {path}.',
    outputNotEmpty: 'Folder {path} is not empty. Choose an empty or non-existent one.',
    manifestMissing: '{path} is missing manifest.json. This program did not generate it.',
    manifestVersion:
      'The manifest in {path} is from version {version}, which this program does not support.',
    archiveMissing: '{name} is in the manifest, but missing from the game ({path}).',
    assetUnreadable: 'Failed to read {path} as {kind}: {reason}',
    assetTooLarge:
      '{path} is {size} B and does not fit in the {limit} B limit in {name}.',
    textTooLong:
      'Texts in the pool at {address} take {size} B (limit: {limit}). Shorten "{text}" by {over} B.',
    textUnwritable:
      'Text at {address} contains characters the game cannot encode: {characters}',
    textFormat:
      'Text at {address} contains %, which the game will treat as a format directive and crash on.',
    textAliased:
      'Cannot change text at {address} because something in the game points into the middle of it (shared bytes).',
    textUnreachable:
      'Text at {address} would land at {size}, past the {limit} limit of its 16-bit pointer.',
    languageUnknown: 'Invalid option. Enter 1 or 2.',
    legalRefused: 'Nothing was done.',
    failed: 'Error: {reason}',
  },
});