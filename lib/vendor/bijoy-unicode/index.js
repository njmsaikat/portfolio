// @kovapdf/bijoy-unicode 1.0.1 (dist/esm/index.js), MIT License, Copyright (c) 2026 KovaPDF.
// https://github.com/KovaPDF/bijoy-unicode. Vendored unmodified (see LICENSE beside this file);
// loaded on demand by components/tools/BijoyConverter.tsx.
/*! @kovapdf/bijoy-unicode | MIT | Built by KovaPDF, https://www.kovapdf.com */

// src/engine/bijoyMap.ts
var HASANTA = "\u09CD";
var BIJOY_TO_UNICODE = {
  // --- independent vowels -------------------------------------------------
  A: "\u0985",
  // "Av" = আ is handled as a two-code sequence (see BIJOY_SEQUENCES)
  B: "\u0987",
  C: "\u0988",
  D: "\u0989",
  E: "\u098A",
  F: "\u098B",
  G: "\u098F",
  H: "\u0990",
  I: "\u0993",
  J: "\u0994",
  // --- consonants -----------------------------------------------------------
  K: "\u0995",
  L: "\u0996",
  M: "\u0997",
  N: "\u0998",
  O: "\u0999",
  P: "\u099A",
  Q: "\u099B",
  R: "\u099C",
  S: "\u099D",
  T: "\u099E",
  U: "\u099F",
  V: "\u09A0",
  W: "\u09A1",
  X: "\u09A2",
  Y: "\u09A3",
  Z: "\u09A4",
  _: "\u09A5",
  "`": "\u09A6",
  a: "\u09A7",
  b: "\u09A8",
  c: "\u09AA",
  d: "\u09AB",
  e: "\u09AC",
  f: "\u09AD",
  g: "\u09AE",
  h: "\u09AF",
  i: "\u09B0",
  j: "\u09B2",
  k: "\u09B6",
  l: "\u09B7",
  m: "\u09B8",
  n: "\u09B9",
  o: "\u09DC",
  // ড়
  p: "\u09DD",
  // ঢ়
  q: "\u09DF",
  // য়
  // --- signs ---------------------------------------------------------------
  r: "\u09CE",
  // khanda-ta
  s: "\u0982",
  // anusvara
  t: "\u0983",
  // visarga (Bijoy typists also use a lone "t" as a colon: "welq t")
  u: "\u0981",
  // chandrabindu (typed before or after the vowel sign; reordered)
  // --- vowel signs (kars); several glyph variants per sign -----------------
  v: "\u09BE",
  w: "\u09BF",
  // pre-base
  x: "\u09C0",
  y: "\u09C1",
  // ু, variant for most consonants
  z: "\u09C1",
  // ু, variant for ক চ ছ জ ট ঠ ত ... (narrow stems)
  "~": "\u09C2",
  "\u0192": "\u09C2",
  // ূ under র (রূ = iƒ)
  "\u2020": "\u09C7",
  // pre-base, word-initial glyph
  "\u2021": "\u09C7",
  // pre-base, mid-word glyph
  "\u02C6": "\u09C8",
  // pre-base, word-initial glyph
  "\u2030": "\u09C8",
  // pre-base, mid-word glyph
  "\u0160": "\u09D7",
  // au length mark: "‡" + cluster + "Š" = ৌ
  // --- kar ligatures (consonant + vowel sign in one glyph) ------------------
  "\xB8": "\u0997\u09C1",
  "\xEF": "\u09B6\u09C1",
  "\xFB": "\u09B9\u09C1",
  "\xFC": "\u09B9\u09C3",
  // --- digits --------------------------------------------------------------
  "0": "\u09E6",
  "1": "\u09E7",
  "2": "\u09E8",
  "3": "\u09E9",
  "4": "\u09EA",
  "5": "\u09EB",
  "6": "\u09EC",
  "7": "\u09ED",
  "8": "\u09EE",
  "9": "\u09EF",
  // --- punctuation -------------------------------------------------------------
  "|": "\u0964",
  // danda
  "\\": "\u0965",
  // double danda (Avro: A_DoubleDanda = "\")
  $: "\u09F3",
  // taka sign (Avro: A_Taka = "$"; UNCERTAIN in real documents)
  "\xD2": "\u201C",
  "\xD3": "\u201D",
  "\xD4": "\u2018",
  "\xD5": "\u2019",
  // also used as an apostrophe inside words: "nÕj" = হ’ল
  "\xD1": "\u2014",
  // dash (both generations); Unicode – and — are both written as Ñ
  // --- ya-phala / ra-phala -----------------------------------------------------
  "\xA8": "\u09CD\u09AF",
  // ya-phala
  "\xAA": "\u09CD\u09B0",
  // ra-phala, general
  "\xD6": "\u09CD\u09B0",
  // ra-phala under প and গ (প্র = cÖ, গ্র = MÖ)
  "\xAB": "\u09CD\u09B0",
  // ra-phala under ফ (ফ্র = d«)
  // --- first-half forms (dead consonant drawn as a half glyph) -------------
  "\xA4": "\u09AE\u09CD",
  // ম্প = ¤ú, ম্ব = ¤^, ম্ম = ¤§
  "\xAE": "\u09B7\u09CD",
  // ষ্ক = ®‹, ষ্প = ®ú
  "\xAF": "\u09B8\u09CD",
  // স্ক = ¯‹, স্থ = ¯’, স্ব = ¯^
  "\u0161": "\u09A8\u09CD",
  // ন্ত = šÍ / š—, ন্থ = š’, ন্ব = š^
  "\u203A": "\u09A8\u09CD",
  // ন্দ = ›`, ন্ট = ›U, ন্ড = ›W
  "\u02DC": "\u09A6\u09CD",
  // দ্গ = ˜M, দ্ঘ = ˜N
  "\u2122": "\u09A6\u09CD",
  // দ্ভ = ™¢
  "\u201D": "\u099A\u09CD",
  // চ্চ = ”P, চ্ছ = ”Q (contextual: a closing quote otherwise)
  "\u2022": "\u0999\u09CD",
  // ঙ্খ = •L, ঙ্ঘ = •N (contextual: a bullet otherwise)
  // --- second-half forms (consonant drawn under / after another) ------------
  "^": "\u09CD\u09AC",
  // after স ম ন ষ দ half forms: স্ব ¯^, ম্ব ¤^, ন্ব š^
  "\u0178": "\u09CD\u09AC",
  // after ধ ব হ: ধ্ব aŸ, ব্ব eŸ, হ্ব nŸ
  "\xA1": "\u09CD\u09AC",
  // after most consonants: জ্ব R¡, ত্ব Z¡
  "\xA6": "\u09CD\u09AC",
  // after শ গ প ল: শ্ব k¦
  "\xA2": "\u09CD\u09AD",
  // দ্ভ ™¢, ম্ভ ¤¢
  "\xA3": "\u09CD\u09AD\u09CD\u09B0",
  // ম্ভ্র ¤£
  "\xA5": "\u09CD\u09AE",
  // after full consonants: ত্ম Z¥, ন্ম b¥
  "\xA7": "\u09CD\u09AE",
  // after half forms: ম্ম ¤§, স্ম ¯§
  "\xAC": "\u09CD\u09B2",
  // classic ্ল
  "\xAD": "\u09CD\u09B2",
  // soft hyphen: classic ্ল variant (invisible in most apps)
  "\u0153": "\u09CD\u09A8",
  // প্ন cœ, ম্ন gœ, ন্ন bœ
  "\xE8": "\u09CD\u09A3",
  // হ্ণ nè, ক্ষ্ণ ¶è
  "\xFA": "\u09CD\u09AA",
  // ম্প ¤ú, স্প ¯ú, ষ্প ®ú
  "\u2039": "\u09CD\u0995",
  // স্ক ¯‹, ষ্ক ®‹
  "\u0152": "\u09CD\u0995\u09CD\u09B0",
  // স্ক্র ¯Œ, ষ্ক্র ®Œ
  "\xBF": "\u09CD\u09A4\u09CD\u09B0",
  // ন্ত্র š¿, স্ত্র ¯¿
  "\u2018": "\u09CD\u09A4\u09C1",
  // স্তু ¯‘, ন্তু š‘ (contextual: an opening quote otherwise)
  "\u2019": "\u09CD\u09A5",
  // স্থ ¯’, ন্থ š’ (contextual: a closing quote otherwise)
  "\u2014": "\u09CD\u09A4",
  // classic ন্ত š—, স্ত ¯— (contextual: em dash otherwise)
  // --- ligature glyphs (whole conjuncts) ----------------------------------------
  "\xB0": "\u0995\u09CD\u0995",
  "\xB1": "\u0995\u09CD\u099F",
  "\xB2": "\u0995\u09CD\u09B7\u09CD\u09AE",
  // সূক্ষ্ম m~², লক্ষ্মী j²x (the old bahar table's ক্ষ্ণ is wrong)
  "\xB3": "\u0995\u09CD\u09A4",
  "\xB4": "\u0995\u09CD\u09AE",
  // UNCERTAIN (Avro A_K_M; not seen in real text)
  "\xB5": "\u0995\u09CD\u09B0",
  "\xB6": "\u0995\u09CD\u09B7",
  // classic ক্ষ
  "\xFF": "\u0995\u09CD\u09B7",
  // modern ক্ষ (Gazette: 77x, ¶ 0x)
  "\xB7": "\u0995\u09CD\u09B8",
  "\xB9": "\u0997\u09CD\u0997",
  // UNCERTAIN: Avro says গ্গ, the bahar table says জ্ঞ
  "\xBA": "\u0997\u09CD\u09A6",
  // UNCERTAIN (Avro A_G_D)
  "\xBB": "\u0997\u09CD\u09A7",
  // দুগ্ধ `y»
  "\xBC": "\u0999\u09CD\u0995",
  "\xBD": "\u0999\u09CD\u0997",
  "\xBE": "\u099C\u09CD\u099C",
  "\xC0": "\u099C\u09CD\u099D",
  "\xC1": "\u099C\u09CD\u099E",
  "\xC2": "\u099E\u09CD\u099A",
  "\xC3": "\u099E\u09CD\u099B",
  "\xC4": "\u099E\u09CD\u099C",
  "\xC5": "\u099E\u09CD\u099D",
  "\xC6": "\u099F\u09CD\u099F",
  "\xC7": "\u09A1\u09CD\u09A1",
  "\xC8": "\u09A3\u09CD\u099F",
  "\xC9": "\u09A3\u09CD\u09A0",
  "\xCA": "\u09A3\u09CD\u09A1",
  // classic ণ্ড
  "\xCB": "\u09A4\u09CD\u09A4",
  "\xCC": "\u09A4\u09CD\u09A5",
  "\xCE": "\u09A4\u09CD\u09B0",
  "\xCF": "\u09A6\u09CD\u09A6",
  "\xD7": "\u09A6\u09CD\u09A7",
  "\xD8": "\u09A6\u09CD\u09AC",
  "\xD9": "\u09A6\u09CD\u09AE",
  "\xDA": "\u09A8\u09CD\u09A0",
  "\xDB": "\u09A8\u09CD\u09A1",
  "\xDC": "\u09A8\u09CD\u09A7",
  "\xDD": "\u09A8\u09CD\u09B8",
  "\xDE": "\u09AA\u09CD\u099F",
  "\xDF": "\u09AA\u09CD\u09A4",
  "\xE0": "\u09AA\u09CD\u09AA",
  "\xE1": "\u09AA\u09CD\u09B8",
  "\xE2": "\u09AC\u09CD\u099C",
  "\xE3": "\u09AC\u09CD\u09A6",
  "\xE4": "\u09AC\u09CD\u09A7",
  "\xE5": "\u09AD\u09CD\u09B0",
  "\xE7": "\u09AE\u09CD\u09AB",
  "\xE9": "\u09B2\u09CD\u0995",
  "\xEA": "\u09B2\u09CD\u0997",
  "\xEB": "\u09B2\u09CD\u099F",
  "\xEC": "\u09B2\u09CD\u09A1",
  "\xED": "\u09B2\u09CD\u09AA",
  "\xEE": "\u09B2\u09CD\u09AB",
  "\xF0": "\u09B6\u09CD\u099A",
  "\xF1": "\u09B6\u09CD\u099B",
  "\xF2": "\u09B7\u09CD\u09A3",
  "\xF3": "\u09B7\u09CD\u099F",
  "\xF4": "\u09B7\u09CD\u09A0",
  "\xF5": "\u09B7\u09CD\u09AB",
  "\xF6": "\u09B8\u09CD\u0996",
  "\xF7": "\u09B8\u09CD\u099F",
  "\xF9": "\u09B8\u09CD\u09AB",
  "\xFD": "\u09B9\u09CD\u09A8",
  "\xFE": "\u09B9\u09CD\u09AE"
};
var CP1252_C1 = [
  "\u20AC",
  "",
  "\u201A",
  "\u0192",
  "\u201E",
  "\u2026",
  "\u2020",
  "\u2021",
  "\u02C6",
  "\u2030",
  "\u0160",
  "\u2039",
  "\u0152",
  "",
  "\u017D",
  "",
  "",
  "\u2018",
  "\u2019",
  "\u201C",
  "\u201D",
  "\u2022",
  "\u2013",
  "\u2014",
  "\u02DC",
  "\u2122",
  "\u0161",
  "\u203A",
  "\u0153",
  "",
  "\u017E",
  "\u0178"
];
var U2B_VOWELS = {
  "\u0985": "A",
  "\u0986": "Av",
  "\u0987": "B",
  "\u0988": "C",
  "\u0989": "D",
  "\u098A": "E",
  "\u098B": "F",
  "\u098F": "G",
  "\u0990": "H",
  "\u0993": "I",
  "\u0994": "J"
};
var U2B_CONSONANTS = {
  "\u0995": "K",
  "\u0996": "L",
  "\u0997": "M",
  "\u0998": "N",
  "\u0999": "O",
  "\u099A": "P",
  "\u099B": "Q",
  "\u099C": "R",
  "\u099D": "S",
  "\u099E": "T",
  "\u099F": "U",
  "\u09A0": "V",
  "\u09A1": "W",
  "\u09A2": "X",
  "\u09A3": "Y",
  "\u09A4": "Z",
  "\u09A5": "_",
  "\u09A6": "`",
  "\u09A7": "a",
  "\u09A8": "b",
  "\u09AA": "c",
  "\u09AB": "d",
  "\u09AC": "e",
  "\u09AD": "f",
  "\u09AE": "g",
  "\u09AF": "h",
  "\u09B0": "i",
  "\u09B2": "j",
  "\u09B6": "k",
  "\u09B7": "l",
  "\u09B8": "m",
  "\u09B9": "n",
  "\u09DC": "o",
  "\u09DD": "p",
  "\u09DF": "q"
};
var U2B_SIGNS = {
  "\u09CE": "r",
  "\u0982": "s",
  "\u0983": "t",
  "\u0981": "u",
  "\u09E6": "0",
  "\u09E7": "1",
  "\u09E8": "2",
  "\u09E9": "3",
  "\u09EA": "4",
  "\u09EB": "5",
  "\u09EC": "6",
  "\u09ED": "7",
  "\u09EE": "8",
  "\u09EF": "9",
  "\u0964": "|",
  "\u0965": "\\",
  "\u09F3": "$",
  // Curly quotes must not pass through: in SutonnyMJ “ ” ‘ ’ are the glyphs
  // ু, চ্, ্তু, ্থ.
  "\u201C": "\xD2",
  "\u201D": "\xD3",
  "\u2018": "\xD4",
  "\u2019": "\xD5",
  // Dashes and the ellipsis are glyph codes too (ু, ্ত, ৃ): use Bijoy's dash
  // and three dots.
  "\u2013": "\xD1",
  "\u2014": "\xD1",
  "\u2026": "..."
};
var U2B_CONJUNCTS = {
  // ক
  "\u0995\u09CD\u0995": "\xB0",
  "\u0995\u09CD\u099F": "\xB1",
  "\u0995\u09CD\u09A4": "\xB3",
  "\u0995\u09CD\u09B0": "\xB5",
  "\u0995\u09CD\u09B8": "\xB7",
  "\u0995\u09CD\u09B7": { modern: "\xFF", classic: "\xB6" },
  "\u0995\u09CD\u09B7\u09CD\u09AE": "\xB2",
  "\u0995\u09CD\u09AE": "K\xA5",
  // ´ is UNCERTAIN, so write the safe half+second-half form
  // গ ঘ ঙ
  "\u0997\u09CD\u09A7": "\xBB",
  "\u0997\u09CD\u0997": "\xB9",
  // UNCERTAIN: Avro's font table; no other way to draw it without "&"
  "\u0997\u09CD\u09A6": "\xBA",
  // UNCERTAIN: Avro's font table (বাগ্দত্তা)
  "\u0999\u09CD\u0995": "\xBC",
  "\u0999\u09CD\u0997": "\xBD",
  "\u0999\u09CD\u0996": "\u2022L",
  "\u0999\u09CD\u0998": "\u2022N",
  "\u0999\u09CD\u0995\u09CD\u09B7": { modern: "\u2022\xFF", classic: "\u2022\xB6" },
  // চ জ ঞ
  "\u099A\u09CD\u099A": "\u201DP",
  "\u099A\u09CD\u099B": "\u201DQ",
  "\u099A\u09CD\u099B\u09CD\u09AC": "\u201DQ\xA1",
  "\u099A\u09CD\u099E": "\u201DT",
  "\u099C\u09CD\u099C": "\xBE",
  "\u099C\u09CD\u099C\u09CD\u09AC": "\xBE\xA1",
  "\u099C\u09CD\u099D": "\xC0",
  "\u099C\u09CD\u099E": "\xC1",
  "\u099E\u09CD\u099A": "\xC2",
  "\u099E\u09CD\u099B": "\xC3",
  "\u099E\u09CD\u099C": "\xC4",
  "\u099E\u09CD\u099D": "\xC5",
  // ট ড ণ
  "\u099F\u09CD\u099F": "\xC6",
  "\u09A1\u09CD\u09A1": "\xC7",
  "\u09A3\u09CD\u099F": "\xC8",
  "\u09A3\u09CD\u09A0": "\xC9",
  "\u09A3\u09CD\u09A1": { modern: "\xD0", classic: "\xCA" },
  // ত থ দ ধ
  "\u09A4\u09CD\u09A4": "\xCB",
  "\u09A4\u09CD\u09A4\u09CD\u09AC": "\xCB\xA1",
  "\u09A4\u09CD\u09A5": "\xCC",
  "\u09A4\u09CD\u09B0": "\xCE",
  "\u09A4\u09CD\u09AE": { modern: "Z\xA5", classic: "\xCD" },
  "\u09A6\u09CD\u09A6": "\xCF",
  "\u09A6\u09CD\u09A7": "\xD7",
  "\u09A6\u09CD\u09AC": "\xD8",
  "\u09A6\u09CD\u09AE": "\xD9",
  "\u09A6\u09CD\u09AD": "\u2122\xA2",
  "\u09A6\u09CD\u0997": "\u02DCM",
  "\u09A6\u09CD\u0998": "\u02DCN",
  // ন
  "\u09A8\u09CD\u09A0": "\xDA",
  "\u09A8\u09CD\u09A1": "\xDB",
  "\u09A8\u09CD\u09A7": "\xDC",
  "\u09A8\u09CD\u09B8": "\xDD",
  "\u09A8\u09CD\u09A4": { modern: "\u0161\xCD", classic: "\u0161\u2014" },
  "\u09A8\u09CD\u09A4\u09CD\u09B0": "\u0161\xBF",
  "\u09A8\u09CD\u09A5": "\u0161\u2019",
  "\u09A8\u09CD\u09A6": "\u203A`",
  "\u09A8\u09CD\u099F": "\u203AU",
  "\u09A8\u09CD\u09AC": "\u0161^",
  "\u09A8\u09CD\u09A6\u09CD\u09AC": "\u203A\xD8",
  "\u09A8\u09CD\u09A4\u09CD\u09AC": { modern: "\u0161\xCD\xA1", classic: "\u0161\u2014\xA1" },
  // প ফ ব ভ ম
  "\u09AA\u09CD\u099F": "\xDE",
  "\u09AA\u09CD\u09A4": "\xDF",
  "\u09AA\u09CD\u09AA": "\xE0",
  "\u09AA\u09CD\u09B8": "\xE1",
  "\u09AC\u09CD\u099C": "\xE2",
  "\u09AC\u09CD\u09A6": "\xE3",
  "\u09AC\u09CD\u09A7": "\xE4",
  "\u09AD\u09CD\u09B0": "\xE5",
  "\u09AE\u09CD\u09A8": "g\u0153",
  "\u09AE\u09CD\u09AB": "\xE7",
  "\u09AE\u09CD\u09AA": "\xA4\xFA",
  "\u09AE\u09CD\u09AC": "\xA4^",
  "\u09AE\u09CD\u09AD": "\xA4\xA2",
  "\u09AE\u09CD\u09AD\u09CD\u09B0": "\xA4\xA3",
  "\u09AE\u09CD\u09AE": "\xA4\xA7",
  "\u09AE\u09CD\u09B2": { modern: "\xA4\xF8", classic: "\xA4\xAC" },
  // ল শ ষ স হ
  "\u09B2\u09CD\u0995": "\xE9",
  "\u09B2\u09CD\u0997": "\xEA",
  "\u09B2\u09CD\u099F": "\xEB",
  "\u09B2\u09CD\u09A1": "\xEC",
  "\u09B2\u09CD\u09AA": "\xED",
  "\u09B2\u09CD\u09AB": "\xEE",
  "\u09B6\u09CD\u099A": "\xF0",
  "\u09B6\u09CD\u099B": "\xF1",
  "\u09B7\u09CD\u09A3": "\xF2",
  "\u09B7\u09CD\u099F": "\xF3",
  "\u09B7\u09CD\u09A0": "\xF4",
  "\u09B7\u09CD\u09AB": "\xF5",
  "\u09B7\u09CD\u0995": "\xAE\u2039",
  "\u09B7\u09CD\u09AA": "\xAE\xFA",
  "\u09B7\u09CD\u09AE": "\xAE\xA7",
  "\u09B7\u09CD\u0995\u09CD\u09B0": "\xAE\u0152",
  "\u09B8\u09CD\u0996": "\xF6",
  "\u09B8\u09CD\u099F": "\xF7",
  "\u09B8\u09CD\u09AB": "\xF9",
  "\u09B8\u09CD\u0995": "\xAF\u2039",
  "\u09B8\u09CD\u0995\u09CD\u09B0": "\xAF\u0152",
  "\u09B8\u09CD\u09A4": { modern: "\xAF\xCD", classic: "\xAF\u2014" },
  "\u09B8\u09CD\u09A4\u09CD\u09B0": "\xAF\xBF",
  "\u09B8\u09CD\u09A5": "\xAF\u2019",
  "\u09B8\u09CD\u09AA": "\xAF\xFA",
  "\u09B8\u09CD\u09AC": "\xAF^",
  "\u09B8\u09CD\u09AE": "\xAF\xA7",
  "\u09B8\u09CD\u09B2": { modern: "\xAF\xF8", classic: "\xAF\xAC" },
  "\u09B9\u09CD\u09A8": "\xFD",
  "\u09B9\u09CD\u09AE": "\xFE"
};
var U2B_FIRST_HALF = {
  "\u09AE": "\xA4",
  "\u09B7": "\xAE",
  "\u09B8": "\xAF",
  "\u099A": "\u201D",
  "\u0999": "\u2022",
  "\u09A8": "\u203A",
  // 'š' before ত থ ব (and ্ত্র ্তু)
  "\u09A6": "\u02DC"
  // '™' before ভ
};
var U2B_SECOND_HALF = {
  "\u09AF": "\xA8",
  "\u09B0": "\xAA",
  "\u09AC": "\xA1",
  "\u09AE": "\xA5",
  "\u09B2": "\xF8",
  "\u09A8": "\u0153",
  "\u09A3": "\xE8",
  "\u0995": "\u2039",
  "\u09A4": "\xCD",
  "\u09A5": "\u2019",
  "\u09AD": "\xA2",
  "\u09AA": "\xFA",
  "\u0995\u09CD\u09B0": "\u0152",
  "\u09A4\u09CD\u09B0": "\xBF",
  "\u09AD\u09CD\u09B0": "\xA3"
};
var U2B_WIDE_KAR_CONSONANTS = "\u0996\u0997\u0998\u09A3\u09A5\u09A6\u09A7\u09A8\u09AA\u09AC\u09AE\u09AF\u09B0\u09B2\u09B6\u09B7\u09B8\u09B9\u09DF";
var BIJOY_FONT_NAMES = [
  "SutonnyMJ",
  "SutonnyOMJ",
  "SutonnyCMJ",
  "SutonnyEMJ",
  "SutonnySushreeMJ",
  "SutonnySushreeOMJ",
  "AnandaMJ",
  "AtraiMJ",
  "BhagirathiMJ",
  "BongshaiMJ",
  "BurigangaMJ",
  "ChandrabatiMJ",
  "ChandrabatiOMJ",
  "ChitraMJ",
  "DhakaMJ",
  "DhanshirhiMJ",
  "GangaMJ",
  "GoomtiMJ",
  "GorayMJ",
  "IchamotiMJ",
  "JamunaMJ",
  "JomunaMJ",
  "KarnaphuliMJ",
  "KarotoaMJ",
  "KongshoMJ",
  "MadhumatiMJ",
  "MeghnaMJ",
  "MohanandaMJ",
  "MoyurakshiMJ",
  "PadmaMJ",
  "ProtikMJ",
  "RupshaMJ",
  "SalimarMJ",
  "SandhyaMJ",
  "ShitalakshyaMJ",
  "SugondhaMJ",
  "SulekhaMJ",
  "SurmaMJ",
  "TeestaMJ",
  "TitasMJ",
  "TuragMJ",
  "BijoyMJ"
];

