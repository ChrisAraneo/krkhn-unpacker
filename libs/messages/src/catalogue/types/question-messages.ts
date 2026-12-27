/**
 * Everything the program asks.  It takes no options: what it needs to know it
 * asks for, one question at a time, and keeps the answers for next time -- so
 * these are not help texts but the program's half of a conversation.
 */
export interface QuestionMessages {
  mode: string;
  modeUnpack: string;
  modePack: string;
  gameName: string;
  gameNameHint: string;
  gameNameNeeded: string;
  game: string;
  gameHint: string;
  out: string;
  packOut: string;
  input: string;
  originals: string;
  originalsHint: string;
  frames: string;
  videoFrames: string;
  videoFramesHint: string;
  where: string;
  whereFolder: string;
  whereInPlace: string;
  loose: string;
  dryRun: string;
  start: string;
  keep: string;
  yesNo: string;
  yes: string;
  no: string;
  languageName: string;
  answerUnknown: string;
  gameUnknown: string;
  treeUnknown: string;
  pathNeeded: string;
  plan: string;
  planUnpack: string;
  planPack: string;
  planInPlace: string;
  stopped: string;
  saved: string;
  notSaved: string;
  noWords: string;
}
