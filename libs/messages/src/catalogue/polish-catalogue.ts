import type { MessageCatalogue } from "./types/message-catalogue";

export const POLISH_CATALOGUE: MessageCatalogue = Object.freeze({
  name: 'krkhn-unpacker: wypakowywanie i pakowanie zasobów gry',
  language: 'Wybrano polski.',
  usage: {
    summary: 'Wypakowuje zasoby gry i pakuje zmienione z powrotem.',
    lines: Object.freeze([
      'Bez flag i przełączników: program pyta po kolei o wszystko, czego potrzebuje,',
      'i zapamiętuje odpowiedzi. Enter zatwierdza wartość w [nawiasach].',
    ]),
  },
  question: {
    mode: 'Co robimy?',
    modeUnpack: '  1) wypakować zasoby gry',
    modePack: '  2) zapakować zmienione zasoby z powrotem',
    gameName: 'Jak nazywa się gra?',
    gameNameHint:
      '  podaj nazwę taką jak nazwa pliku .EXE (wielkość liter nie ma znaczenia)',
    gameNameNeeded: 'Podaj nazwę gry.',
    game: 'Gdzie jest gra?',
    gameHint: '  podaj folder instalacji, folder nadrzędny albo obraz płyty',
    out: 'Gdzie zapisać wypakowane zasoby?',
    packOut: 'Gdzie zapisać spakowaną grę?',
    input: 'Gdzie leżą wypakowane zasoby po zmianach?',
    originals: 'Zachować oryginalne bajty tego, czego nie da się odtworzyć 1:1?',
    originalsHint: '  ok. 200 MB; dzięki temu niezmieniona gra wróci bajt w bajt',
    frames: 'Zapisać każdą klatkę zestawu grafik osobno obok arkusza?',
    videoFrames: 'Zapisać też każdą klatkę filmów jako osobne obrazy?',
    videoFramesHint: '  wolne i zajmuje mnóstwo miejsca',
    where: 'Gdzie zapisać wynik?',
    whereFolder: '  1) do osobnego folderu (nie rusza gry)',
    whereInPlace: '  2) prosto do gry (nadpisane pliki trafią do .bak)',
    loose: 'Zapisać tylko zmienione pliki luzem (żeby gra czytała je zamiast archiwów)?',
    dryRun: 'Tryb próbny (bez zapisywania)?',
    start: 'Zaczynamy?',
    keep: 'Enter = {value}',
    yesNo: 't/n',
    yes: 'tak',
    no: 'nie',
    languageName: 'Polski',
    answerUnknown: 'Nie rozumiem tej odpowiedzi.',
    gameUnknown: 'W {path} nie ma gry „{name}”.',
    treeUnknown: 'W {path} brakuje manifest.json. To nie ten program to wygenerował.',
    pathNeeded: 'Podaj ścieżkę do folderu.',
    plan: 'Plan działania:',
    planUnpack: '  wypakuję grę z {game} do {out}',
    planPack: '  spakuję {input} do {out}',
    planInPlace: '  spakuję {input} bezpośrednio do gry ({out})',
    stopped: 'Przerwano. Nic nie zmieniono.',
    saved: 'Odpowiedzi zapisano w {path}. Następnym razem będą domyślne.',
    notSaved: 'Nie udało się zapisać odpowiedzi w {path}.',
    noWords:
      'Program nie obsługuje argumentów wiersza poleceń; dopiski po nazwie zostały zignorowane.',
  },
  unpack: {
    started: 'Wypakowywanie: {game}',
    gameFound: 'Znaleziono grę w {path}{image}',
    archive: '{name}: {entries} wpisów, zapisano {files} plików',
    executable: 'Teksty: {texts} (pule: {pools})',
    loose: 'Pliki luzem: zapisano {files}',
    originals: 'Zachowano oryginalne bajty dla {assets} zasobów ({bytes})',
    noOriginals: 'Pominięto zapis oryginalnych bajtów (zgodnie z wyborem)',
    manifest: 'Zapisano manifest ({assets} zasobów)',
    finished: 'Wypakowano {files} plików ({bytes}) do {out}',
  },
  pack: {
    started: 'Pakowanie {input} -> {out}',
    manifest: 'Wczytano manifest ({assets} zasobów, wersja {version})',
    archiveRebuilt: '{name}: przebudowano (zmieniono {changed}/{entries} wpisów)',
    executable: '{name}: zmieniono {changed} tekstów',
    looseWritten: '{name}: zapisano po zmianach',
    nothingChanged:
      'Brak zmian w folderze. Gra zostaje zapisana w obecnej postaci.',
    loose: 'Zapisano {files} luźnych plików (czytanych przed archiwami)',
    imageArchives:
      'Zapisano {files} archiwów z obrazu płyty w {path}. Obrazu nie da się zmodyfikować w miejscu, więc trzeba go zamontować albo złożyć na nowo.',
    backup: 'Kopia zapasowa: {path}',
    dryRun: 'Tryb próbny; nic nie zapisano',
    finished: 'Spakowano {files} plików ({bytes}) do {out}',
  },
  problem: {
    gameNotFound: 'W {path} nie znaleziono zainstalowanej gry „{name}”.',
    inputNotFound: 'W {path} nie ma nic do spakowania.',
    outputNotEmpty: 'Folder {path} nie jest pusty. Wskaż pusty albo nieistniejący.',
    manifestMissing: 'W {path} brakuje manifest.json. To nie ten program to wygenerował.',
    manifestVersion:
      'Manifest w {path} pochodzi z wersji {version}, której ten program nie obsługuje.',
    archiveMissing: 'W manifeście jest {name}, ale w grze ({path}) go nie ma.',
    assetUnreadable: 'Nie udało się odczytać {path} jako {kind}: {reason}',
    assetTooLarge:
      '{path} ma {size} B i nie mieści się w limicie {limit} B w {name}.',
    textTooLong:
      'Teksty w puli pod {address} zajmują {size} B (limit: {limit}). Skróć „{text}” o {over} B.',
    textUnwritable:
      'Tekst pod {address} zawiera znaki, których gra nie obsłuży: {characters}',
    textFormat:
      'Tekst pod {address} ma znak %, który gra potraktuje jak dyrektywę i się wyłoży.',
    textAliased:
      'Nie można zmienić tekstu pod {address}. Coś w grze wskazuje na jego środek (współdzielone bajty).',
    textUnreachable:
      'Tekst pod {address} wylądowałby pod {size}, a 16-bitowy wskaźnik nie sięga dalej niż {limit}.',
    languageUnknown: 'Niepoprawna opcja. Wpisz 1 albo 2.',
    legalRefused: 'Nic nie zrobiono.',
    failed: 'Błąd: {reason}',
  },
});