// src/engine/englishWords.ts
var EN_WORDS = (
  // function words, pronouns, auxiliaries
  "a about above across after again against ago all almost alone along already also although always am among an and another any anybody anyone anything anyway anywhere are around as at away back be because been before behind being below beside besides between beyond both but by can cannot could did do does doing done down during each either else enough even ever every everybody everyone everything everywhere except few for from further had has have having he her here hers herself him himself his how however i if in inside instead into is it its itself just least less like many may me might mine more most much must my myself near neither never no nobody none nor not nothing now of off often on once one only onto or other others otherwise our ours ourselves out outside over own per perhaps please quite rather same several shall she should since so some somebody someone something sometimes somewhere soon still such than that the their theirs them themselves then there therefore these they this those though through throughout thus till to together too toward towards under unless until up upon us very via was we well were what whatever when whenever where wherever whether which while who whoever whole whom whose why will with within without would yes yet you your yours yourself yourselves ate awoke became began begun bent bet bit bitten blew blown bore born bought bound bred broke broken brought built burnt burst caught chose chosen clung came cost crept cut dealt dug dove drew drawn dreamt drank drunk drove driven eaten fell fallen fed felt fought found fled flew flown forbade forbidden forgot forgotten forgave forgiven froze frozen gave given went gone got gotten grew grown hung heard hid hidden hit held hurt kept knelt knew known laid led leant leapt learnt left lent let lay lain lit lost made meant met mistook paid proved put quit read rode ridden rang rung rose risen ran said saw seen sought sold sent set shook shaken shed shone shot showed shown shrank shut sang sung sank sunk sat slept slid spoke spoken sped spent spun spat split spread sprang stood stole stolen stuck stung struck strove swore sworn swept swam swum swung took taken taught tore torn told thought threw thrown understood undertook woke woken wore worn wove won wound wrote written children men women people feet teeth geese mice data criteria phenomena media analyses ability able abroad absence absent absolute absolutely absorb abstract abuse academic academy accept acceptable acceptance access accessible accident accommodation accompany accomplish accord accordance according account accountant accounting accuracy accurate accuse achieve achievement acid acknowledge acquire acquisition acre act action active activity actor actress actual actually adapt add addition additional address adequate adjust adjustment administration administrative administrator admire admission admit adopt adult advance advanced advantage adventure advertise advertisement advertising advice advise adviser advisor advocate affair affect afford afraid afternoon afterwards age agency agenda agent aggressive agree agreement agricultural agriculture ahead aid aim air aircraft airline airport alarm album alcohol alert alike alive allocate allocation allow allowance ally alongside alter alternative amazing ambassador ambition ambulance amend amendment amount amuse analysis analyst analyze analyse ancient anger angle angry animal annex announce announcement annual answer anticipate anxiety anxious apart apartment apologize apology apparent apparently appeal appear appearance appendix apple applicant application apply appoint appointment appreciate approach appropriate approval approve approximately april architect architecture area argue argument arise arm armed army arrange arrangement arrest arrival arrive arrow art article artificial artist artistic ask aspect assault assembly assess assessment asset assign assignment assist assistance assistant associate association assume assumption assure atmosphere attach attachment attack attempt attend attendance attention attitude attorney attract attraction attractive audience audio audit auditor august aunt author authority authorize auto automatic automatically autumn availability available average avoid award aware awareness awful baby bachelor background backup bad badly bag bake balance ball ban band bank banker banking bar barrier base baseball based basic basically basis basket bath bathroom battery battle bay beach bean bear beat beautiful beauty become bed bedroom beer beg begin beginning behalf behave behavior behaviour belief believe bell belong beloved belt bench beneficial beneficiary benefit best bet better bicycle bid big bike bill billion bin biology bird birth birthday bit bite bitter black blade blame blank blind block blog blood blow blue board boat body boil bold bomb bond bone bonus book booking boost boot border bored boring borrow boss both bother bottle bottom bounce boundary bowl box boy brain branch brand brave bread break breakfast breast breath breathe brick bridge brief briefly bright brilliant bring broad broadcast brother brown brush budget buffer bug build builder building bulk bullet bunch burden bureau burn bus bush business businessman busy butter button buy buyer cab cabin cabinet cable cafe cake calculate calculation calculator calendar call calm camera camp campaign campus cancel cancer candidate candle cap capable capacity capital captain capture car carbon card care career careful carefully carpet carry cart cartoon case cash cast casual cat catalog catalogue catch category cattle cause caution cease ceiling celebrate celebration cell cellphone center centre central century ceremony certain certainly certificate certification certify chain chair chairman chairperson challenge chamber champion championship chance change channel chapter character characteristic charge charity chart charter chase chat cheap check checklist cheek cheese chemical chemistry cheque chest chicken chief child childhood chip chocolate choice choose church cigarette cinema circle circular circumstance citizen citizenship city civil civilian claim clarify class classic classical classification classify classroom clean clear clearly clerk clever click client climate climb clinic clinical clock close closely clothes clothing cloud club clue cluster coach coal coast coat code coffee cognitive cold collaborate collapse colleague collect collection collective collector college colonel colony color colour column combat combination combine come comedy comfort comfortable command commander comment commerce commercial commission commissioner commit commitment committee commodity common commonly communicate communication community company comparable compare comparison compensation compete competent competition competitive competitor compile complain complaint complete completely completion complex compliance complicated comply component compose composition compound comprehensive comprise compromise compulsory computer computing concentrate concentration concept concern concerned concert conclude conclusion concrete condition conduct conference confidence confident confidential confirm confirmation conflict confuse confusion congratulate congress connect connection conscious consent consequence consequently conservation conservative consider considerable consideration consist consistent constant constantly constitute constitution constitutional construct construction consult consultant consultation consume consumer consumption contact contain container contemporary content contest context continent continue continuous contract contractor contrast contribute contribution control controller controversial convenient convention conventional conversation conversion convert convince cook cookie cool cooperate cooperation cooperative coordinate coordinator cope copy copyright core corner corporate corporation correct correction correctly correspond correspondence cost cotton cough council councillor counsel counselor count counter country county couple courage course court cousin cover coverage cow crack craft crash crazy cream create creation creative creature credit crew crime criminal crisis critical criticism criticize crop cross crowd crucial cry cultural culture cup cure curious currency current currently curriculum custom customer customs cut cycle dad daily damage dance danger dangerous dare dark data database date daughter day dead deadline deal dealer dear death debate debt decade december decent decide decision declaration declare decline decrease dedicate deep deeply default defeat defence defend defense deficit define definitely definition degree delay delegate delegation delete deliberately delicate delight deliver delivery demand democracy democratic demonstrate demonstration deny department departure depend dependent deposit depth deputy derive describe description desert deserve design designer desire desk desktop despite destination destroy destruction detail detailed detect detection determination determine develop developer development device devote diagram dial dialog dialogue diary dictionary die diet differ difference different differently difficult difficulty dig digital dimension dinner direct direction directly director directory dirty disability disabled disadvantage disagree disappear disaster discipline discount discover discovery discuss discussion disease dish dismiss disorder display dispose disposal dispute distance distinct distinction distinguish distribute distribution district disturb diverse divide division divorce doctor doctorate document documentation dog dollar domain domestic dominant donate donation donor door dose double doubt download dozen draft drag drama dramatic draw drawing dream dress drink drive driver drop drug dry due dull duplicate duration during dust duty dynamic eager ear early earn earnings earth ease easily east eastern easy eat economic economics economy edge edit edition editor editorial educate educated education educational effect effective effectively efficiency efficient effort egg eight eighteen eighty elderly elect election electric electrical electricity electronic electronics element elementary elephant eleven eligible eligibility eliminate email embassy emerge emergency emotion emotional emphasis emphasize empire employ employee employer employment empty enable encounter encourage end ending enemy energy enforce enforcement engage engagement engine engineer engineering english enhance enjoy enormous enquiry ensure enter enterprise entertainment enthusiasm entire entirely entitle entity entrance entry envelope environment environmental episode equal equally equipment equivalent era error escape especially essay essential establish establishment estate estimate ethnic evaluate evaluation evening event eventually evidence evil exact exactly exam examination examine example exceed excellent exception exchange excite excited exciting exclude exclusive excuse execute execution executive exercise exhibition exist existence existing exit expand expansion expect expectation expenditure expense expensive experience experiment expert expertise explain explanation explore export expose exposure express expression extend extension extensive extent external extra extract extraordinary extreme extremely eye face facebook facility fact factor factory faculty fail failure fair fairly faith fall false familiar family famous fan fancy far farm farmer fashion fast fat father fault favor favour favorite favourite fear feature february federal fee feed feedback feel feeling fellow female fence festival fever few fiction field fifteen fifth fifty fight fighter figure file fill film filter final finally finance financial find finding fine finger finish fire firm first fiscal fish fit five fix fixed flag flat flexible flight float flood floor flow flower fly focus fold folder folk follow following food foot football force foreign forest forever forget forgive fork form formal format former formula forth fortune forum forward foundation founder four fourteen fourth fraction frame framework free freedom freeze frequency frequent frequently fresh friday fridge friend friendly friendship front fruit fuel full fully fun function fund fundamental funding funeral funny furniture future gain gallery game gap garage garden gas gate gather gazette gear gender general generally generate generation generous gentle gentleman genuine geography get ghost giant gift girl give glad glass global glove go goal god gold golden golf good goods govern governance government governor grab grade gradually graduate graduation grain grand grandfather grandmother grant graph graphic graphics grass grateful grave great green greet grey gray grocery gross ground group grow growth guarantee guard guess guest guidance guide guideline guilty guitar gun guy habit hair half hall hand handle handling hang happen happy hard hardly hardware harm hat hate head headline headquarters health healthy hear hearing heart heat heaven heavy height hello help helpful hence heritage hero hesitate hi hide high highlight highly highway hill hire historic historical history hold holder holiday hollow holy home homework honest honey honor honour hope horizon horrible horse hospital host hot hotel hour house household housing huge human humor hundred hunger hungry hunt hurry husband hydrogen ice icon idea ideal identical identification identify identity ignore ill illegal illness illustrate image imagination imagine immediate immediately immigrant immigration impact implement implementation implication imply import importance important impose impossible impress impression impressive improve improvement incentive inch incident include including income incorporate increase increasingly incredible indeed independence independent index indicate indication indicator individual indoor industrial industry inevitable infant infection inflation influence inform informal information infrastructure ingredient initial initially initiative injury inner innocent innovation input inquiry insert insist inspect inspection inspector install installation instance instant institute institution institutional instruction instructor instrument insurance intellectual intelligence intelligent intend intense intention interaction interest interested interesting interface interim internal international internet interpret interpretation interval intervention interview introduce introduction invest investigate investigation investment investor invitation invite invoice involve involvement iron island issue item jacket jail january job join joint joke journal journalist journey joy judge judgment judgement juice july jump june junior jury justice justify keen keep key keyboard kick kid kill kind king kiss kit kitchen knee knife knock know knowledge lab label labor labour laboratory lack lady lake land landscape language laptop large largely last late later latest latter laugh launch law lawyer lay layer layout lazy lead leader leadership leading leaf league lean learn learning lease leave lecture lecturer left leg legacy legal legislation leisure lemon lend length lesson letter level liability liberal library licence license lid lie life lifestyle lift light likely limit limitation limited line link lip liquid list listen literacy literally literature little live lively living load loan local locate location lock log login logo logout lonely long look loose lord lose loss lot loud love lovely lover low lower loyal luck lucky lunch lung luxury machine mad magazine magic mail main mainly maintain maintenance major majority make maker male mall man manage management manager mandatory manner manual manufacture manufacturer manufacturing map march margin mark marker market marketing marriage married marry mass massive master match mate material mathematics maths matter maximum maybe mayor meal mean meaning means meanwhile measure measurement meat mechanism medal medical medicine medium meet meeting member membership memo memorandum memory mental mention menu mercy mere merely merge merit message metal meter method metre middle midnight might mild mile military milk million mind minimum minister ministry minor minority minute miracle mirror miss missing mission mistake mix mixed mixture mobile mode model modem moderate modern modify module mom moment monday money monitor month monthly mood moon moral morning mortgage mother motion motivate motivation motor mount mountain mouse mouth move movement movie moving mrs ms mr multiple municipal murder muscle museum music musical muslim mutual mystery nail naked name narrow nation national nationality native natural naturally nature navy nearby nearly neat necessarily necessary neck need negative negotiate negotiation neighbor neighbour neighborhood nephew nerve nervous net network neutral new newly news newspaper next nice niece night nine nineteen ninety noise noisy nominate nomination nominee non normal normally north northern nose note notebook notice notification notify novel november number numerous nurse nursery nut object objection objective obligation observation observe obtain obvious obviously occasion occasionally occupation occupy occur ocean october odd offence offense offer office officer official offline oil okay ok old online open opening operate operation operational operator opinion opponent opportunity oppose opposite opposition option optional orange order ordinary organ organic organisation organise organization organize orientation origin original originally outcome outdoor outline output outstanding overall overcome overseas overtime owe owner ownership oxygen pace pack package page pain paint painting pair palace pale panel panic paper paragraph parent park parking parliament part participant participate participation particular particularly partly partner partnership party pass passage passenger passion passport password past patch path patience patient pattern pause pay payable payment peace peaceful peak pen penalty pencil pending pension percent percentage perfect perfectly perform performance period permanent permission permit person personal personally personnel perspective persuade pet petition petrol phase philosophy phone photo photograph photographer phrase physical physically physician physics piano pick picture pie piece pig pile pilot pin pink pipe pitch pity place plain plan plane planet planning plant plastic plate platform play player pleasant pleased pleasure pledge plenty plot plus pocket poem poet poetry point police policy polite political politician politics poll pollution pool poor pop popular population port portal portfolio portion position positive possess possession possibility possible possibly post postal poster postpone pot potato potential pound pour poverty powder power powerful practical practice practise praise pray prayer precise precisely predict prefer preference pregnant preliminary premier premises premium preparation prepare prescribe presence present presentation preserve president press pressure presume pretend pretty prevent prevention previous previously price pride priest primary prime prince princess principal principle print printer printing prior priority prison prisoner privacy private privilege prize probably problem procedure proceed proceeding process processing produce producer product production productive profession professional professor profile profit program programme programming progress prohibit project promise promote promotion prompt proof proper properly property proportion proposal propose prosecution prospect protect protection protest proud prove provide provided provider province provision public publication publicity publish publisher pull punish punishment pupil purchase pure purple purpose pursue push qualification qualified qualify quality quantity quarter queen query question questionnaire queue quick quickly quiet quote race racial radio rail railway rain raise range rank rapid rapidly rare rarely rate ratio raw reach react reaction reader reading ready real realistic reality realize realise really reason reasonable recall receipt receive receiver recent recently reception recipient recognition recognize recommend recommendation record recording recover recovery recruit recruitment red reduce reduction redundant refer referee reference reflect reform refugee refund refuse regard regarding region regional register registered registrar registration regret regular regularly regulate regulation reject relate related relation relationship relative relatively relax release relevant reliable relief relieve religion religious reluctant rely remain remaining remark remarkable remember remind reminder remote removal remove renew renewal rent repair repeat replace replacement reply report reporter represent representation representative republic reputation request require requirement rescue research researcher reservation reserve resident residential resign resignation resist resistance resolution resolve resort resource respect respective respectively respond response responsibility responsible rest restaurant restore restrict restriction result retail retain retire retired retirement return reveal revenue reverse review revise revision revolution reward rice rich rid ride right ring rise risk river road rock role roll romantic roof room root rope rough round route routine row royal rub rubbish rude ruin rule ruler rumour run rural rush sad safe safety sake salary sale salt sample sanction sand satellite satisfaction satisfied satisfy saturday sauce save saving savings say scale scan scanner scenario scene schedule scheme scholar scholarship school science scientific scientist scope score screen script sea seal search season seat second secondary secret secretary section sector secure security see seed seek seem segment seize select selection self sell seller seminar senate senator send senior sense sensitive sentence separate separately september sequence series serious seriously servant serve server service session settle settlement seven seventeen seventy severe sex sexual shade shadow shake shall shape share shareholder sharp sheet shelf shell shelter shift shine ship shirt shock shoe shoot shop shopping shore short shortly shot shoulder shout show shower shut sick side sight sign signal signature significance significant significantly signed silence silent silk silly silver similar similarly simple simply sing singer single sink sir sister site situation six sixteen sixty size skill skin sky sleep slide slight slightly slip slow slowly small smart smell smile smoke smooth snake snow social society soft software soil soldier sole solid solution solve son song sophisticated sorry sort soul sound soup source south southern space spare speak speaker special specialist specific specifically specify speech speed spell spend spirit spiritual split sponsor sport spot spread spring square stable staff stage stair stake stamp stand standard star start state statement station statistic statistics status stay steady steal steel step stick stock stomach stone stop storage store storm story straight strange stranger strategic strategy stream street strength strengthen stress stretch strict strike string strip stroke strong strongly structure struggle student studio study stuff stupid style subject submission submit subscribe subscription subsequent subsidy substance substantial succeed success successful successfully sudden suddenly suffer sufficient sugar suggest suggestion suit suitable sum summary summer summit sun sunday super superior supervise supervision supervisor supply support supporter suppose supreme sure surely surface surgery surname surplus surprise surprised surround surrounding survey survival survive suspect suspend suspension sustainable swear sweet swim switch symbol sympathy symptom system systematic table tablet tackle tag tail take tale talent talk tall tank tap tape target task taste tax taxi tea teach teacher teaching team tear technical technique technology teen telephone television tell temperature temple temporary tend tendency tender tennis tension tent term terminal terrible territory terror terrorist test testing text textbook thank thanks theatre theater theme theory therapy thick thief thin thing think third thirsty thirteen thirty thought thousand thread threat threaten three throat throw thursday ticket tidy tie tight time timetable tiny tip tired title today toe toilet tomorrow tone tongue tonight tool tooth top topic total totally touch tough tour tourism tourist towel tower town toy trace track trade trader trading tradition traditional traffic tragedy train trainee trainer training transaction transfer transform transition translate translation transmit transparent transport transportation trap travel treasure treasurer treasury treat treatment treaty tree tremendous trend trial tribe trick trip troop trouble truck true truly trust trustee truth try tube tuesday tune turn tutor twelve twenty twice twin two type typical typically tyre ugly ultimate ultimately umbrella unable uncle uncomfortable understand understanding unemployed unemployment unexpected unfair unfortunately uniform union unique unit unite united unity universal universe university unknown unlike unlikely unusual update upgrade upload upper upset upstairs urban urge urgent usage use used useful user usual usually utility vacancy vacation valid validity valley valuable value van variable variation variety various vary vast vegetable vehicle venture venue verify version versus vessel veteran via victim victory video view viewer village violence violent virtual virus visa visible vision visit visitor visual vital voice volume voluntary volunteer vote voter voucher wage wait waiter wake walk wall wallet want war warm warn warning warranty wash waste watch water wave way weak wealth weapon wear weather web website wedding wednesday week weekend weekly weigh weight weird welcome welfare west western wet wheel whereas white wide widely wife wild willing win wind window wine wing winner winter wire wise wish withdraw withdrawal witness woman wonder wonderful wood wooden word work worker working workplace workshop world worried worry worse worst worth worthy wound wrap write writer writing wrong yard yeah year yearly yellow yesterday young youth zero zone zoom about account acrobat add adobe admin agent ai ajax alt android api app apps apple archive attachment audio avro backup bangla bangladesh bar barcode beta bijoy bing bit bkash blackberry blog blogger bluetooth bold bookmark boot bootstrap brac broadband browser bug bullet byte cache camera canva captcha cc checkbox chrome chromebook click clipboard cloud cmd codec comma compress compressed compression config configure console converter cookie cpu crop css csv ctrl cursor cyber dashboard debug decrypt delete desktop dialog dhaka digital docs docx domain dot dotnet download dpi drive dropbox dropdown dvd ebook ecommerce edge edit editor email emoji encrypt encryption enter error esc ethernet excel exe export extension facebook fax feed file filename filter firefox firewall flash folder font footer format forum frame freeware gallery gb gif github gmail google gps grameenphone graphics grid gui hack hacker hashtag header helpline homepage host hosting hotline html http https huawei hyperlink icon ict ieee imo inbox indesign index install instagram internet intranet ios ip iphone ipad italic java javascript jpeg jpg js json kb kernel keyboard keyword kindle kova kovapdf laptop layout lenovo linkedin linux localhost login logout mac macbook macos malware margin mb media megabyte menu merge messenger meta microsoft modem monitor motherboard mouse mozilla mp mpeg ms msword multimedia mysql nagad netflix netbook newsletter nikosh nokia notepad notepadplus nvidia ocr office offline onedrive online opera oppo oracle orientation outlook overlay pagination paint password paste patch pathao payoneer paypal pc pdf pdfs pen pendrive photoshop php pixel pixels playstore plugin png podcast popup portal portrait powerpoint ppt pptx preview printer processor profile programmer proxy publisher python qr query ram realme redo refresh register reload remote render reset resize resolution restore robi rom rotate router rss safari samsung sans scan scanner screenshot scroll sdk sd search selfie seo serif server setup sharepoint shortcut sidebar signin signout signup sim sitemap skype slack slideshow sms smartphone snapchat software spam spreadsheet sql ssd ssl startup storage submit subtitle sutonny sutonnymj symbian sync tab tablet tag taskbar teams telegram teletalk template terminal textbox thumbnail tiff tiktok timeline toolbar toolkit touchpad tweet twitter txt typeface typing ubuntu uber undo unicode uninstall unlock unzip upazila upload url usb username utf ux ui validate vector verify viber video vimeo virus vivo vpn walton wallpaper web webcam webinar webmail webpage webp website whatsapp widget wifi wiki wikipedia windows wireless wizard word wordpress workbook worksheet www xiaomi xls xlsx xml yahoo youtube zip abandon abbey absorb abundant academy accent accessory accidental acclaim accustomed ache acquaint acre acting adapter addict adjacent admiral adolescent adore adorable adverse aerial affection affordable afloat agile aging agony ahead aide aisle alarm alias alien align alley allergy alliance alligator alphabet altar alumni amateur amber ambiguous ample anchor ankle anniversary annoy antenna anthem antique anybody apron aquarium arch arena armour armor arrogant arrow artwork ash ashamed aside asleep assemble assert asthma astonish astronaut athlete atom attic auction aunt autograph avenue avocado await awake awkward axe axis bacon badge bait bakery balcony bald ballet balloon ballot bamboo banana bandage bang banner banquet bare bargain bark barn barrel basin bat batch bathe bead beak beam beard beast bee beef beetle beggar belly berry bias bible bid billion bin bingo biscuit blanket blast blaze bleed blend bless blink bliss blossom blouse blunt blur blush boast bold bolt bomb bonnet boom booth bore borrow bosom bottle boulder bow bowel brace bracelet bracket brake bran brass bravery breed breeze brew bribe bride brisk broom brow bruise brutal bubble bucket buckle bud buddy bulb bull bullet bump bundle burger burglar burst butcher butterfly buzz cabbage cactus cage calf calorie camel canal canoe canvas canyon cape carbon cargo carrot carve castle catalogue cattle cave cedar celery cellar cement cemetery cereal chalk chant chaos chapel charm chef cherry chess chew chick chill chimney chin chip chop chord chore chorus cider cinnamon circus citrus clam clap clay cliff clinic cloak clog closet clown clumsy coach coconut coil coin collar comb comet comic compass comrade cone copper coral cord cork corn cosy cottage couch coward cozy crab cradle cramp crane crate crawl crayon creek crib cricket crisp crocodile crook crow crown crumb crust crystal cub cuckoo cucumber cupboard curl curtain curve cushion dagger dairy daisy dam damp dawn deaf debris decay deck deer delta den dentist deputy desert dessert dew diamond diaper dice dinosaur dirt ditch dive dizzy dock doll dolphin dome donkey doom dough dove drain drawer drift drill drip drown drum duck dumb dump dune dusk dwarf eagle earring earthquake echo eel elbow elegant elf embrace emerald engage envy erase erupt evergreen exhaust fable fairy falcon fame fang farewell feast feather fern ferry fetch fiber fibre fig finch fireworks fist flame flap flash flask flavor flavour flea flee flesh flip flock flour flute foam fog foil forehead fossil fountain fox fragile fragrance frog frost frown fudge fur fuss gadget gallon gamble garlic gasp gaze gem germ giggle ginger giraffe glacier glance glare glide glimpse glitter globe gloom glory glow glue goat goose gorilla gossip gown grace grape grasp grasshopper gravel gravy grease greed grief grill grin grind grip groan groom growl grumble guava gulf gum gust gutter hail hammer hamster handkerchief handsome harbor harbour hare harvest haste hatch hawk hay hazard haze hedge heel hen herb herd hermit hiccup hike hinge hip hippo hive hobby hoe hog hood hoof hook hoop hop horn hose hug hum hump hut hymn igloo illusion imitate inherit ink insect itch ivory jaguar jam jar jaw jazz jealous jeans jelly jewel jewelry jog jolly jungle kangaroo kettle kidney kite kitten knight knit knob knot koala ladder ladle lamb lamp lance lantern lap lark laundry lava lawn leak leap leash leather ledge leek lens leopard lettuce lever lily limb limp linen lion lipstick lizard llama lobster locker locust lollipop loop lotion lotus lump lung lure lush lyric magnet maid mailbox mammal mane mango mansion maple marble mare marsh mask mast mat mattress maze meadow melody melon mermaid mess meteor mice microwave mint mist mitten moan mob mock mold mole monk monkey monster moose mop moss moth motto mould mound mow mud mug mule mumble mural mushroom mustard mutter muzzle napkin nectar needle nest net nibble nickel noodle noon nostril nugget nun oak oar oath oatmeal octopus olive omelet onion orbit orchard orchestra orchid ostrich otter oven owl ox oyster paddle padlock pail palm pancake panda pants papaya parade parrot pasta pastry paw pea peach peacock peanut pear pearl pebble pedal peel pelican penguin pepper perfume pest petal pickle pigeon pillow pine pineapple pirate pistol plank plum plumber pole pond pony poodle popcorn porch porridge possum potter pouch prawn prism prune puddle puff pulse pump pumpkin punch puppet puppy purse puzzle python quack quail quilt rabbit raccoon radish raft rag rake ranch rash rat rattle raven razor reef reindeer rhino rhyme rib ribbon riddle rifle rim ripe ripple roar robe robin rocket rod rodent rooster rose rot rug rust saddle sail salad salmon sandal sardine satin saucer sausage saw scarf scissors scold scoop scooter scorpion scramble scrap scratch scream screw scrub seagull seal seaweed shark shawl sheep shepherd shield shiver shrimp shrub shrug sieve silk sip siren skate skeleton sketch ski skirt skull skunk sled sleeve slice slipper slope slot sloth slug slum smash snack snail sneeze sniff snore snout soap sock sofa soldier soup spade spark sparrow spear spice spider spike spinach spine spit sponge spoon squash squeeze squid squirrel stable stack stag stain stake stall stapler starch statue steam stem stew sting stir stool stork stove straw strawberry stripe stroll stump suitcase sunflower swamp swan sweater sweat swing sword syrup tadpole tangle tar teapot teddy telescope thorn thumb thunder tiger tile timber toad toast toffee tomato tortoise towel trail tram trolley trophy trousers trumpet trunk tulip tummy turkey turtle tusk twig udder unicorn utensil valve vase velvet vest vine vinegar violin vulture waddle wagon waist walnut walrus wand wardrobe wasp waterfall wax weasel weave web wheat whale whip whisker whisper whistle wick wig windmill wolf worm wrist yacht yak yarn yawn yogurt yolk zebra zipper able accept add admit afford agree allow answer appear apply argue arrange arrive ask attack avoid bake bathe beg behave belong bend blame bless boil bomb book bore borrow bounce bow box brake branch breathe brush bump burn bury buzz calculate call camp care carry cause challenge change charge chase cheat check cheer chew choke chop claim clap clean clear clip close coach collect comb command complain complete concentrate concern confess confuse connect consider contain continue copy correct cough count cover crack crash crawl cross crush cry cure curl curve cycle dam damage dance dare decay deceive decide decorate delay delight deliver depend describe desert deserve destroy detect develop disagree disappear disapprove discover dislike divide double doubt drag drain dream dress drip drop drown dry dust earn educate embarrass employ empty encourage end enjoy enter entertain escape examine excite excuse exercise exist expand expect explain explode extend face fade fail fancy fasten fax fear fence fetch file fill film fire fit fix flap flash float flood flow flower fold follow fool force form found frame frighten fry gather gaze glow glue grab grate grease greet grin grip groan guarantee guard guess guide hammer hand handle hang happen harm hate haunt head heal heap heat help hook hop hope hover hug hum hunt hurry identify ignore imagine impress improve include increase influence inform inject injure instruct intend interest interfere interrupt introduce invent invite irritate itch jail jam jog join joke judge juggle jump kick kill kiss kneel knit knock knot label land last laugh launch learn level license lick lie lighten like list listen live load lock long look love manage march mark marry match mate matter measure melt memorise mend mess mine miss mix moan moor mourn move muddle mug multiply murder nail name need nest nod note notice number obey object observe obtain occur offend offer open order overflow owe own pack paddle paint park part pass pause peck pedal peel peep perform permit phone pick pinch pine place plan plant play please plug point poke polish pop possess post pour practise pray preach precede prefer prepare present preserve press pretend prevent prick print produce program promise protect provide pull pump punch puncture punish push question queue race radiate rain raise reach realise receive recognise record reduce reflect refuse regret reign reject rejoice relax release rely remain remember remind remove repair repeat replace reply report reproduce request rescue retire return rhyme rinse risk rob rock roll rot rub ruin rule rush sack sail satisfy save saw scare scatter scold scorch scrape scratch scream screw scribble scrub seal search separate serve settle shade share shave shelter shiver shock shop shrug sigh sign signal sin sip ski skip slap slip slow smash smell smile smoke snatch sneeze sniff snore snow soak soothe sound spare spark sparkle spell spill spoil spot spray sprout squash squeak squeal squeeze stain stamp stare start stay steer step stir stitch stop store strap strengthen stretch strip stroke stuff subtract succeed suck suffer suggest suit supply support suppose surprise surround suspect suspend switch talk tame tap taste tease telephone tempt terrify test thank thaw tick tickle tie time tip tire touch tour tow trace trade train transport trap travel treat tremble trick trip trot trouble trust try tug tumble turn twist type undress unfasten unite unlock unpack untidy use vanish visit wail wait walk wander want warm warn wash waste watch water wave weigh welcome whine whip whirl whisper whistle wink wipe wish wobble wonder work worry wrap wreck wrestle wriggle yawn yell zip zoom absurd accurate active actual adult afraid aggressive alert alive amazing ambitious ancient angry annual anxious apparent appropriate arrogant ashamed asleep attractive automatic available average awake aware awful bad basic beautiful beneficial bitter blank bold boring brave brief bright brilliant broad broken busy calm capable careful careless casual cautious certain charming cheap cheerful chemical chronic civil classic clean clever close cloudy clumsy coastal cold colorful comfortable comic common competent complex confident conscious constant content convenient cool correct cosy costly crazy creative critical crowded crucial cruel cultural curious current cute damp dangerous dark dead deaf dear decent decisive deep defensive delicate delicious dense dependent desperate different difficult digital direct dirty distant divine domestic double dramatic dry due dull dusty eager early eastern easy economic educational effective efficient elderly electric electronic elegant emotional empty endless energetic enormous entire equal essential eternal ethical even evil exact excellent exciting exotic expensive experienced expert explicit extensive external extra extreme fabulous fair faithful false familiar famous fancy fantastic far fast fat fatal favorable fearful federal fierce final financial fine firm fiscal fit flat flexible fluffy fluent foolish foreign formal former fortunate frank free frequent fresh friendly frozen full funny furious future general generous gentle genuine giant glad global gloomy glorious golden gorgeous graceful gradual grand grateful great greedy grim gross guilty handsome happy hard harmful harsh healthy heavy helpful helpless hidden high hollow holy honest hopeful horrible hostile hot huge humble humid hungry idle ill illegal immediate immense important impossible impressive incredible independent industrial inevitable informal initial innocent inner intelligent intense interior internal invisible jealous joint jolly junior just keen kind large late lazy legal lengthy liberal light likely limited liquid little live lively local logical lonely long loose loud lovely low loyal lucky mad magic main major male mature maximum mean medical medium mental mere mild military minimum minor misty mixed modern modest moist moral mutual narrow nasty national native natural naughty near neat necessary negative nervous neutral new nice noble noisy normal notable novel nuclear numerous obvious occasional odd official old open optimistic oral ordinary organic original outdoor overall painful pale parallel partial passive past patient peaceful perfect permanent personal pleasant plain plastic polite political poor popular positive possible potential powerful practical precious precise pregnant present pretty previous primary prime principal prior private professional profound prominent proper proud public pure quick quiet radical random rapid rare raw ready real realistic reasonable recent regular relative relevant reliable religious remarkable remote responsible rich rigid ripe rough round royal rude rural sad safe salty satisfied scared secondary secret secure senior sensible sensitive separate serious severe shallow sharp shiny short shy sick significant silent silly similar simple sincere single slight slim slow small smart smooth soft solar sole solid sore sorry sour spare special specific spicy splendid square stable steady steep sticky stiff still strange strict strong stupid subtle successful sudden sufficient suitable sunny super superb superior sure surprised suspicious sweet swift tall tame tender terrible thick thin thirsty tidy tight tiny tired total tough tragic tremendous tropical true typical ugly ultimate unable uncertain unfair unhappy unique universal unknown unlikely unusual upper upset urban urgent useful useless usual vague valid valuable various vast violent virtual visible visual vital vivid warm weak wealthy weekly weird welcome western wet whole wicked wide wild wise wonderful wooden worried worthy wrong young barisal barishal bogra bogura chittagong chattogram comilla cumilla cox coxs bazar dinajpur faridpur gazipur jessore jashore khulna kushtia mymensingh narayanganj noakhali pabna rajshahi rangpur savar sylhet tangail ltd limited plc inc corp co pvt"
);
var ACRONYMS_LIST = "AC ACC ADB ADC AGM AI AIDS AM API ASEAN ATM AU BA BB BBA BBC BBS BCC BCS BD BDT BEPZA BERC BGB BGMEA BIDA BIWTA BKMEA BMET BNP BOI BPO BRAC BRTA BRTC BSc BSC BSTI BTCL BTRC BTV BUET CA CAB CCTV CD CDC CEO CFO CGPA CID CIF CMM CNG CNN COO COVID CPA CPU CSR CSS CV DC DCCI DESCO DFID DG DGHS DIG DIT DMP DNA DOB DPE DPP DSE DUET DVD EC EEE EIA EPZ EU EVM FAQ FBCCI FBI FCA FDI FIR FOB GB GDP GMT GP GPA GPS GST HR HSC HTML HTTP HTTPS IBA ICAB ICC ICDDR ICT ID IDB IDRA IELTS IFC ILO IMF IMO INGO IOM IP IPO IQ ISBN ISO ISP IT ITC IUT JSC KB KPI KUET LC LED LGED LGRD LLB LLM LPG MA MB MBA MBBS MD MDG MFS MIS MOU MP MPO MSc MSC MTB NASA NATO NBR NDC NEC NGO NHS NID NOC NRB NSI NSU OCR OK OMR OTP PC PDB PDF PDS PhD PHD PIN PKSF PM PMO PPE PPP PPT PR PS PSC PSD PWD QR RAB RAJUK RAM RJSC ROM RMG SAARC SDG SEO SIM SME SMS SOP SSC SSD SSL TIN TOEFL TT TV UAE UCB UGC UK UN UNDP UNESCO UNFPA UNHCR UNICEF UNO URL USA USAID USB USD UV VAT VGD VGF VIP VPN WASA WFP WHO WTO WWW XML ZIP";
var BANGLA_FIRST_LIST = "GB Ask is me big mr beg KB gb be Pig we MY ai Ai dig Pvt i A a I";
var BANGLA_FIRST = null;
function isBanglaFirst(token) {
  if (BANGLA_FIRST === null) BANGLA_FIRST = new Set(BANGLA_FIRST_LIST.split(" "));
  return BANGLA_FIRST.has(token);
}
var EN_SET = null;
var ACRONYM_SET = null;
function enSet() {
  if (EN_SET === null) {
    EN_SET = new Set(EN_WORDS.split(" ").filter(Boolean));
  }
  return EN_SET;
}
function isKnownAcronym(s) {
  if (ACRONYM_SET === null) ACRONYM_SET = new Set(ACRONYMS_LIST.split(" "));
  return ACRONYM_SET.has(s) || ACRONYM_SET.has(s.toUpperCase());
}
function isEnglishWordForm(lower) {
  const set = enSet();
  const w = lower.replace(/['’]s$/, "").replace(/['’]/g, "");
  if (w.length < 2) return w === "a" || w === "i";
  if (set.has(w)) return true;
  if (w.indexOf("-") > 0) {
    const parts = w.split("-");
    return parts.every((p) => p.length > 0 && (set.has(p) || isEnglishWordForm(p)));
  }
  const tryBase = (b) => b.length >= 2 && (set.has(b) || set.has(b + "e"));
  const undouble = (b) => b.length >= 3 && b[b.length - 1] === b[b.length - 2] ? b.slice(0, -1) : b;
  if (w.endsWith("ies") && tryBase(w.slice(0, -3) + "y")) return true;
  if (w.endsWith("ied") && tryBase(w.slice(0, -3) + "y")) return true;
  if (w.endsWith("es") && tryBase(w.slice(0, -2))) return true;
  if (w.endsWith("s") && !w.endsWith("ss") && set.has(w.slice(0, -1))) return true;
  if (w.endsWith("ed")) {
    const b = w.slice(0, -2);
    if (tryBase(b) || set.has(undouble(b))) return true;
  }
  if (w.endsWith("ing")) {
    const b = w.slice(0, -3);
    if (tryBase(b) || set.has(undouble(b))) return true;
  }
  if (w.endsWith("ers") || w.endsWith("er")) {
    const b = w.endsWith("ers") ? w.slice(0, -3) : w.slice(0, -2);
    if (tryBase(b) || set.has(undouble(b))) return true;
  }
  if (w.endsWith("est")) {
    const b = w.slice(0, -3);
    if (tryBase(b) || set.has(undouble(b))) return true;
  }
  if (w.endsWith("ily") && set.has(w.slice(0, -3) + "y")) return true;
  if (w.endsWith("ly") && tryBase(w.slice(0, -2))) return true;
  if (w.endsWith("ment") && tryBase(w.slice(0, -4))) return true;
  if (w.endsWith("ness") && tryBase(w.slice(0, -4))) return true;
  return false;
}
var BN_ALPHABET = "^$\u0985\u0986\u0987\u0988\u0989\u098A\u098B\u098F\u0990\u0993\u0994\u0995\u0996\u0997\u0998\u0999\u099A\u099B\u099C\u099D\u099E\u099F\u09A0\u09A1\u09A2\u09A3\u09A4\u09A5\u09A6\u09A7\u09A8\u09AA\u09AB\u09AC\u09AD\u09AE\u09AF\u09B0\u09B2\u09B6\u09B7\u09B8\u09B9\u09DC\u09DD\u09DF\u09CE\u0982\u0983\u0981\u09CD\u09BE\u09BF\u09C0\u09C1\u09C2\u09C3\u09C7\u09C8\u09CB\u09CC";
var BN_PAIRS_B64 = "XO+99/8fAAAAAAAAAAAAAACotPxvgwQACt0b6nVXASAEai3xnygAAAAAAAAAAABIgFBKDS4GAAAAAAAAAAAAAAAACAAAAAAJdEyp3xQMAAAAAQAAAABAAgwwarIUAAAAAAAAAAAA0ECHndtdhX8LgCJiJCbApSRAsLL+Q+BbAACACKAgUCkBAAAIAAC4hAAqIER6IP1aAAAAKjEULCWBCgm1ugmfEgADgFAAAEMAAABACADAIDTQASH2E+BSAiAAEAEAYAgNVECAnQW4FAAAAAAAAEhKAhUQYg0BHiGBjgnXm0DfFwAlhEgJgE9JoAIirC7C/yVAASECAeBfUqiQcruv9nsJVG79/lf4twAAIEBgAlxaCpxTen/XvicAAgCACAi/lkAl1l7NjF9LoEPC7SrCpS3QvfH/N+1XEqiYELuJ8CkBUECI1Qj4lwAqJBYqIXxKAtV66j9nfi2FQpGRngj/EgAAgEAAAEsIAAAAAAAAACRAITF2EeRRAiAAABIIAAABcAAA5U0AgAAAAAASAABAAIQTGhAUACAA3r2//wAA0EL33f//fwBIoX/u/38eACRQAbB2EwkAEui82P+/CQAAEAKo0RwAAACIAJSIBQBAC91b+/cXAQAAABAdCAAAkEDn1f/tZQAIAEDAhm4gAAA=";
var PAIRS = null;
var ALPHA_INDEX = null;
function b64decode(s) {
  const tbl = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  const clean = s.replace(/=+$/, "");
  const out = new Uint8Array(Math.floor(clean.length * 6 / 8));
  let buf = 0;
  let bits = 0;
  let o = 0;
  for (let i = 0; i < clean.length; i++) {
    buf = buf << 6 | tbl.indexOf(clean[i]);
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      out[o++] = buf >> bits & 255;
    }
  }
  return out;
}
function pairsReady() {
  if (PAIRS === null) {
    if (!BN_PAIRS_B64) return false;
    PAIRS = b64decode(BN_PAIRS_B64);
    ALPHA_INDEX = /* @__PURE__ */ new Map();
    for (let i = 0; i < BN_ALPHABET.length; i++) ALPHA_INDEX.set(BN_ALPHABET[i], i);
  }
  return true;
}
function banglaWordPlausible(uni) {
  if (!pairsReady()) return true;
  const N = BN_ALPHABET.length;
  const idx = ALPHA_INDEX;
  const pairs = PAIRS;
  let prev = 0;
  let any = false;
  for (let i = 0; i < uni.length; i++) {
    const k = idx.get(uni[i]);
    if (k === void 0 || k < 2) {
      if (any && !(pairs[prev * N + 1 >> 3] & 1 << (prev * N + 1 & 7))) return false;
      prev = 0;
      any = false;
      continue;
    }
    const bit = prev * N + k;
    if (!(pairs[bit >> 3] & 1 << (bit & 7))) return false;
    prev = k;
    any = true;
  }
  if (any) {
    const bit = prev * N + 1;
    if (!(pairs[bit >> 3] & 1 << (bit & 7))) return false;
  }
  return true;
}

// src/engine/bijoy.ts
var RA = "\u09B0";
function isBanglaChar(c) {
  return c >= 2432 && c <= 2559;
}
function isSpaceCode(c) {
  return c === 32 || c === 9 || c === 10 || c === 13 || c === 11 || c === 12 || c === 160 || c === 8232 || c === 8233 || c === 12288 || c >= 8192 && c <= 8202;
}
function isDigitCode(c) {
  return c >= 48 && c <= 57;
}
var C_HAS = 2509;
var C_NUKTA = 2492;
var C_ZWJ = 8205;
var C_ZWNJ = 8204;
var C_RA = 2480;
var C_E = 2503;
var C_AA = 2494;
var C_AU = 2519;
var C_CHANDRA = 2433;
var C_U = 2497;
var C_UU = 2498;
var C_RI = 2499;
var C_REF = 57344;
function consCode(c) {
  if (c >= 2453 && c <= 2489) return c !== 2473 && c !== 2481 && (c < 2483 || c > 2485);
  return c === 2524 || c === 2525 || c === 2527;
}
function preKarCode(c) {
  return c === 2495 || c === C_E || c === 2504;
}
function postKarCode(c) {
  return c === C_AA || c >= 2496 && c <= 2500 || c === C_AU || c === 2507 || c === 2508;
}
function vowelLetterCode(c) {
  return c >= 2437 && c <= 2452 && c !== 2445 && c !== 2446 && c !== 2449 && c !== 2450;
}
function banglaLetterish(c) {
  return c >= 2432 && c <= 2559 && (c < 2534 || c > 2543);
}
var TAB_SIZE = 8960;
var B2U_TAB = new Array(TAB_SIZE);
var FLAGS = new Uint8Array(TAB_SIZE);
var F_SECOND = 1;
var F_FIRST = 2;
var F_DIGITSYM = 4;
var F_STANDALONE = 8;
var F_LETTERSTART = 16;
var F_CONSSTART = 32;
var F_CTX = 64;
for (const k of Object.keys(BIJOY_TO_UNICODE)) {
  const c = k.charCodeAt(0);
  if (k.length !== 1 || c >= TAB_SIZE) continue;
  const v = Array.from(BIJOY_TO_UNICODE[k], (ch) => ch.charCodeAt(0));
  B2U_TAB[c] = v;
  if (consCode(v[0])) FLAGS[c] |= F_LETTERSTART | F_CONSSTART;
  else if (v[0] === C_HAS) FLAGS[c] |= F_LETTERSTART;
}
var setFlag = (chars, f) => {
  for (const ch of chars) FLAGS[ch.charCodeAt(0)] |= f;
};
setFlag("\xCD\xE6\xF8\xD0", F_LETTERSTART | F_CONSSTART);
setFlag("\u2014@\u2212", F_LETTERSTART);
setFlag("\xA8\xAA\xD6\xAB^\u0178\xA1\xA6\xA2\xA3\xA5\xA7\xAC\xAD\u0153\xE8\xFA\u2039\u0152\xBF\u2212", F_SECOND);
setFlag("\xA4\xAE\xAF\u0161\u203A\u02DC\u2122\u2022\u201D", F_FIRST);
setFlag("\xD7\xB1\xB0\xB5\xB9\xB2\xB3\xBC\xBD\xBE", F_DIGITSYM);
setFlag("\xB7\xB0\xB1\xD7\xF7\xB9\xB2\xB3\xBC\xBD\xBE\xBB\xA7", F_STANDALONE);
setFlag("\xA9\xCD@\xE6\xF8\xD0\u201C\u2013\u201A\u0192~\u201E\u2026\u2018\u2019\u2014\u201D&\xF7\xB6t", F_CTX);
function foldInputChar(c) {
  if (c >= 128 && c <= 159) {
    const m = CP1252_C1[c - 128];
    return m ? m : null;
  }
  if (c >= 61472 && c <= 61695) {
    const b = c - 61440;
    if (b >= 128 && b <= 159) {
      const m = CP1252_C1[b - 128];
      return m ? m : null;
    }
    return String.fromCharCode(b);
  }
  if (c === 956) return "\xB5";
  return null;
}
function foldInput(src) {
  let out = null;
  for (let i = 0; i < src.length; i++) {
    const c = src.charCodeAt(i);
    if (c < 128 || c > 159 && c < 956) continue;
    const f = foldInputChar(c);
    if (f !== null) {
      if (out === null) out = src.split("");
      out[i] = f;
    }
  }
  return out === null ? src : out.join("");
}
var CU_TA = 2468;
var CU_THA = 2469;
var CU_MA = 2478;
var CU_NA = 2472;
var CU_LA = 2482;
var CU_SA = 2488;
var CU_NNA = 2467;
var CU_DDA = 2465;
var CU_CA = 2458;
var CU_YA = 2479;
function mapBijoy(s, ctx) {
  const n = s.length;
  let cap = n * 2 + 16;
  let A = new Uint16Array(cap);
  let O = new Uint8Array(cap);
  let len = 0;
  let last = 0;
  const keep = ctx.keep;
  const unknown = ctx.unknown;
  const grow = (need) => {
    if (len + need <= cap) return;
    let nc = cap * 2;
    while (nc < len + need) nc *= 2;
    const a2 = new Uint16Array(nc);
    a2.set(A.subarray(0, len));
    const o2 = new Uint8Array(nc);
    o2.set(O.subarray(0, len));
    A = a2;
    O = o2;
    cap = nc;
  };
  const push = (c) => {
    if (c === C_HAS && last === C_HAS) return;
    if (len >= cap) grow(1);
    A[len] = c;
    O[len++] = 0;
    last = c;
  };
  const pushArr = (arr) => {
    for (let k = 0; k < arr.length; k++) push(arr[k]);
  };
  const opaque = (c) => {
    if (len >= cap) grow(1);
    A[len] = c;
    O[len++] = 1;
    last = 0;
  };
  const lastIsCons = () => consCode(last) || last === C_NUKTA;
  const lastIsConsOrHas = () => lastIsCons() || last === C_HAS;
  const lastIsBangla = () => banglaLetterish(last);
  const kept = (i) => keep !== null && i < n && keep[i] === 1;
  const spaceAt = (i) => i < 0 || i >= n || isSpaceCode(s.charCodeAt(i));
  for (let i = 0; i < n; i++) {
    if (keep !== null && keep[i] === 1) {
      opaque(s.charCodeAt(i));
      continue;
    }
    const c = s.charCodeAt(i);
    const nx = i + 1 < n && !kept(i + 1) ? s.charCodeAt(i + 1) : -1;
    if (c === 65 && nx === 118) {
      push(2438);
      i++;
      continue;
    }
    if (c === 105 && nx === 168) {
      push(C_RA);
      if (len >= cap) grow(1);
      A[len] = C_ZWJ;
      O[len++] = 0;
      last = C_ZWJ;
      push(C_HAS);
      push(CU_YA);
      i++;
      continue;
    }
    const fl = c < TAB_SIZE ? FLAGS[c] : 0;
    if (fl === 0 || fl === F_LETTERSTART || fl === (F_LETTERSTART | F_CONSSTART)) {
      const v0 = c < TAB_SIZE ? B2U_TAB[c] : void 0;
      if (v0 !== void 0) {
        if (v0.length === 1) {
          const cc = v0[0];
          if (!(cc === C_HAS && last === C_HAS)) {
            if (len >= cap) grow(1);
            A[len] = cc;
            O[len++] = 0;
            last = cc;
          }
        } else pushArr(v0);
        continue;
      }
    }
    if (fl & F_STANDALONE) {
      const after = spaceAt(i + 1) || kept(i + 1) || nx >= 0 && ",.;:!?)]".indexOf(String.fromCharCode(nx)) >= 0;
      if ((spaceAt(i - 1) || kept(i - 1)) && after) {
        opaque(c);
        continue;
      }
    }
    if (fl & F_CTX) switch (c) {
      case 169:
        if (lastIsCons() || postKarCode(last)) {
          if (len >= cap) grow(1);
          A[len] = C_REF;
          O[len++] = 0;
        } else opaque(c);
        continue;
      case 205:
        if (last === C_HAS) push(CU_TA);
        else if (lastIsBangla()) pushArr([CU_TA, C_HAS, CU_MA]);
        else opaque(c);
        continue;
      case 64:
        if (last === C_HAS) push(CU_TA);
        else opaque(c);
        continue;
      case 230:
        if (last === C_RA) push(C_U);
        else if (lastIsBangla()) pushArr([CU_MA, C_HAS, CU_NA]);
        else opaque(c);
        continue;
      case 248:
        if (lastIsConsOrHas()) pushArr([C_HAS, CU_LA]);
        else pushArr([CU_SA, C_HAS, CU_NA]);
        continue;
      case 208:
        if (lastIsBangla()) pushArr([CU_NNA, C_HAS, CU_DDA]);
        else opaque(8211);
        continue;
      case 8220:
      // “
      case 8211:
        if (lastIsCons()) push(C_U);
        else opaque(c);
        continue;
      case 8218:
      // ‚
      case 402:
      // ƒ
      case 126:
        if (lastIsCons()) push(C_UU);
        else opaque(c);
        continue;
      case 8222:
      // „
      case 8230:
        if (lastIsCons()) push(C_RI);
        else opaque(c);
        continue;
      case 8216:
        if (last === C_HAS) {
          push(CU_TA);
          push(C_U);
        } else opaque(c);
        continue;
      case 8217:
        if (last === C_HAS) push(CU_THA);
        else opaque(c);
        continue;
      case 8212:
        if (last === C_HAS) push(CU_TA);
        else opaque(c);
        continue;
      case 8221:
        if (nx === 80 || nx === 81 || nx === 84) {
          push(CU_CA);
          push(C_HAS);
        } else opaque(c);
        continue;
      case 38:
        if (lastIsCons()) {
          push(C_HAS);
          if (nx >= 0 && nx < TAB_SIZE && FLAGS[nx] & F_CONSSTART) {
            if (len >= cap) grow(1);
            A[len] = C_ZWNJ;
            O[len++] = 0;
            last = C_ZWNJ;
          }
        } else opaque(c);
        continue;
      case 247: {
        let a = i - 1;
        while (a >= 0 && s.charCodeAt(a) === 32) a--;
        let b = i + 1;
        while (b < n && s.charCodeAt(b) === 32) b++;
        if (a >= 0 && b < n && isDigitCode(s.charCodeAt(a)) && isDigitCode(s.charCodeAt(b))) opaque(c);
        else pushArr(B2U_TAB[c]);
        continue;
      }
      case 182:
        if (spaceAt(i - 1) && spaceAt(i + 1)) opaque(c);
        else pushArr(B2U_TAB[c]);
        continue;
      case 116:
        if (ctx.visargaColon && spaceAt(i - 1) && spaceAt(i + 1)) {
          opaque(58);
          continue;
        }
        break;
      default:
        break;
    }
    if (fl & F_DIGITSYM) {
      let a = i - 1;
      if (c === 215) while (a >= 0 && s.charCodeAt(a) === 32) a--;
      if (a >= 0 && isDigitCode(s.charCodeAt(a)) && !kept(a)) {
        opaque(c);
        continue;
      }
      if (c === 215 && !lastIsBangla()) {
        opaque(c);
        continue;
      }
    }
    if (fl & F_SECOND) {
      const ok = lastIsConsOrHas() || last === C_ZWJ || c === 168 && (vowelLetterCode(last) || last === C_U || last === C_UU || last === C_RI);
      if (!ok) {
        opaque(c);
        continue;
      }
      if (c === 8722) {
        pushArr([C_HAS, CU_LA]);
        continue;
      }
    } else if (fl & F_FIRST) {
      const nf = nx >= 0 && nx < TAB_SIZE ? FLAGS[nx] : 0;
      const ok = c === 8226 ? (nf & F_CONSSTART) !== 0 : (nf & F_LETTERSTART) !== 0;
      if (!ok) {
        opaque(c);
        continue;
      }
    }
    const v = c < TAB_SIZE ? B2U_TAB[c] : void 0;
    if (v !== void 0) {
      if (v.length === 1) push(v[0]);
      else pushArr(v);
      continue;
    }
    if (c >= 55296 && c <= 56319 && i + 1 < n) {
      const lo = s.charCodeAt(i + 1);
      if (lo >= 56320 && lo <= 57343) {
        opaque(c);
        opaque(lo);
        if (unknown) unknown.add(s.slice(i, i + 2));
        i++;
        continue;
      }
    }
    opaque(c);
    if (unknown && c > 126 && !isSpaceCode(c) && !isBanglaChar(c) && c !== C_ZWJ && c !== C_ZWNJ) unknown.add(s[i]);
  }
  return { a: A, o: O, n: len };
}
function reorder(at, nfc) {
  const A = at.a;
  const F = at.o;
  const n = at.n;
  let cap = n + (n >> 1) + 16;
  let O = new Uint16Array(cap);
  let len = 0;
  let lastClusterStart = -1;
  const ensure = (k) => {
    if (len + k <= cap) return;
    let nc = cap * 2;
    while (nc < len + k) nc *= 2;
    const o2 = new Uint16Array(nc);
    o2.set(O.subarray(0, len));
    O = o2;
    cap = nc;
  };
  const put = (c) => {
    if (len + 2 > cap) ensure(2);
    if (nfc && (c === 2524 || c === 2525 || c === 2527)) {
      O[len++] = c === 2524 ? 2465 : c === 2525 ? 2466 : 2479;
      O[len++] = C_NUKTA;
    } else O[len++] = c;
  };
  const insertRef = (pos) => {
    ensure(2);
    O.copyWithin(pos + 2, pos, len);
    O[pos] = C_RA;
    O[pos + 1] = C_HAS;
    len += 2;
  };
  const live = (j) => j < n && F[j] === 0;
  const isConsAt = (j) => live(j) && consCode(A[j]);
  const emitCluster = (j) => {
    put(A[j]);
    j++;
    for (; ; ) {
      if (!live(j)) break;
      const a = A[j];
      if (a === C_NUKTA) {
        put(a);
        j++;
        continue;
      }
      if (a === C_HAS) {
        if (isConsAt(j + 1)) {
          put(a);
          put(A[j + 1]);
          j += 2;
          continue;
        }
        if (live(j + 1) && A[j + 1] === C_ZWNJ && isConsAt(j + 2)) {
          put(a);
          put(C_ZWNJ);
          put(A[j + 2]);
          j += 3;
          continue;
        }
        break;
      }
      if (a === C_ZWJ && live(j + 1) && A[j + 1] === C_HAS && isConsAt(j + 2)) {
        put(a);
        put(C_HAS);
        put(A[j + 2]);
        j += 3;
        continue;
      }
      break;
    }
    return j;
  };
  let i = 0;
  while (i < n) {
    const a = A[i];
    if (F[i] === 1) {
      put(a);
      lastClusterStart = -1;
      i++;
      continue;
    }
    if (a === C_REF) {
      if (lastClusterStart >= 0) {
        insertRef(lastClusterStart);
        lastClusterStart = -1;
      } else {
        put(C_RA);
        put(C_HAS);
      }
      i++;
      continue;
    }
    if (preKarCode(a)) {
      let j = i + 1;
      let chandra = false;
      while (live(j) && A[j] === C_CHANDRA) {
        chandra = true;
        j++;
      }
      if (!isConsAt(j)) {
        put(a);
        if (chandra) put(C_CHANDRA);
        lastClusterStart = -1;
        i = j;
        continue;
      }
      const start = len;
      j = emitCluster(j);
      let hasRef = false;
      while (live(j) && (A[j] === C_REF || A[j] === C_CHANDRA)) {
        if (A[j] === C_REF) hasRef = true;
        else chandra = true;
        j++;
      }
      let kar = a;
      if (hasRef) {
        while (live(j) && A[j] === C_HAS && isConsAt(j + 1)) {
          put(C_HAS);
          put(A[j + 1]);
          j += 2;
        }
      }
      if (a === C_E && live(j) && A[j] === C_AA) {
        kar = 2507;
        j++;
      } else if (a === C_E && live(j) && A[j] === C_AU) {
        kar = 2508;
        j++;
      }
      put(kar);
      if (live(j) && A[j] === C_CHANDRA) {
        chandra = true;
        j++;
      }
      if (chandra) put(C_CHANDRA);
      if (hasRef) insertRef(start);
      lastClusterStart = hasRef ? -1 : start;
      i = j;
      continue;
    }
    if (consCode(a)) {
      const start = len;
      i = emitCluster(i);
      lastClusterStart = start;
      continue;
    }
    if (a === C_CHANDRA && live(i + 1) && postKarCode(A[i + 1])) {
      put(A[i + 1]);
      put(C_CHANDRA);
      i += 2;
      continue;
    }
    if ((a === C_U || a === C_UU || a === C_RI) && lastClusterStart >= 0 && live(i + 1) && A[i + 1] === C_HAS && isConsAt(i + 2)) {
      let j = i + 1;
      while (live(j) && A[j] === C_HAS && isConsAt(j + 1)) {
        put(C_HAS);
        put(A[j + 1]);
        j += 2;
      }
      put(a);
      i = j;
      continue;
    }
    put(a);
    if (!(postKarCode(a) || a === 2434 || a === 2435 || a === C_CHANDRA || a === C_HAS || a === C_ZWNJ)) lastClusterStart = -1;
    i++;
  }
  if (len <= 8192) return String.fromCharCode.apply(null, Array.from(O.subarray(0, len)));
  const parts = [];
  for (let k = 0; k < len; k += 8192) {
    parts.push(String.fromCharCode.apply(null, O.subarray(k, Math.min(len, k + 8192))));
  }
  return parts.join("");
}
function decodeBijoy(src, keep, unknown, opts) {
  if (!src) return "";
  const s = foldInput(src);
  const atoms = mapBijoy(s, { keep, unknown, visargaColon: !!opts.visargaColon });
  return reorder(atoms, opts.nukta !== "precomposed");
}
var LEAD_PUNCT = `([{<"'\xD2\xD4\u201C\u2018\xAB`;
var TRAIL_PUNCT = `)]}>"'.,;:!?\xD3\xD5\u201D\u2019|\xBB`;
var URL_RE = /^(?:https?:\/\/|ftp:\/\/|www\.)[^\s]+$/i;
var EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
var FILE_RE = /^[A-Za-z0-9][A-Za-z0-9_\-.]*\.(?:pdf|docx?|xlsx?|pptx?|txt|csv|rtf|odt|ods|odp|jpe?g|png|gif|bmp|webp|tiff?|svg|heic|zip|rar|7z|html?|css|js|ts|json|xml|md|mp[34]|wav|avi|mkv|mov|exe|apk|msi|epub|psd|ai|eps)$/i;
var NUMBER_RE = /^[0-9]+(?:[.,:/-][0-9]+)*%?$/;
var ORDINAL_RE = /^[0-9]+(?:st|nd|rd|th)$/i;
var ALNUM_CODE_RE = /^[A-Z]{1,6}-?[0-9]{1,6}$/;
var WORD_RE = /^[A-Za-z](?:[A-Za-z'’-]*[A-Za-z])?$/;
var WHOLE_TRAIL = `|.,;:!?)]}"'\xD3\xD5\u201D\u2019`;
var BIJOY_ASCII_SPECIALS = "`_|&^~$\\";
function hasNonAscii(s) {
  for (let i = 0; i < s.length; i++) if (s.charCodeAt(i) > 126) return true;
  return false;
}
function bijoyTokenPlausible(core) {
  const uni = decodeBijoy(core, null, null, { nukta: "precomposed" });
  return banglaWordPlausible(uni);
}
function classifyToken(core, whole) {
  if (whole.length <= 512 && /[.@:/]/.test(whole)) {
    if (URL_RE.test(whole) || EMAIL_RE.test(whole) || FILE_RE.test(whole)) return "E";
    if (URL_RE.test(core) || EMAIL_RE.test(core) || FILE_RE.test(core)) return "E";
  }
  if (core.length > 64 || hasNonAscii(core)) return "B";
  const c0 = core.charCodeAt(0);
  if (c0 >= 48 && c0 <= 57) {
    if (NUMBER_RE.test(core)) return "N";
    if (ORDINAL_RE.test(core)) return "E";
  }
  for (let i = 0; i < core.length; i++) if (BIJOY_ASCII_SPECIALS.indexOf(core[i]) >= 0) return "B";
  if (ALNUM_CODE_RE.test(core)) return isKnownAcronym(core.replace(/[-0-9]/g, "")) || !bijoyTokenPlausible(core) ? "E" : "e";
  if (!WORD_RE.test(core)) return "B";
  const letters = core.replace(/['’-]/g, "");
  if (letters.length === 1) {
    if (letters === "a" || letters === "A") return "a";
    if (letters === "I") return "I";
    return "B";
  }
  if (isBanglaFirst(letters)) return "f";
  const lower = letters.toLowerCase();
  const allCaps = letters === letters.toUpperCase();
  const capitalised = !allCaps && letters[0] === letters[0].toUpperCase() && letters.slice(1) === letters.slice(1).toLowerCase();
  const allLower = letters === lower;
  const inList = isEnglishWordForm(lower);
  if (allCaps) {
    if (inList || isKnownAcronym(letters)) return bijoyTokenPlausible(letters) ? "e" : "E";
    if (letters.length >= 3 && !bijoyTokenPlausible(letters)) return "E";
    return "B";
  }
  if (inList) return bijoyTokenPlausible(letters) ? "e" : "E";
  if ((allLower || capitalised) && letters.length >= 3) return "U";
  return "B";
}
function findEnglish(s, kept) {
  const toks = [];
  const clsCache = /* @__PURE__ */ new Map();
  const n = s.length;
  let line = 0;
  let i = 0;
  while (i < n) {
    const c = s.charCodeAt(i);
    if (isSpaceCode(c)) {
      if (c === 10) line++;
      i++;
      continue;
    }
    let j = i;
    while (j < n && !isSpaceCode(s.charCodeAt(j))) j++;
    let a = i;
    let b = j;
    while (a < b && LEAD_PUNCT.indexOf(s[a]) >= 0) a++;
    while (b > a && TRAIL_PUNCT.indexOf(s[b - 1]) >= 0) b--;
    if (b > a) {
      const core = s.slice(a, b);
      let we = j;
      while (we > i && WHOLE_TRAIL.indexOf(s[we - 1]) >= 0) we--;
      const whole = s.slice(i, we);
      let cls;
      if (whole === core) {
        const hit = clsCache.get(core);
        if (hit === void 0) {
          cls = classifyToken(core, whole);
          clsCache.set(core, cls);
        } else cls = hit;
      } else cls = classifyToken(core, whole);
      if (cls === "E" && (URL_RE.test(whole) || EMAIL_RE.test(whole))) {
        b = i + whole.length;
        a = i;
      }
      if (core.length > 64 && cls !== "E") cls = "B";
      toks.push({ start: a, end: b, line, cls, english: cls === "E", lowerFirst: /^[a-z]/.test(core), bare: a === i && b === j });
    } else {
      toks.push({ start: i, end: i, line, cls: "P", english: false, lowerFirst: false, bare: false });
    }
    i = j;
  }
  if (toks.length === 0) return null;
  const candidate = (t, line0) => t !== void 0 && t.line === line0 && t.cls !== "B" && t.cls !== "U" && t.cls !== "P";
  const plausibleCache = /* @__PURE__ */ new Map();
  for (let k = 0; k < toks.length; k++) {
    const t = toks[k];
    if (t.cls !== "U") continue;
    let p = k - 1;
    while (p >= 0 && toks[p].cls === "P") p--;
    let q = k + 1;
    while (q < toks.length && toks[q].cls === "P") q++;
    const prev = p >= 0 ? toks[p] : void 0;
    if (candidate(prev, t.line) || prev !== void 0 && prev.cls === "u" && prev.line === t.line || candidate(toks[q], t.line)) {
      const w = s.slice(t.start, t.end).replace(/['’-]/g, "");
      let pl = plausibleCache.get(w);
      if (pl === void 0) {
        pl = bijoyTokenPlausible(w);
        plausibleCache.set(w, pl);
      }
      t.cls = pl ? "B" : "u";
    } else t.cls = "B";
  }
  for (let k = 1; k < toks.length; k++) {
    const t = toks[k];
    if (t.cls === "f" && toks[k - 1].cls === "N" && toks[k - 1].bare && toks[k - 1].line === t.line && /^(?:GB|KB|MB|gb|kb|mb)$/.test(s.slice(t.start, t.end))) t.cls = "E";
  }
  let k0 = 0;
  while (k0 < toks.length) {
    const t0 = toks[k0];
    if (t0.cls === "B" || t0.cls === "P") {
      k0++;
      continue;
    }
    const run = [];
    let k = k0;
    const line0 = t0.line;
    while (k < toks.length && toks[k].line === line0 && toks[k].cls !== "B") {
      if (toks[k].cls !== "P") run.push(toks[k]);
      k++;
    }
    let leftB = false;
    for (let m = k0 - 1; m >= 0 && toks[m].line === line0; m--) {
      if (toks[m].cls === "P") continue;
      leftB = toks[m].cls === "B";
      break;
    }
    const rightB = k < toks.length && toks[k].line === line0 && toks[k].cls === "B";
    let sure = 0;
    for (const t of run) if (t.cls === "E") sure++;
    if (sure > 0) {
      const last = run.length - 1;
      for (let m = 0; m <= last; m++) {
        const t = run[m];
        const leftOk = m > 0 || !leftB && sure >= 2;
        const rightOk = m < last || !rightB && sure >= 2;
        switch (t.cls) {
          case "E":
          case "e":
            t.english = true;
            break;
          case "N":
            t.english = run.length > 1;
            break;
          case "f":
          case "u":
            t.english = leftOk && rightOk;
            break;
          case "a":
            t.english = m < last;
            break;
          case "I":
            t.english = leftOk && m < last && run[m + 1].lowerFirst;
            break;
          default:
            break;
        }
      }
    }
    k0 = k;
  }
  let mask = null;
  const seen = /* @__PURE__ */ new Set();
  for (const t of toks) {
    if (!t.english || t.end <= t.start) continue;
    if (mask === null) mask = new Uint8Array(n);
    mask.fill(1, t.start, t.end);
    const w = s.slice(t.start, t.end);
    if (t.cls !== "N" && !seen.has(w)) {
      seen.add(w);
      if (kept.length < 1e3) kept.push(w);
    }
  }
  return mask;
}
var WIDE = new Set(Array.from(U2B_WIDE_KAR_CONSONANTS));
var RA_GLYPHS = /* @__PURE__ */ new Set(["i", "\xAA", "\xD6", "\xAB", "\xCE", "\xB5", "\xE5", "\xBF", "\u0152", "\xA3"]);
function conj(key, classic) {
  const v = U2B_CONJUNCTS[key];
  if (v === void 0) return void 0;
  return typeof v === "string" ? v : classic ? v.classic : v.modern;
}
function secondHalf(key, prev, classic) {
  const base = U2B_SECOND_HALF[key];
  if (base === void 0) return void 0;
  const pc = prev ? prev.code : "";
  const half = prev !== void 0 && prev.kind === "half";
  switch (key) {
    case "\u09AC": {
      if (half) return "^";
      const c = prev ? prev.cons : "";
      if (prev && prev.kind !== "full") return "\xA1";
      if ("\u09B8\u09B7\u09AE\u09A8\u09A6\u09A3".indexOf(c) >= 0) return "^";
      if ("\u09A7\u09AC\u09B9".indexOf(c) >= 0) return "\u0178";
      if ("\u09B6\u0997\u09AA\u09B2".indexOf(c) >= 0) return "\xA6";
      return "\xA1";
    }
    case "\u09AE":
      return half ? "\xA7" : "\xA5";
    case "\u09B0":
      if (prev && prev.kind === "full") {
        if (pc === "c" || pc === "M") return "\xD6";
        if (pc === "d") return "\xAB";
      }
      return "\xAA";
    case "\u09A4":
      if (half) return classic ? "\u2014" : "\xCD";
      return "\u2014";
    case "\u09B2":
      return classic ? "\xAC" : "\xF8";
    default:
      return base;
  }
}
function firstHalf(c, next) {
  const h = U2B_FIRST_HALF[c];
  if (h === void 0) return void 0;
  if (c === "\u09A8") return next === "\u09A4" || next === "\u09A5" || next === "\u09AC" ? "\u0161" : "\u203A";
  if (c === "\u09A6") return next === "\u09AD" ? "\u2122" : "\u02DC";
  return h;
}
function clusterGlyphs(cons, classic) {
  const g = [];
  const n = cons.length;
  let pos = 0;
  let fresh = true;
  while (pos < n) {
    if (fresh) {
      let matched = false;
      for (let k = Math.min(4, n - pos); k >= 2; k--) {
        const key = cons.slice(pos, pos + k).join(HASANTA);
        const v2 = conj(key, classic);
        if (v2 !== void 0) {
          g.push({ code: v2, kind: "lig", cons: cons[pos + k - 1] });
          pos += k;
          matched = true;
          break;
        }
      }
      if (matched) {
        fresh = false;
        continue;
      }
      const c = cons[pos];
      const full = U2B_CONSONANTS[c];
      if (pos + 1 < n) {
        const nx = cons[pos + 1];
        const hasSecond = U2B_SECOND_HALF[nx] !== void 0 || pos + 2 < n && U2B_SECOND_HALF[nx + HASANTA + cons[pos + 2]] !== void 0;
        if (!hasSecond) {
          const h = firstHalf(c, nx);
          if (h !== void 0) {
            g.push({ code: h, kind: "half", cons: c });
            pos++;
            fresh = true;
            continue;
          }
        }
      }
      g.push({ code: full, kind: "full", cons: c });
      pos++;
      fresh = false;
      continue;
    }
    const prev = g[g.length - 1];
    if (pos + 1 < n) {
      const two = cons[pos] + HASANTA + cons[pos + 1];
      const v2 = secondHalf(two, prev, classic);
      if (v2 !== void 0) {
        g.push({ code: v2, kind: "second", cons: cons[pos + 1] });
        pos += 2;
        continue;
      }
    }
    const v = secondHalf(cons[pos], prev, classic);
    if (v !== void 0) {
      g.push({ code: v, kind: "second", cons: cons[pos] });
      pos++;
      continue;
    }
    g.push({ code: "&", kind: "has", cons: "" });
    fresh = true;
  }
  return g;
}
var CodeWriter = class {
  constructor(n) {
    this.len = 0;
    this.buf = new Uint16Array(Math.max(16, n));
  }
  grow(k) {
    let nc = this.buf.length * 2;
    while (nc < this.len + k) nc *= 2;
    const b = new Uint16Array(nc);
    b.set(this.buf.subarray(0, this.len));
    this.buf = b;
  }
  c(code) {
    if (this.len >= this.buf.length) this.grow(1);
    this.buf[this.len++] = code;
  }
  s(str) {
    if (this.len + str.length > this.buf.length) this.grow(str.length);
    for (let k = 0; k < str.length; k++) this.buf[this.len++] = str.charCodeAt(k);
  }
  /** At a word start: nothing written yet, or after a space / opening punctuation. */
  wordStart() {
    if (this.len === 0) return true;
    const c = this.buf[this.len - 1];
    return isSpaceCode(c) || c === 40 || c === 91 || c === 123 || c === 34 || c === 39 || c === 210 || c === 212 || c === 45 || c === 47;
  }
  toString() {
    const parts = [];
    for (let k = 0; k < this.len; k += 8192) {
      parts.push(String.fromCharCode.apply(null, this.buf.subarray(k, Math.min(this.len, k + 8192))));
    }
    return parts.join("");
  }
};
var U2B_CONS_CODE = new Int32Array(2560).fill(-1);
for (const k of Object.keys(U2B_CONSONANTS)) U2B_CONS_CODE[k.charCodeAt(0)] = U2B_CONSONANTS[k].charCodeAt(0);
var WIDE_CODE = new Uint8Array(2560);
for (const ch of U2B_WIDE_KAR_CONSONANTS) WIDE_CODE[ch.charCodeAt(0)] = 1;
var U2B_SIGN_CODE = new Array(8448);
for (const k of Object.keys(U2B_SIGNS)) U2B_SIGN_CODE[k.charCodeAt(0)] = U2B_SIGNS[k];
function karAlone(c, wordStart) {
  switch (c) {
    case "\u09BE":
      return "v";
    case "\u09BF":
      return "w";
    case "\u09C0":
      return "x";
    case "\u09C1":
      return "y";
    case "\u09C2":
      return "~";
    case "\u09C3":
      return "\u2026";
    case "\u09C7":
      return wordStart ? "\u2020" : "\u2021";
    case "\u09C8":
      return wordStart ? "\u02C6" : "\u2030";
    case "\u09CB":
      return "\u2021v";
    case "\u09CC":
      return "\u2021\u0160";
    case "\u09D7":
      return "\u0160";
    default:
      return c;
  }
}
function syllableString(cons, hasRef, kar, mods, finalHas, classic, wordStart) {
  const g = clusterGlyphs(cons, classic);
  const last = g[g.length - 1];
  const endsYa = g.length > 1 && last.code === "\xA8";
  const karGlyph = endsYa ? g[g.length - 2] : last;
  const karCons = endsYa ? cons[cons.length - 2] : cons[cons.length - 1];
  let pre = "";
  let post = "";
  if (kar !== null) {
    switch (kar) {
      case "\u09BF":
        pre = "w";
        break;
      case "\u09C7":
      case "\u09CB":
      case "\u09CC":
        pre = wordStart ? "\u2020" : "\u2021";
        post = kar === "\u09CB" ? "v" : kar === "\u09CC" ? "\u0160" : "";
        break;
      case "\u09C8":
        pre = wordStart ? "\u02C6" : "\u2030";
        break;
      case "\u09BE":
        post = "v";
        break;
      case "\u09C0":
        post = "x";
        break;
      case "\u09D7":
        post = "\u0160";
        break;
      case "\u09C1": {
        if (karGlyph.kind === "full" && karGlyph.code === "M") {
          karGlyph.code = "\xB8";
          break;
        }
        if (karGlyph.kind === "full" && karGlyph.code === "k") {
          karGlyph.code = "\xEF";
          break;
        }
        if (karGlyph.kind === "full" && karGlyph.code === "n") {
          karGlyph.code = "\xFB";
          break;
        }
        if (!endsYa && karCons === "\u09A4" && karGlyph.kind !== "full" && (karGlyph.code.endsWith("\xCD") || karGlyph.code.endsWith("\u2014")) && karGlyph.code.length <= 2) {
          karGlyph.code = karGlyph.code.slice(0, -1) + "\u2018";
          break;
        }
        if (karCons === RA && RA_GLYPHS.has(karGlyph.code[karGlyph.code.length - 1])) {
          post = classic ? "\u201C" : "\xE6";
          break;
        }
        if (karCons === "\u09DC" || karCons === "\u09DD") {
          post = "z";
          break;
        }
        if (!endsYa && cons.length >= 2 && cons[cons.length - 2] === "\u09B7" && karCons === "\u09A3") {
          post = "z";
          break;
        }
        post = WIDE.has(karCons) ? "y" : "z";
        break;
      }
      case "\u09C2":
        if (karCons === RA && RA_GLYPHS.has(karGlyph.code[karGlyph.code.length - 1])) post = "\u0192";
        else post = classic && !WIDE.has(karCons) ? "\u201A" : "~";
        break;
      case "\u09C3":
        if (karGlyph.kind === "full" && karGlyph.code === "n") {
          karGlyph.code = "\xFC";
          break;
        }
        post = WIDE.has(karCons) ? "\u201E" : "\u2026";
        break;
      default:
        post = kar;
        break;
    }
  }
  let body = "";
  const belowKar = kar === "\u09C1" || kar === "\u09C2" || kar === "\u09C3";
  for (let k = 0; k < g.length; k++) {
    if (endsYa && k === g.length - 1) {
      if (belowKar) {
        body += post;
        post = "";
      }
      if (hasRef) body += "\xA9";
    }
    body += g[k].code;
  }
  return pre + body + post + (hasRef && !endsYa ? "\xA9" : "") + mods + (finalHas ? "&" : "");
}
var C_II = 2496;
var C_I_KAR = 2495;
var C_AI = 2504;
var C_O_KAR = 2507;
var C_AU_KAR = 2508;
var C_KHANDA = 2510;
var B_W = 119;
var B_E_START = 8224;
var B_E_MID = 8225;
var B_AI_START = 710;
var B_AI_MID = 8240;
var SYLLABLE_CACHE = /* @__PURE__ */ new Map();
function karCode(c) {
  return preKarCode(c) || postKarCode(c);
}
function modCode(c) {
  return c === 2434 ? 115 : c === 2435 ? 116 : 117;
}
function encodeUnicode(src, ctx) {
  var _a;
  if (!src) return "";
  const classic = ctx.classic;
  const unknown = ctx.unknown;
  const m0 = src.length;
  const u = new Uint16Array(m0 + 4);
  let m = 0;
  for (let i2 = 0; i2 < m0; i2++) {
    const c = src.charCodeAt(i2);
    if (c < 2432 || c > 2559) {
      u[m++] = c;
      continue;
    }
    const nx = i2 + 1 < m0 ? src.charCodeAt(i2 + 1) : -1;
    if (nx === C_NUKTA && (c === 2465 || c === 2466 || c === CU_YA)) {
      u[m++] = c === 2465 ? 2524 : c === 2466 ? 2525 : 2527;
      i2++;
    } else if (c === C_E && nx === C_AA) {
      u[m++] = C_O_KAR;
      i2++;
    } else if (c === C_E && nx === C_AU) {
      u[m++] = C_AU_KAR;
      i2++;
    } else if (c === CU_TA && nx === C_HAS && i2 + 2 < m0 && src.charCodeAt(i2 + 2) === C_ZWJ) {
      u[m++] = C_KHANDA;
      i2 += 2;
    } else u[m++] = c;
  }
  const at = (k) => u[k];
  const out = new CodeWriter(m0 + (m0 >> 2));
  const cons = [];
  let i = 0;
  while (i < m) {
    const c = u[i];
    if (consCode(c)) {
      let hasRef = false;
      if (c === C_RA && at(i + 1) === C_HAS) {
        if (consCode(at(i + 2))) {
          hasRef = true;
          i += 2;
        } else if (at(i + 2) === C_ZWJ && consCode(at(i + 3))) {
          hasRef = true;
          i += 3;
        }
      }
      cons.length = 0;
      cons.push(u[i]);
      i++;
      let finalHas = false;
      for (; ; ) {
        const a = at(i);
        if (a === C_HAS) {
          const b = at(i + 1);
          if (consCode(b)) {
            cons.push(b);
            i += 2;
            continue;
          }
          finalHas = true;
          i += b === C_ZWNJ || b === C_ZWJ ? 2 : 1;
          break;
        }
        if (a === C_ZWJ && at(i + 1) === C_HAS && consCode(at(i + 2))) {
          cons.push(at(i + 2));
          i += 3;
          continue;
        }
        break;
      }
      let kar = -1;
      let chandraFirst = false;
      if (!finalHas) {
        if (at(i) === C_CHANDRA && karCode(at(i + 1))) {
          kar = at(i + 1);
          chandraFirst = true;
          i += 2;
        } else if (karCode(at(i))) {
          kar = at(i);
          i++;
        }
      }
      let mods = chandraFirst ? "u" : "";
      while (at(i) === 2434 || at(i) === 2435 || at(i) === C_CHANDRA) {
        mods += String.fromCharCode(modCode(at(i)));
        i++;
      }
      if (cons.length === 1) {
        const c0 = cons[0];
        let g = U2B_CONS_CODE[c0];
        let pre = -1;
        let post = -1;
        let post2 = "";
        switch (kar) {
          case -1:
            break;
          case C_I_KAR:
            pre = B_W;
            break;
          case C_E:
          case C_O_KAR:
          case C_AU_KAR:
            pre = out.wordStart() ? B_E_START : B_E_MID;
            if (kar === C_O_KAR) post = 118;
            else if (kar === C_AU_KAR) post = 352;
            break;
          case C_AI:
            pre = out.wordStart() ? B_AI_START : B_AI_MID;
            break;
          case C_AA:
            post = 118;
            break;
          case C_II:
            post = 120;
            break;
          case C_AU:
            post = 352;
            break;
          case C_U:
            if (c0 === 2455) g = 184;
            else if (c0 === 2486) g = 239;
            else if (c0 === 2489) g = 251;
            else if (c0 === C_RA) post = classic ? 8220 : 230;
            else if (c0 === 2524 || c0 === 2525) post = 122;
            else post = WIDE_CODE[c0] ? 121 : 122;
            break;
          case C_UU:
            if (c0 === C_RA) post = 402;
            else post = classic && !WIDE_CODE[c0] ? 8218 : 126;
            break;
          case C_RI:
            if (c0 === 2489) g = 252;
            else post = WIDE_CODE[c0] ? 8222 : 8230;
            break;
          default:
            post2 = String.fromCharCode(kar);
            if (unknown) unknown.add(post2);
            break;
        }
        if (pre >= 0) out.c(pre);
        out.c(g);
        if (post >= 0) out.c(post);
        if (post2) out.s(post2);
        if (hasRef) out.c(169);
        if (mods) out.s(mods);
        if (finalHas) out.c(38);
      } else {
        const ws = out.wordStart();
        let key = String.fromCharCode.apply(null, cons) + String.fromCharCode(kar >= 0 ? kar : 48, hasRef ? 49 : 48, finalHas ? 49 : 48, ws ? 49 : 48, classic ? 49 : 48) + mods;
        let hit = SYLLABLE_CACHE.get(key);
        if (hit === void 0) {
          const consStr = cons.map((x) => String.fromCharCode(x));
          hit = syllableString(consStr, hasRef, kar >= 0 ? String.fromCharCode(kar) : null, mods, finalHas, classic, ws);
          if (SYLLABLE_CACHE.size > 2e4) SYLLABLE_CACHE.clear();
          SYLLABLE_CACHE.set(key, hit);
        }
        key = "";
        if (kar === 2500 && unknown) unknown.add("\u09C4");
        out.s(hit);
      }
      continue;
    }
    if (vowelLetterCode(c)) {
      out.s((_a = U2B_VOWELS[String.fromCharCode(c)]) != null ? _a : String.fromCharCode(c));
      i++;
      if (at(i) === C_HAS && consCode(at(i + 1))) {
        const v = secondHalf(String.fromCharCode(at(i + 1)), void 0, classic);
        if (v !== void 0) {
          out.s(v);
          i += 2;
          if (at(i) === C_AA) {
            out.c(118);
            i++;
          }
        }
      }
      continue;
    }
    const sign = c < 8448 ? U2B_SIGN_CODE[c] : void 0;
    if (sign !== void 0) {
      if (sign.length === 1) out.c(sign.charCodeAt(0));
      else out.s(sign);
      i++;
      continue;
    }
    if (karCode(c)) {
      out.s(karAlone(String.fromCharCode(c), out.wordStart()));
      i++;
      continue;
    }
    if (c === C_HAS) {
      out.c(38);
      i++;
      if (at(i) === C_ZWNJ || at(i) === C_ZWJ) i++;
      continue;
    }
    if (c === C_ZWJ || c === C_ZWNJ) {
      const p = i > 0 ? u[i - 1] : -1;
      const q = at(i + 1);
      if (!isBanglaChar(p) && !isBanglaChar(q)) out.c(c);
      i++;
      continue;
    }
    if (c === C_NUKTA) {
      if (unknown) unknown.add("\u09BC");
      i++;
      continue;
    }
    if (c >= 55296 && c <= 56319 && i + 1 < m) {
      out.c(c);
      out.c(u[i + 1]);
      if (unknown) unknown.add(String.fromCharCode(c, u[i + 1]));
      i += 2;
      continue;
    }
    out.c(c);
    if (unknown && c > 126 && !isSpaceCode(c)) unknown.add(String.fromCharCode(c));
    i++;
  }
  return out.toString();
}
function bijoyToUnicode(text, opts) {
  if (!text) return "";
  const o = opts != null ? opts : {};
  const keep = o.keepEnglish ? findEnglish(foldInput(text), []) : null;
  return decodeBijoy(text, keep, null, o);
}
function unicodeToBijoy(text, opts) {
  if (!text) return "";
  return encodeUnicode(text, { classic: (opts == null ? void 0 : opts.flavour) === "classic", unknown: null });
}
function countCodePoints(s) {
  let n = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    if (c < 56320 || c > 57343) n++;
  }
  return n;
}
function countBangla(s) {
  let n = 0;
  for (let i = 0; i < s.length; i++) if (isBanglaChar(s.charCodeAt(i))) n++;
  return n;
}
function latinWords(s) {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  const n = s.length;
  let i = 0;
  while (i < n) {
    while (i < n && isSpaceCode(s.charCodeAt(i))) i++;
    let j = i;
    while (j < n && !isSpaceCode(s.charCodeAt(j))) j++;
    let a = i;
    let b = j;
    while (a < b && !/[A-Za-z0-9]/.test(s[a])) a++;
    while (b > a && !/[A-Za-z0-9]/.test(s[b - 1])) b--;
    if (b > a) {
      const w = s.slice(a, b);
      if (/[A-Za-z]/.test(w) && !seen.has(w)) {
        seen.add(w);
        if (out.length < 1e3) out.push(w);
      }
    }
    i = j;
  }
  return out;
}
function convertWithReport(text, direction, opts) {
  const o = opts != null ? opts : {};
  const src = text != null ? text : "";
  const unknown = /* @__PURE__ */ new Set();
  const keptEnglish = [];
  let out;
  if (direction === "bijoy-to-unicode") {
    const folded = foldInput(src);
    const keep = o.keepEnglish ? findEnglish(folded, keptEnglish) : null;
    out = decodeBijoy(src, keep, unknown, o);
  } else {
    out = encodeUnicode(src, { classic: o.flavour === "classic", unknown });
    for (const w of latinWords(src)) keptEnglish.push(w);
    for (let i = 0; i < src.length; i++) {
      const c = src[i];
      if ("$\\^~`&".indexOf(c) >= 0) {
        const p = src[i - 1];
        const q = src[i + 1];
        const inWord = p !== void 0 && /[A-Za-z0-9]/.test(p) || q !== void 0 && /[A-Za-z0-9]/.test(q);
        if (!inWord) unknown.add(c);
      }
    }
  }
  return {
    text: out,
    keptEnglish,
    unknown: Array.from(unknown).slice(0, 500),
    stats: {
      chars: countCodePoints(src),
      bangla: countBangla(direction === "bijoy-to-unicode" ? out : src)
    }
  };
}
var BIJOY_MARKERS = new Set(Array.from("\u2020\u2021\u02C6\u2030\xAA\xA8\xAF\xA4\xD6\xFF\xB6\xCD\xD2\xD3\xD4\xD5\xB8\xEF\xA1\xA6\xA7\xA5\u0153\xFA\xB3\xB5\xC1\xBD\xF7\xF3\xF4\xCE\xD7"));
function detectEncoding(text) {
  const s0 = text != null ? text : "";
  const s = s0.length > 2e5 ? s0.slice(0, 2e5) : s0;
  let uni = 0;
  let bij = 0;
  let eng = 0;
  let other = 0;
  const n = s.length;
  let i = 0;
  while (i < n) {
    while (i < n && isSpaceCode(s.charCodeAt(i))) i++;
    if (i >= n) break;
    let j = i;
    while (j < n && !isSpaceCode(s.charCodeAt(j))) j++;
    const tok = foldInput(s.slice(i, j));
    i = j;
    let bn = 0;
    let marker = 0;
    let letters = 0;
    for (let k = 0; k < tok.length; k++) {
      const c = tok.charCodeAt(k);
      if (isBanglaChar(c)) bn++;
      else if (BIJOY_MARKERS.has(tok[k])) marker++;
      if (c >= 65 && c <= 90 || c >= 97 && c <= 122) letters++;
    }
    if (bn > 0) {
      uni++;
      continue;
    }
    let a = 0;
    let b = tok.length;
    while (a < b && LEAD_PUNCT.indexOf(tok[a]) >= 0) a++;
    while (b > a && TRAIL_PUNCT.indexOf(tok[b - 1]) >= 0) b--;
    const core = tok.slice(a, b);
    if (letters > 0 && (marker > 0 || /[`|]/.test(tok) || /[A-Za-z]\|$/.test(tok))) {
      bij++;
      continue;
    }
    if (letters === 0) {
      other++;
      continue;
    }
    const cls = classifyToken(core, core);
    if (cls === "E") eng++;
    else if (cls === "e" || cls === "a" || cls === "I") eng += 0.6, bij += 0.4;
    else if ((cls === "B" || cls === "U") && bijoyTokenPlausible(core)) bij++;
    else if (cls === "U") eng++;
    else eng += 0.5;
  }
  const total = uni + bij + eng;
  if (total === 0) {
    if (other === 0) return { kind: "empty", confidence: 1, detail: { unicodeWords: 0, bijoyWords: 0, englishWords: 0 } };
    return { kind: "english", confidence: 0.3, detail: { unicodeWords: 0, bijoyWords: 0, englishWords: 0 } };
  }
  const detail = { unicodeWords: uni, bijoyWords: Math.round(bij), englishWords: Math.round(eng) };
  const size = Math.min(1, 0.5 + total / 20);
  const pu = uni / total;
  const pb = bij / total;
  const pe = eng / total;
  const round = (x) => Math.round(x * 100) / 100;
  if (pu >= 0.8) return { kind: "unicode", confidence: round(pu * size), detail };
  if (pb >= 0.7) return { kind: "bijoy", confidence: round(pb * size), detail };
  if (pe >= 0.8) return { kind: "english", confidence: round(pe * size), detail };
  if (uni === 0 && pb >= 0.5) return { kind: "bijoy", confidence: round(pb * size * 0.8), detail };
  return { kind: "mixed", confidence: round(Math.max(pu, pb, pe) * size), detail };
}
function isBijoyFont(name) {
  if (!name) return false;
  let n = name.trim().replace(/^[A-Z]{6}\+/, "");
  n = n.split(/[,]/)[0];
  n = n.replace(/-\d{3,}$/, "");
  n = n.replace(/[-_\s]+(bold|italic|oblique|regular|normal|light|medium|semibold|black|condensed|narrow|bolditalic|boldoblique)+$/i, "");
  n = n.replace(/(bold|italic|oblique|regular)+$/i, "");
  n = n.replace(/[-_\s]+/g, "").toLowerCase();
  if (!n) return false;
  for (const f of BIJOY_FONT_NAMES) if (f.toLowerCase() === n) return true;
  return /[a-z]{2,}o?mj$/.test(n);
}

// src/index.ts
var toUnicode = bijoyToUnicode;
var toBijoy = unicodeToBijoy;
var VERSION = "1.0.1";
var ATTRIBUTION = "Done with KovaPDF (kovapdf.com).";
export {
  ATTRIBUTION,
  BIJOY_FONT_NAMES,
  VERSION,
  bijoyToUnicode,
  convertWithReport,
  detectEncoding,
  isBijoyFont,
  toBijoy,
  toUnicode,
  unicodeToBijoy
};
