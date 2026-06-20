import { kanjiData } from "./kanjiData";
import { getCustomKanjiQuestions } from "../utils/kanjiCustomQuestionStorage";

export const KANJI_QUESTION_MODES = {
  read: "read",
  write: "write"
};

export const KANJI_QUESTION_TYPES = {
  single: "single",
  okurigana: "okurigana",
  word: "word",
  readingDiff: "readingDiff",
  sentence: "sentence"
};

export const kanjiQuestions = [
  {
    id: "g1_yama_read_001",
    grade: 1,
    mode: "read",
    type: "single",
    prompt: "山",
    answer: "やま",
    reading: "やま",
    targetKanji: ["山"],
    choices: ["やま", "かわ", "もり", "た"],
    sentence: ""
  },
  {
    id: "g1_kawa_read_001",
    grade: 1,
    mode: "read",
    type: "single",
    prompt: "川",
    answer: "かわ",
    reading: "かわ",
    targetKanji: ["川"],
    choices: ["かわ", "やま", "みず", "あめ"],
    sentence: ""
  },
  {
    id: "g1_ookii_read_001",
    grade: 1,
    mode: "read",
    type: "okurigana",
    prompt: "大きい",
    answer: "おおきい",
    reading: "おおきい",
    targetKanji: ["大"],
    choices: ["おおきい", "ちいさい", "あたらしい", "ただしい"],
    sentence: ""
  },
  {
    id: "g1_chiisai_read_001",
    grade: 1,
    mode: "read",
    type: "okurigana",
    prompt: "小さい",
    answer: "ちいさい",
    reading: "ちいさい",
    targetKanji: ["小"],
    choices: ["ちいさい", "おおきい", "はやい", "しろい"],
    sentence: ""
  },
  {
    id: "g1_gakkou_read_001",
    grade: 1,
    mode: "read",
    type: "word",
    prompt: "学校",
    answer: "がっこう",
    reading: "がっこう",
    targetKanji: ["学", "校"],
    choices: ["がっこう", "せんせい", "こくご", "ともだち"],
    sentence: ""
  },
  {
    id: "g1_sensei_read_001",
    grade: 1,
    mode: "read",
    type: "word",
    prompt: "先生",
    answer: "せんせい",
    reading: "せんせい",
    targetKanji: ["先", "生"],
    choices: ["せんせい", "がっこう", "じどう", "ともだち"],
    sentence: ""
  },
  {
    id: "g1_agaru_read_001",
    grade: 1,
    mode: "read",
    type: "readingDiff",
    prompt: "上る",
    answer: "のぼる",
    reading: "のぼる",
    targetKanji: ["上"],
    choices: ["のぼる", "うえ", "あがる", "じょうず"],
    sentence: ""
  },
  {
    id: "g1_jouzu_read_001",
    grade: 1,
    mode: "read",
    type: "readingDiff",
    prompt: "上手",
    answer: "じょうず",
    reading: "じょうず",
    targetKanji: ["上", "手"],
    choices: ["じょうず", "うえ", "てがみ", "のぼる"],
    sentence: ""
  },
  {
    id: "g1_yama_sentence_read_001",
    grade: 1,
    mode: "read",
    type: "sentence",
    prompt: "山に のぼる",
    answer: "やま",
    reading: "やま",
    targetKanji: ["山"],
    choices: ["やま", "かわ", "もり", "たけ"],
    sentence: "山に のぼる"
  },
  {
    id: "g1_mizu_sentence_read_001",
    grade: 1,
    mode: "read",
    type: "sentence",
    prompt: "水を のむ",
    answer: "みず",
    reading: "みず",
    targetKanji: ["水"],
    choices: ["みず", "ひ", "つち", "あめ"],
    sentence: "水を のむ"
  },
  {
    id: "g1_yama_write_001",
    grade: 1,
    mode: "write",
    type: "single",
    prompt: "やま",
    answer: "山",
    reading: "やま",
    targetKanji: ["山"],
    sentence: ""
  },
  {
    id: "g1_kawa_write_001",
    grade: 1,
    mode: "write",
    type: "single",
    prompt: "かわ",
    answer: "川",
    reading: "かわ",
    targetKanji: ["川"],
    sentence: ""
  },
  {
    id: "g1_ookii_write_001",
    grade: 1,
    mode: "write",
    type: "okurigana",
    prompt: "おおきい",
    answer: "大きい",
    reading: "おおきい",
    targetKanji: ["大"],
    sentence: ""
  },
  {
    id: "g1_chiisai_write_001",
    grade: 1,
    mode: "write",
    type: "okurigana",
    prompt: "ちいさい",
    answer: "小さい",
    reading: "ちいさい",
    targetKanji: ["小"],
    sentence: ""
  },
  {
    id: "g1_gakkou_write_001",
    grade: 1,
    mode: "write",
    type: "word",
    prompt: "がっこう",
    answer: "学校",
    reading: "がっこう",
    targetKanji: ["学", "校"],
    sentence: ""
  },
  {
    id: "g1_sensei_write_001",
    grade: 1,
    mode: "write",
    type: "word",
    prompt: "せんせい",
    answer: "先生",
    reading: "せんせい",
    targetKanji: ["先", "生"],
    sentence: ""
  },
  {
    id: "g1_noboru_write_001",
    grade: 1,
    mode: "write",
    type: "readingDiff",
    prompt: "のぼる",
    answer: "上る",
    reading: "のぼる",
    targetKanji: ["上"],
    sentence: ""
  },
  {
    id: "g1_jouzu_write_001",
    grade: 1,
    mode: "write",
    type: "readingDiff",
    prompt: "じょうず",
    answer: "上手",
    reading: "じょうず",
    targetKanji: ["上", "手"],
    sentence: ""
  },
  {
    id: "g1_yama_sentence_write_001",
    grade: 1,
    mode: "write",
    type: "sentence",
    prompt: "やまに のぼる",
    answer: "山",
    reading: "やま",
    targetKanji: ["山"],
    sentence: "やまに のぼる"
  },
  {
    id: "g1_mizu_sentence_write_001",
    grade: 1,
    mode: "write",
    type: "sentence",
    prompt: "みずを のむ",
    answer: "水",
    reading: "みず",
    targetKanji: ["水"],
    sentence: "みずを のむ"
  },
  {
    id: "g2_yomu_read_001",
    grade: 2,
    mode: "read",
    type: "okurigana",
    prompt: "読む",
    answer: "よむ",
    reading: "よむ",
    targetKanji: ["読"],
    choices: ["よむ", "かく", "きく", "はなす"],
    sentence: ""
  },
  {
    id: "g2_kaku_read_001",
    grade: 2,
    mode: "read",
    type: "okurigana",
    prompt: "書く",
    answer: "かく",
    reading: "かく",
    targetKanji: ["書"],
    choices: ["かく", "よむ", "きる", "つくる"],
    sentence: ""
  },
  {
    id: "g2_kokugo_read_001",
    grade: 2,
    mode: "read",
    type: "word",
    prompt: "国語",
    answer: "こくご",
    reading: "こくご",
    targetKanji: ["国", "語"],
    choices: ["こくご", "さんすう", "せいかつ", "どうとく"],
    sentence: ""
  },
  {
    id: "g2_toshokan_read_001",
    grade: 2,
    mode: "read",
    type: "word",
    prompt: "図書",
    answer: "としょ",
    reading: "としょ",
    targetKanji: ["図", "書"],
    choices: ["としょ", "こくご", "にっき", "えほん"],
    sentence: ""
  },
  {
    id: "g2_iku_read_001",
    grade: 2,
    mode: "read",
    type: "readingDiff",
    prompt: "行く",
    answer: "いく",
    reading: "いく",
    targetKanji: ["行"],
    choices: ["いく", "ぎょう", "こう", "あるく"],
    sentence: ""
  },
  {
    id: "g2_gyouji_read_001",
    grade: 2,
    mode: "read",
    type: "readingDiff",
    prompt: "行事",
    answer: "ぎょうじ",
    reading: "ぎょうじ",
    targetKanji: ["行"],
    choices: ["ぎょうじ", "いく", "こうえん", "あるく"],
    sentence: ""
  },
  {
    id: "g2_hanashi_read_001",
    grade: 2,
    mode: "read",
    type: "single",
    prompt: "話",
    answer: "はなし",
    reading: "はなし",
    targetKanji: ["話"],
    choices: ["はなし", "ことば", "こえ", "うた"],
    sentence: ""
  },
  {
    id: "g2_asa_read_001",
    grade: 2,
    mode: "read",
    type: "single",
    prompt: "朝",
    answer: "あさ",
    reading: "あさ",
    targetKanji: ["朝"],
    choices: ["あさ", "ひる", "よる", "ゆう"],
    sentence: ""
  },
  {
    id: "g2_yomu_sentence_read_001",
    grade: 2,
    mode: "read",
    type: "sentence",
    prompt: "本を 読む",
    answer: "よむ",
    reading: "よむ",
    targetKanji: ["読"],
    choices: ["よむ", "かく", "きく", "はなす"],
    sentence: "本を 読む"
  },
  {
    id: "g2_kaku_sentence_read_001",
    grade: 2,
    mode: "read",
    type: "sentence",
    prompt: "字を 書く",
    answer: "かく",
    reading: "かく",
    targetKanji: ["書"],
    choices: ["かく", "よむ", "きる", "つくる"],
    sentence: "字を 書く"
  },
  {
    id: "g2_yomu_write_001",
    grade: 2,
    mode: "write",
    type: "okurigana",
    prompt: "よむ",
    answer: "読む",
    reading: "よむ",
    targetKanji: ["読"],
    sentence: ""
  },
  {
    id: "g2_kaku_write_001",
    grade: 2,
    mode: "write",
    type: "okurigana",
    prompt: "かく",
    answer: "書く",
    reading: "かく",
    targetKanji: ["書"],
    sentence: ""
  },
  {
    id: "g2_kokugo_write_001",
    grade: 2,
    mode: "write",
    type: "word",
    prompt: "こくご",
    answer: "国語",
    reading: "こくご",
    targetKanji: ["国", "語"],
    sentence: ""
  },
  {
    id: "g2_tosho_write_001",
    grade: 2,
    mode: "write",
    type: "word",
    prompt: "としょ",
    answer: "図書",
    reading: "としょ",
    targetKanji: ["図", "書"],
    sentence: ""
  },
  {
    id: "g2_iku_write_001",
    grade: 2,
    mode: "write",
    type: "readingDiff",
    prompt: "いく",
    answer: "行く",
    reading: "いく",
    targetKanji: ["行"],
    sentence: ""
  },
  {
    id: "g2_gyouji_write_001",
    grade: 2,
    mode: "write",
    type: "readingDiff",
    prompt: "ぎょうじ",
    answer: "行事",
    reading: "ぎょうじ",
    targetKanji: ["行"],
    sentence: ""
  },
  {
    id: "g2_hanashi_write_001",
    grade: 2,
    mode: "write",
    type: "single",
    prompt: "はなし",
    answer: "話",
    reading: "はなし",
    targetKanji: ["話"],
    sentence: ""
  },
  {
    id: "g2_asa_write_001",
    grade: 2,
    mode: "write",
    type: "single",
    prompt: "あさ",
    answer: "朝",
    reading: "あさ",
    targetKanji: ["朝"],
    sentence: ""
  },
  {
    id: "g2_yomu_sentence_write_001",
    grade: 2,
    mode: "write",
    type: "sentence",
    prompt: "本を よむ",
    answer: "読む",
    reading: "よむ",
    targetKanji: ["読"],
    sentence: "本を よむ"
  },
  {
    id: "g2_kaku_sentence_write_001",
    grade: 2,
    mode: "write",
    type: "sentence",
    prompt: "字を かく",
    answer: "書く",
    reading: "かく",
    targetKanji: ["書"],
    sentence: "字を かく"
  },
  {
    id: "g3_oyogu_read_001",
    grade: 3,
    mode: "read",
    type: "okurigana",
    prompt: "泳ぐ",
    answer: "およぐ",
    reading: "およぐ",
    targetKanji: ["泳"],
    choices: ["およぐ", "はしる", "あるく", "とぶ"],
    sentence: ""
  },
  {
    id: "g3_hiraku_read_001",
    grade: 3,
    mode: "read",
    type: "okurigana",
    prompt: "開く",
    answer: "ひらく",
    reading: "ひらく",
    targetKanji: ["開"],
    choices: ["ひらく", "しめる", "あける", "しまう"],
    sentence: ""
  },
  {
    id: "g3_byouin_read_001",
    grade: 3,
    mode: "read",
    type: "word",
    prompt: "病院",
    answer: "びょういん",
    reading: "びょういん",
    targetKanji: ["病", "院"],
    choices: ["びょういん", "がっこう", "としょかん", "えき"],
    sentence: ""
  },
  {
    id: "g3_kanji_read_001",
    grade: 3,
    mode: "read",
    type: "word",
    prompt: "漢字",
    answer: "かんじ",
    reading: "かんじ",
    targetKanji: ["漢", "字"],
    choices: ["かんじ", "こくご", "ぶんしょう", "よみかた"],
    sentence: ""
  },
  {
    id: "g3_omoi_read_001",
    grade: 3,
    mode: "read",
    type: "readingDiff",
    prompt: "重い",
    answer: "おもい",
    reading: "おもい",
    targetKanji: ["重"],
    choices: ["おもい", "かるい", "じゅう", "たいせつ"],
    sentence: ""
  },
  {
    id: "g3_juubun_read_001",
    grade: 3,
    mode: "read",
    type: "readingDiff",
    prompt: "十分",
    answer: "じゅうぶん",
    reading: "じゅうぶん",
    targetKanji: ["十", "分"],
    choices: ["じゅうぶん", "とおぶん", "じっぷん", "おもい"],
    sentence: ""
  },
  {
    id: "g3_hashi_read_001",
    grade: 3,
    mode: "read",
    type: "single",
    prompt: "橋",
    answer: "はし",
    reading: "はし",
    targetKanji: ["橋"],
    choices: ["はし", "みち", "かわ", "さか"],
    sentence: ""
  },
  {
    id: "g3_minato_read_001",
    grade: 3,
    mode: "read",
    type: "single",
    prompt: "港",
    answer: "みなと",
    reading: "みなと",
    targetKanji: ["港"],
    choices: ["みなと", "うみ", "ふね", "しま"],
    sentence: ""
  },
  {
    id: "g3_oyogu_sentence_read_001",
    grade: 3,
    mode: "read",
    type: "sentence",
    prompt: "プールで 泳ぐ",
    answer: "およぐ",
    reading: "およぐ",
    targetKanji: ["泳"],
    choices: ["およぐ", "はしる", "あるく", "とぶ"],
    sentence: "プールで 泳ぐ"
  },
  {
    id: "g3_hiraku_sentence_read_001",
    grade: 3,
    mode: "read",
    type: "sentence",
    prompt: "店を 開く",
    answer: "ひらく",
    reading: "ひらく",
    targetKanji: ["開"],
    choices: ["ひらく", "しめる", "あける", "しまう"],
    sentence: "店を 開く"
  },
  {
    id: "g3_oyogu_write_001",
    grade: 3,
    mode: "write",
    type: "okurigana",
    prompt: "およぐ",
    answer: "泳ぐ",
    reading: "およぐ",
    targetKanji: ["泳"],
    sentence: ""
  },
  {
    id: "g3_hiraku_write_001",
    grade: 3,
    mode: "write",
    type: "okurigana",
    prompt: "ひらく",
    answer: "開く",
    reading: "ひらく",
    targetKanji: ["開"],
    sentence: ""
  },
  {
    id: "g3_byouin_write_001",
    grade: 3,
    mode: "write",
    type: "word",
    prompt: "びょういん",
    answer: "病院",
    reading: "びょういん",
    targetKanji: ["病", "院"],
    sentence: ""
  },
  {
    id: "g3_kanji_write_001",
    grade: 3,
    mode: "write",
    type: "word",
    prompt: "かんじ",
    answer: "漢字",
    reading: "かんじ",
    targetKanji: ["漢", "字"],
    sentence: ""
  },
  {
    id: "g3_omoi_write_001",
    grade: 3,
    mode: "write",
    type: "readingDiff",
    prompt: "おもい",
    answer: "重い",
    reading: "おもい",
    targetKanji: ["重"],
    sentence: ""
  },
  {
    id: "g3_juubun_write_001",
    grade: 3,
    mode: "write",
    type: "readingDiff",
    prompt: "じゅうぶん",
    answer: "十分",
    reading: "じゅうぶん",
    targetKanji: ["十", "分"],
    sentence: ""
  },
  {
    id: "g3_hashi_write_001",
    grade: 3,
    mode: "write",
    type: "single",
    prompt: "はし",
    answer: "橋",
    reading: "はし",
    targetKanji: ["橋"],
    sentence: ""
  },
  {
    id: "g3_minato_write_001",
    grade: 3,
    mode: "write",
    type: "single",
    prompt: "みなと",
    answer: "港",
    reading: "みなと",
    targetKanji: ["港"],
    sentence: ""
  },
  {
    id: "g3_oyogu_sentence_write_001",
    grade: 3,
    mode: "write",
    type: "sentence",
    prompt: "プールで およぐ",
    answer: "泳ぐ",
    reading: "およぐ",
    targetKanji: ["泳"],
    sentence: "プールで およぐ"
  },
  {
    id: "g3_hiraku_sentence_write_001",
    grade: 3,
    mode: "write",
    type: "sentence",
    prompt: "店を ひらく",
    answer: "開く",
    reading: "ひらく",
    targetKanji: ["開"],
    sentence: "店を ひらく"
  },
  {
    id: "g1_hana_read_001",
    grade: 1,
    mode: "read",
    type: "single",
    prompt: "花",
    answer: "はな",
    reading: "はな",
    targetKanji: ["花"],
    choices: ["はな", "くさ", "き", "そら"],
    sentence: ""
  },
  {
    id: "g1_mori_read_001",
    grade: 1,
    mode: "read",
    type: "single",
    prompt: "森",
    answer: "もり",
    reading: "もり",
    targetKanji: ["森"],
    choices: ["もり", "やま", "かわ", "まち"],
    sentence: ""
  },
  {
    id: "g1_hayai_read_001",
    grade: 1,
    mode: "read",
    type: "okurigana",
    prompt: "早い",
    answer: "はやい",
    reading: "はやい",
    targetKanji: ["早"],
    choices: ["はやい", "おそい", "あかい", "たかい"],
    sentence: ""
  },
  {
    id: "g1_shiroi_read_001",
    grade: 1,
    mode: "read",
    type: "okurigana",
    prompt: "白い",
    answer: "しろい",
    reading: "しろい",
    targetKanji: ["白"],
    choices: ["しろい", "あかい", "くろい", "あおい"],
    sentence: ""
  },
  {
    id: "g1_nanahon_read_001",
    grade: 1,
    mode: "read",
    type: "word",
    prompt: "七本",
    answer: "ななほん",
    reading: "ななほん",
    targetKanji: ["七", "本"],
    choices: ["ななほん", "ろっぽん", "はっぽん", "いっぽん"],
    sentence: ""
  },
  {
    id: "g1_hana_write_001",
    grade: 1,
    mode: "write",
    type: "single",
    prompt: "はな",
    answer: "花",
    reading: "はな",
    targetKanji: ["花"],
    sentence: ""
  },
  {
    id: "g1_mori_write_001",
    grade: 1,
    mode: "write",
    type: "single",
    prompt: "もり",
    answer: "森",
    reading: "もり",
    targetKanji: ["森"],
    sentence: ""
  },
  {
    id: "g1_hayai_write_001",
    grade: 1,
    mode: "write",
    type: "okurigana",
    prompt: "はやい",
    answer: "早い",
    reading: "はやい",
    targetKanji: ["早"],
    sentence: ""
  },
  {
    id: "g1_shiroi_write_001",
    grade: 1,
    mode: "write",
    type: "okurigana",
    prompt: "しろい",
    answer: "白い",
    reading: "しろい",
    targetKanji: ["白"],
    sentence: ""
  },
  {
    id: "g1_nanahon_write_001",
    grade: 1,
    mode: "write",
    type: "word",
    prompt: "ななほん",
    answer: "七本",
    reading: "ななほん",
    targetKanji: ["七", "本"],
    sentence: ""
  },
  {
    id: "g2_atarashii_read_001",
    grade: 2,
    mode: "read",
    type: "okurigana",
    prompt: "新しい",
    answer: "あたらしい",
    reading: "あたらしい",
    targetKanji: ["新"],
    choices: ["あたらしい", "ふるい", "ただしい", "ちかい"],
    sentence: ""
  },
  {
    id: "g2_tooi_read_001",
    grade: 2,
    mode: "read",
    type: "okurigana",
    prompt: "遠い",
    answer: "とおい",
    reading: "とおい",
    targetKanji: ["遠"],
    choices: ["とおい", "ちかい", "ひろい", "ながい"],
    sentence: ""
  },
  {
    id: "g2_denki_read_001",
    grade: 2,
    mode: "read",
    type: "word",
    prompt: "電気",
    answer: "でんき",
    reading: "でんき",
    targetKanji: ["電", "気"],
    choices: ["でんき", "てんき", "げんき", "くうき"],
    sentence: ""
  },
  {
    id: "g2_tomodachi_read_001",
    grade: 2,
    mode: "read",
    type: "word",
    prompt: "友だち",
    answer: "ともだち",
    reading: "ともだち",
    targetKanji: ["友"],
    choices: ["ともだち", "せんせい", "かぞく", "きょうだい"],
    sentence: ""
  },
  {
    id: "g2_mae_read_001",
    grade: 2,
    mode: "read",
    type: "single",
    prompt: "前",
    answer: "まえ",
    reading: "まえ",
    targetKanji: ["前"],
    choices: ["まえ", "うしろ", "よこ", "なか"],
    sentence: ""
  },
  {
    id: "g2_atarashii_write_001",
    grade: 2,
    mode: "write",
    type: "okurigana",
    prompt: "あたらしい",
    answer: "新しい",
    reading: "あたらしい",
    targetKanji: ["新"],
    sentence: ""
  },
  {
    id: "g2_tooi_write_001",
    grade: 2,
    mode: "write",
    type: "okurigana",
    prompt: "とおい",
    answer: "遠い",
    reading: "とおい",
    targetKanji: ["遠"],
    sentence: ""
  },
  {
    id: "g2_denki_write_001",
    grade: 2,
    mode: "write",
    type: "word",
    prompt: "でんき",
    answer: "電気",
    reading: "でんき",
    targetKanji: ["電", "気"],
    sentence: ""
  },
  {
    id: "g2_tomodachi_write_001",
    grade: 2,
    mode: "write",
    type: "word",
    prompt: "ともだち",
    answer: "友だち",
    reading: "ともだち",
    targetKanji: ["友"],
    sentence: ""
  },
  {
    id: "g2_mae_write_001",
    grade: 2,
    mode: "write",
    type: "single",
    prompt: "まえ",
    answer: "前",
    reading: "まえ",
    targetKanji: ["前"],
    sentence: ""
  },
  {
    id: "g3_tabi_read_001",
    grade: 3,
    mode: "read",
    type: "single",
    prompt: "旅",
    answer: "たび",
    reading: "たび",
    targetKanji: ["旅"],
    choices: ["たび", "みち", "まち", "えき"],
    sentence: ""
  },
  {
    id: "g3_matsuri_read_001",
    grade: 3,
    mode: "read",
    type: "single",
    prompt: "祭",
    answer: "まつり",
    reading: "まつり",
    targetKanji: ["祭"],
    choices: ["まつり", "おどり", "うた", "あそび"],
    sentence: ""
  },
  {
    id: "g3_mijikai_read_001",
    grade: 3,
    mode: "read",
    type: "okurigana",
    prompt: "短い",
    answer: "みじかい",
    reading: "みじかい",
    targetKanji: ["短"],
    choices: ["みじかい", "ながい", "ひくい", "ほそい"],
    sentence: ""
  },
  {
    id: "g3_shiraberu_read_001",
    grade: 3,
    mode: "read",
    type: "okurigana",
    prompt: "調べる",
    answer: "しらべる",
    reading: "しらべる",
    targetKanji: ["調"],
    choices: ["しらべる", "ならべる", "くらべる", "まとめる"],
    sentence: ""
  },
  {
    id: "g3_undou_read_001",
    grade: 3,
    mode: "read",
    type: "word",
    prompt: "運動",
    answer: "うんどう",
    reading: "うんどう",
    targetKanji: ["運", "動"],
    choices: ["うんどう", "べんきょう", "しょくじ", "そうじ"],
    sentence: ""
  },
  {
    id: "g3_tabi_write_001",
    grade: 3,
    mode: "write",
    type: "single",
    prompt: "たび",
    answer: "旅",
    reading: "たび",
    targetKanji: ["旅"],
    sentence: ""
  },
  {
    id: "g3_matsuri_write_001",
    grade: 3,
    mode: "write",
    type: "single",
    prompt: "まつり",
    answer: "祭",
    reading: "まつり",
    targetKanji: ["祭"],
    sentence: ""
  },
  {
    id: "g3_mijikai_write_001",
    grade: 3,
    mode: "write",
    type: "okurigana",
    prompt: "みじかい",
    answer: "短い",
    reading: "みじかい",
    targetKanji: ["短"],
    sentence: ""
  },
  {
    id: "g3_shiraberu_write_001",
    grade: 3,
    mode: "write",
    type: "okurigana",
    prompt: "しらべる",
    answer: "調べる",
    reading: "しらべる",
    targetKanji: ["調"],
    sentence: ""
  },
  {
    id: "g3_undou_write_001",
    grade: 3,
    mode: "write",
    type: "word",
    prompt: "うんどう",
    answer: "運動",
    reading: "うんどう",
    targetKanji: ["運", "動"],
    sentence: ""
  }
];

export function getKanjiQuestions({ grades, mode, type, targetKanji } = {}) {
  const gradeSet = Array.isArray(grades) && grades.length > 0 ? new Set(grades.map(Number)) : null;
  const targetSet = Array.isArray(targetKanji) && targetKanji.length > 0 ? new Set(targetKanji) : null;

  return getAllKanjiQuestions().filter((question) => {
    if (gradeSet && !gradeSet.has(Number(question.grade))) return false;
    if (mode && question.mode !== mode) return false;
    if (type && question.type !== type) return false;
    if (targetSet && !question.targetKanji.some((kanji) => targetSet.has(kanji))) return false;
    return true;
  });
}

export function getAllKanjiQuestions() {
  return [...kanjiQuestions, ...generatedKanjiQuestions, ...getCustomKanjiQuestions()];
}

export function getKanjiQuestionCounts() {
  return getAllKanjiQuestions().reduce((counts, question) => {
    const gradeKey = `grade${question.grade}`;
    counts.total += 1;
    counts.byGrade[gradeKey] = (counts.byGrade[gradeKey] || 0) + 1;
    counts.byMode[question.mode] = (counts.byMode[question.mode] || 0) + 1;
    counts.byType[question.type] = (counts.byType[question.type] || 0) + 1;
    counts.byGradeAndMode[gradeKey] ||= {};
    counts.byGradeAndMode[gradeKey][question.mode] = (counts.byGradeAndMode[gradeKey][question.mode] || 0) + 1;
    return counts;
  }, {
    total: 0,
    byGrade: {},
    byMode: {},
    byType: {},
    byGradeAndMode: {}
  });
}

export function validateKanjiQuestions(questions = getAllKanjiQuestions()) {
  const ids = new Set();
  const errors = [];

  questions.forEach((question, index) => {
    if (!question.id) errors.push(`index ${index}: id is required`);
    if (ids.has(question.id)) errors.push(`${question.id}: duplicate id`);
    ids.add(question.id);

    if (![1, 2, 3].includes(Number(question.grade))) errors.push(`${question.id}: grade must be 1, 2, or 3`);
    if (!Object.values(KANJI_QUESTION_MODES).includes(question.mode)) errors.push(`${question.id}: invalid mode`);
    if (!Object.values(KANJI_QUESTION_TYPES).includes(question.type)) errors.push(`${question.id}: invalid type`);
    if (!question.prompt) errors.push(`${question.id}: prompt is required`);
    if (!question.answer) errors.push(`${question.id}: answer is required`);
    if (!question.reading) errors.push(`${question.id}: reading is required`);
    if (!Array.isArray(question.targetKanji) || question.targetKanji.length === 0) errors.push(`${question.id}: targetKanji is required`);
    if (question.mode === KANJI_QUESTION_MODES.read) {
      if (!Array.isArray(question.choices) || question.choices.length !== 4) errors.push(`${question.id}: read question choices must have 4 items`);
      if (Array.isArray(question.choices) && new Set(question.choices).size !== question.choices.length) errors.push(`${question.id}: read question choices must be unique`);
      if (Array.isArray(question.choices) && !question.choices.includes(question.answer)) errors.push(`${question.id}: choices must include answer`);
    }
  });

  return {
    ok: errors.length === 0,
    errors
  };
}

const fallbackGeneratedReadings = [
  "やま",
  "かわ",
  "そら",
  "あめ",
  "ひ",
  "つき",
  "みず",
  "き",
  "はな",
  "まち",
  "ひと",
  "くに"
];

const supplementalQuestionSpecs = [
  { id: "g1_akai_okurigana", grade: 1, type: KANJI_QUESTION_TYPES.okurigana, prompt: "赤い", reading: "あかい", targetKanji: ["赤"] },
  { id: "g1_aoi_okurigana", grade: 1, type: KANJI_QUESTION_TYPES.okurigana, prompt: "青い", reading: "あおい", targetKanji: ["青"] },
  { id: "g1_shiroi_okurigana", grade: 1, type: KANJI_QUESTION_TYPES.okurigana, prompt: "白い", reading: "しろい", targetKanji: ["白"] },
  { id: "g1_chiisai_okurigana", grade: 1, type: KANJI_QUESTION_TYPES.okurigana, prompt: "小さい", reading: "ちいさい", targetKanji: ["小"] },
  { id: "g1_hayai_okurigana", grade: 1, type: KANJI_QUESTION_TYPES.okurigana, prompt: "早い", reading: "はやい", targetKanji: ["早"] },
  { id: "g1_deru_okurigana", grade: 1, type: KANJI_QUESTION_TYPES.okurigana, prompt: "出る", reading: "でる", targetKanji: ["出"] },
  { id: "g1_hairu_okurigana", grade: 1, type: KANJI_QUESTION_TYPES.okurigana, prompt: "入る", reading: "はいる", targetKanji: ["入"] },
  { id: "g1_tatsu_okurigana", grade: 1, type: KANJI_QUESTION_TYPES.okurigana, prompt: "立つ", reading: "たつ", targetKanji: ["立"] },
  { id: "g1_yasumu_okurigana", grade: 1, type: KANJI_QUESTION_TYPES.okurigana, prompt: "休む", reading: "やすむ", targetKanji: ["休"] },
  { id: "g1_miru_okurigana", grade: 1, type: KANJI_QUESTION_TYPES.okurigana, prompt: "見る", reading: "みる", targetKanji: ["見"] },
  { id: "g1_ikiru_okurigana", grade: 1, type: KANJI_QUESTION_TYPES.okurigana, prompt: "生きる", reading: "いきる", targetKanji: ["生"] },
  { id: "g1_noboru_okurigana", grade: 1, type: KANJI_QUESTION_TYPES.okurigana, prompt: "上る", reading: "のぼる", targetKanji: ["上"] },
  { id: "g1_oriru_okurigana", grade: 1, type: KANJI_QUESTION_TYPES.okurigana, prompt: "下りる", reading: "おりる", targetKanji: ["下"] },
  { id: "g1_umaru_okurigana", grade: 1, type: KANJI_QUESTION_TYPES.okurigana, prompt: "生まれる", reading: "うまれる", targetKanji: ["生"] },
  { id: "g1_tadashii_okurigana", grade: 1, type: KANJI_QUESTION_TYPES.okurigana, prompt: "正しい", reading: "ただしい", targetKanji: ["正"] },
  { id: "g1_gakkou_word", grade: 1, type: KANJI_QUESTION_TYPES.word, prompt: "学校", reading: "がっこう", targetKanji: ["学", "校"] },
  { id: "g1_sensei_word", grade: 1, type: KANJI_QUESTION_TYPES.word, prompt: "先生", reading: "せんせい", targetKanji: ["先", "生"] },
  { id: "g1_kazan_word", grade: 1, type: KANJI_QUESTION_TYPES.word, prompt: "火山", reading: "かざん", targetKanji: ["火", "山"] },
  { id: "g1_aozora_word", grade: 1, type: KANJI_QUESTION_TYPES.word, prompt: "青空", reading: "あおぞら", targetKanji: ["青", "空"] },
  { id: "g1_shiratama_word", grade: 1, type: KANJI_QUESTION_TYPES.word, prompt: "白玉", reading: "しらたま", targetKanji: ["白", "玉"] },
  { id: "g1_chikurin_word", grade: 1, type: KANJI_QUESTION_TYPES.word, prompt: "竹林", reading: "ちくりん", targetKanji: ["竹", "林"] },
  { id: "g1_machinaka_word", grade: 1, type: KANJI_QUESTION_TYPES.word, prompt: "町中", reading: "まちなか", targetKanji: ["町", "中"] },
  { id: "g1_suiden_word", grade: 1, type: KANJI_QUESTION_TYPES.word, prompt: "水田", reading: "すいでん", targetKanji: ["水", "田"] },
  { id: "g1_otona_word", grade: 1, type: KANJI_QUESTION_TYPES.word, prompt: "大人", reading: "おとな", targetKanji: ["大", "人"] },
  { id: "g1_danshi_word", grade: 1, type: KANJI_QUESTION_TYPES.word, prompt: "男子", reading: "だんし", targetKanji: ["男", "子"] },
  { id: "g1_joshi_word", grade: 1, type: KANJI_QUESTION_TYPES.word, prompt: "女子", reading: "じょし", targetKanji: ["女", "子"] },
  { id: "g1_tenki_word", grade: 1, type: KANJI_QUESTION_TYPES.word, prompt: "天気", reading: "てんき", targetKanji: ["天", "気"] },
  { id: "g1_ue_reading_diff", grade: 1, type: KANJI_QUESTION_TYPES.readingDiff, prompt: "上", reading: "うえ", targetKanji: ["上"] },
  { id: "g1_noboru_reading_diff", grade: 1, type: KANJI_QUESTION_TYPES.readingDiff, prompt: "上る", reading: "のぼる", targetKanji: ["上"] },
  { id: "g1_jouzu_reading_diff", grade: 1, type: KANJI_QUESTION_TYPES.readingDiff, prompt: "上手", reading: "じょうず", targetKanji: ["上", "手"] },
  { id: "g1_shita_reading_diff", grade: 1, type: KANJI_QUESTION_TYPES.readingDiff, prompt: "下", reading: "した", targetKanji: ["下"] },
  { id: "g1_oriru_reading_diff", grade: 1, type: KANJI_QUESTION_TYPES.readingDiff, prompt: "下りる", reading: "おりる", targetKanji: ["下"] },
  { id: "g1_heta_reading_diff", grade: 1, type: KANJI_QUESTION_TYPES.readingDiff, prompt: "下手", reading: "へた", targetKanji: ["下", "手"] },
  { id: "g1_ikiru_reading_diff", grade: 1, type: KANJI_QUESTION_TYPES.readingDiff, prompt: "生きる", reading: "いきる", targetKanji: ["生"] },
  { id: "g1_sensei_reading_diff", grade: 1, type: KANJI_QUESTION_TYPES.readingDiff, prompt: "先生", reading: "せんせい", targetKanji: ["生"] },
  { id: "g1_umaru_reading_diff", grade: 1, type: KANJI_QUESTION_TYPES.readingDiff, prompt: "生まれる", reading: "うまれる", targetKanji: ["生"] },
  { id: "g1_ookii_reading_diff", grade: 1, type: KANJI_QUESTION_TYPES.readingDiff, prompt: "大きい", reading: "おおきい", targetKanji: ["大"] },
  { id: "g1_otona_reading_diff", grade: 1, type: KANJI_QUESTION_TYPES.readingDiff, prompt: "大人", reading: "おとな", targetKanji: ["大"] },
  { id: "g1_yama_sentence", grade: 1, type: KANJI_QUESTION_TYPES.sentence, prompt: "山", reading: "やま", targetKanji: ["山"], sentence: "山に のぼる", writeSentence: "やまに のぼる" },
  { id: "g1_kawa_sentence", grade: 1, type: KANJI_QUESTION_TYPES.sentence, prompt: "川", reading: "かわ", targetKanji: ["川"], sentence: "川で あそぶ", writeSentence: "かわで あそぶ" },
  { id: "g1_akai_sentence", grade: 1, type: KANJI_QUESTION_TYPES.sentence, prompt: "赤い", reading: "あかい", targetKanji: ["赤"], sentence: "赤い 花が さいた", writeSentence: "あかい 花が さいた" },
  { id: "g1_aoi_sentence", grade: 1, type: KANJI_QUESTION_TYPES.sentence, prompt: "青い", reading: "あおい", targetKanji: ["青"], sentence: "青い 空を 見る", writeSentence: "あおい 空を 見る" },
  { id: "g1_gakkou_sentence", grade: 1, type: KANJI_QUESTION_TYPES.sentence, prompt: "学校", reading: "がっこう", targetKanji: ["学", "校"], sentence: "学校へ 行く", writeSentence: "がっこうへ 行く" },
  { id: "g1_sensei_sentence", grade: 1, type: KANJI_QUESTION_TYPES.sentence, prompt: "先生", reading: "せんせい", targetKanji: ["先", "生"], sentence: "先生の 話を 聞く", writeSentence: "せんせいの 話を 聞く" },
  { id: "g1_hon_sentence", grade: 1, type: KANJI_QUESTION_TYPES.sentence, prompt: "本", reading: "ほん", targetKanji: ["本"], sentence: "本を 読む", writeSentence: "ほんを 読む" },
  { id: "g1_mizu_sentence", grade: 1, type: KANJI_QUESTION_TYPES.sentence, prompt: "水", reading: "みず", targetKanji: ["水"], sentence: "水を のむ", writeSentence: "みずを のむ" },
  { id: "g1_mori_sentence", grade: 1, type: KANJI_QUESTION_TYPES.sentence, prompt: "森", reading: "もり", targetKanji: ["森"], sentence: "森の 中を 歩く", writeSentence: "もりの 中を 歩く" },
  { id: "g1_tsuki_sentence", grade: 1, type: KANJI_QUESTION_TYPES.sentence, prompt: "月", reading: "つき", targetKanji: ["月"], sentence: "月が 出る", writeSentence: "つきが 出る" },
  { id: "g2_yomu_okurigana", grade: 2, type: KANJI_QUESTION_TYPES.okurigana, prompt: "読む", reading: "よむ", targetKanji: ["読"] },
  { id: "g2_kaku_okurigana", grade: 2, type: KANJI_QUESTION_TYPES.okurigana, prompt: "書く", reading: "かく", targetKanji: ["書"] },
  { id: "g2_hashiru_okurigana", grade: 2, type: KANJI_QUESTION_TYPES.okurigana, prompt: "走る", reading: "はしる", targetKanji: ["走"] },
  { id: "g2_kaeru_okurigana", grade: 2, type: KANJI_QUESTION_TYPES.okurigana, prompt: "帰る", reading: "かえる", targetKanji: ["帰"] },
  { id: "g2_akeru_okurigana", grade: 2, type: KANJI_QUESTION_TYPES.okurigana, prompt: "明ける", reading: "あける", targetKanji: ["明"] },
  { id: "g2_tooi_okurigana", grade: 2, type: KANJI_QUESTION_TYPES.okurigana, prompt: "遠い", reading: "とおい", targetKanji: ["遠"] },
  { id: "g2_chikai_okurigana", grade: 2, type: KANJI_QUESTION_TYPES.okurigana, prompt: "近い", reading: "ちかい", targetKanji: ["近"] },
  { id: "g2_tsuyoi_okurigana", grade: 2, type: KANJI_QUESTION_TYPES.okurigana, prompt: "強い", reading: "つよい", targetKanji: ["強"] },
  { id: "g2_yowai_okurigana", grade: 2, type: KANJI_QUESTION_TYPES.okurigana, prompt: "弱い", reading: "よわい", targetKanji: ["弱"] },
  { id: "g2_hiroi_okurigana", grade: 2, type: KANJI_QUESTION_TYPES.okurigana, prompt: "広い", reading: "ひろい", targetKanji: ["広"] },
  { id: "g2_gakkou_word", grade: 2, type: KANJI_QUESTION_TYPES.word, prompt: "国語", reading: "こくご", targetKanji: ["国", "語"] },
  { id: "g2_dokusho_word", grade: 2, type: KANJI_QUESTION_TYPES.word, prompt: "読書", reading: "どくしょ", targetKanji: ["読", "書"] },
  { id: "g2_sakubun_word", grade: 2, type: KANJI_QUESTION_TYPES.word, prompt: "作文", reading: "さくぶん", targetKanji: ["作", "文"] },
  { id: "g2_jikan_word", grade: 2, type: KANJI_QUESTION_TYPES.word, prompt: "時間", reading: "じかん", targetKanji: ["時", "間"] },
  { id: "g2_kyoushitsu_word", grade: 2, type: KANJI_QUESTION_TYPES.word, prompt: "教室", reading: "きょうしつ", targetKanji: ["教", "室"] },
  { id: "g2_tomodatshi_word", grade: 2, type: KANJI_QUESTION_TYPES.word, prompt: "友だち", reading: "ともだち", targetKanji: ["友"] },
  { id: "g2_boushi_word", grade: 2, type: KANJI_QUESTION_TYPES.word, prompt: "帽子", reading: "ぼうし", targetKanji: ["帽", "子"] },
  { id: "g2_kaigai_word", grade: 2, type: KANJI_QUESTION_TYPES.word, prompt: "海外", reading: "かいがい", targetKanji: ["海", "外"] },
  { id: "g2_kaisha_word", grade: 2, type: KANJI_QUESTION_TYPES.word, prompt: "会社", reading: "かいしゃ", targetKanji: ["会", "社"] },
  { id: "g2_denki_word", grade: 2, type: KANJI_QUESTION_TYPES.word, prompt: "電気", reading: "でんき", targetKanji: ["電", "気"] },
  { id: "g2_yomu_reading_diff", grade: 2, type: KANJI_QUESTION_TYPES.readingDiff, prompt: "読む", reading: "よむ", targetKanji: ["読"] },
  { id: "g2_dokusho_reading_diff", grade: 2, type: KANJI_QUESTION_TYPES.readingDiff, prompt: "読書", reading: "どくしょ", targetKanji: ["読"] },
  { id: "g2_akeru_reading_diff", grade: 2, type: KANJI_QUESTION_TYPES.readingDiff, prompt: "明ける", reading: "あける", targetKanji: ["明"] },
  { id: "g2_akarui_reading_diff", grade: 2, type: KANJI_QUESTION_TYPES.readingDiff, prompt: "明るい", reading: "あかるい", targetKanji: ["明"] },
  { id: "g2_meiji_reading_diff", grade: 2, type: KANJI_QUESTION_TYPES.readingDiff, prompt: "明治", reading: "めいじ", targetKanji: ["明"] },
  { id: "g2_tanoshii_reading_diff", grade: 2, type: KANJI_QUESTION_TYPES.readingDiff, prompt: "楽しい", reading: "たのしい", targetKanji: ["楽"] },
  { id: "g2_ongaku_reading_diff", grade: 2, type: KANJI_QUESTION_TYPES.readingDiff, prompt: "音楽", reading: "おんがく", targetKanji: ["楽"] },
  { id: "g2_kudari_reading_diff", grade: 2, type: KANJI_QUESTION_TYPES.readingDiff, prompt: "下校", reading: "げこう", targetKanji: ["下"] },
  { id: "g2_yomu_sentence", grade: 2, type: KANJI_QUESTION_TYPES.sentence, prompt: "読む", reading: "よむ", targetKanji: ["読"], sentence: "本を 読む", writeSentence: "本を よむ" },
  { id: "g2_kaku_sentence", grade: 2, type: KANJI_QUESTION_TYPES.sentence, prompt: "書く", reading: "かく", targetKanji: ["書"], sentence: "名前を 書く", writeSentence: "名前を かく" },
  { id: "g2_hashiru_sentence", grade: 2, type: KANJI_QUESTION_TYPES.sentence, prompt: "走る", reading: "はしる", targetKanji: ["走"], sentence: "校庭を 走る", writeSentence: "校庭を はしる" },
  { id: "g2_kaeru_sentence", grade: 2, type: KANJI_QUESTION_TYPES.sentence, prompt: "帰る", reading: "かえる", targetKanji: ["帰"], sentence: "家に 帰る", writeSentence: "家に かえる" },
  { id: "g2_hiroi_sentence", grade: 2, type: KANJI_QUESTION_TYPES.sentence, prompt: "広い", reading: "ひろい", targetKanji: ["広"], sentence: "広い 公園で 遊ぶ", writeSentence: "ひろい 公園で 遊ぶ" },
  { id: "g2_tsuyoi_sentence", grade: 2, type: KANJI_QUESTION_TYPES.sentence, prompt: "強い", reading: "つよい", targetKanji: ["強"], sentence: "強い 風が ふく", writeSentence: "つよい 風が ふく" },
  { id: "g2_kokugo_sentence", grade: 2, type: KANJI_QUESTION_TYPES.sentence, prompt: "国語", reading: "こくご", targetKanji: ["国", "語"], sentence: "国語の 本を 読む", writeSentence: "こくごの 本を 読む" },
  { id: "g2_jikan_sentence", grade: 2, type: KANJI_QUESTION_TYPES.sentence, prompt: "時間", reading: "じかん", targetKanji: ["時", "間"], sentence: "時間を まもる", writeSentence: "じかんを まもる" },
  { id: "g3_kangaeru_okurigana", grade: 3, type: KANJI_QUESTION_TYPES.okurigana, prompt: "考える", reading: "かんがえる", targetKanji: ["考"] },
  { id: "g3_hakobu_okurigana", grade: 3, type: KANJI_QUESTION_TYPES.okurigana, prompt: "運ぶ", reading: "はこぶ", targetKanji: ["運"] },
  { id: "g3_hiraku_okurigana", grade: 3, type: KANJI_QUESTION_TYPES.okurigana, prompt: "開く", reading: "ひらく", targetKanji: ["開"] },
  { id: "g3_ireru_okurigana", grade: 3, type: KANJI_QUESTION_TYPES.okurigana, prompt: "入れる", reading: "いれる", targetKanji: ["入"] },
  { id: "g3_sodateru_okurigana", grade: 3, type: KANJI_QUESTION_TYPES.okurigana, prompt: "育てる", reading: "そだてる", targetKanji: ["育"] },
  { id: "g3_shiraberu_okurigana", grade: 3, type: KANJI_QUESTION_TYPES.okurigana, prompt: "調べる", reading: "しらべる", targetKanji: ["調"] },
  { id: "g3_susumu_okurigana", grade: 3, type: KANJI_QUESTION_TYPES.okurigana, prompt: "進む", reading: "すすむ", targetKanji: ["進"] },
  { id: "g3_tasukeru_okurigana", grade: 3, type: KANJI_QUESTION_TYPES.okurigana, prompt: "助ける", reading: "たすける", targetKanji: ["助"] },
  { id: "g3_mijikai_okurigana", grade: 3, type: KANJI_QUESTION_TYPES.okurigana, prompt: "短い", reading: "みじかい", targetKanji: ["短"] },
  { id: "g3_atsumeru_okurigana", grade: 3, type: KANJI_QUESTION_TYPES.okurigana, prompt: "集める", reading: "あつめる", targetKanji: ["集"] },
  { id: "g3_undoukai_word", grade: 3, type: KANJI_QUESTION_TYPES.word, prompt: "運動会", reading: "うんどうかい", targetKanji: ["運", "動", "会"] },
  { id: "g3_toshokan_word", grade: 3, type: KANJI_QUESTION_TYPES.word, prompt: "図書館", reading: "としょかん", targetKanji: ["図", "書", "館"] },
  { id: "g3_byouin_word", grade: 3, type: KANJI_QUESTION_TYPES.word, prompt: "病院", reading: "びょういん", targetKanji: ["病", "院"] },
  { id: "g3_shukudai_word", grade: 3, type: KANJI_QUESTION_TYPES.word, prompt: "宿題", reading: "しゅくだい", targetKanji: ["宿", "題"] },
  { id: "g3_kenkyuu_word", grade: 3, type: KANJI_QUESTION_TYPES.word, prompt: "研究", reading: "けんきゅう", targetKanji: ["研", "究"] },
  { id: "g3_kanji_word", grade: 3, type: KANJI_QUESTION_TYPES.word, prompt: "漢字", reading: "かんじ", targetKanji: ["漢", "字"] },
  { id: "g3_shizen_word", grade: 3, type: KANJI_QUESTION_TYPES.word, prompt: "自然", reading: "しぜん", targetKanji: ["自", "然"] },
  { id: "g3_ryokou_word", grade: 3, type: KANJI_QUESTION_TYPES.word, prompt: "旅行", reading: "りょこう", targetKanji: ["旅", "行"] },
  { id: "g3_hakubutsukan_word", grade: 3, type: KANJI_QUESTION_TYPES.word, prompt: "博物館", reading: "はくぶつかん", targetKanji: ["博", "物", "館"] },
  { id: "g3_yakyuu_word", grade: 3, type: KANJI_QUESTION_TYPES.word, prompt: "野球", reading: "やきゅう", targetKanji: ["野", "球"] },
  { id: "g3_hiraku_reading_diff", grade: 3, type: KANJI_QUESTION_TYPES.readingDiff, prompt: "開く", reading: "ひらく", targetKanji: ["開"] },
  { id: "g3_kaikai_reading_diff", grade: 3, type: KANJI_QUESTION_TYPES.readingDiff, prompt: "開会", reading: "かいかい", targetKanji: ["開"] },
  { id: "g3_hashiru_reading_diff", grade: 3, type: KANJI_QUESTION_TYPES.readingDiff, prompt: "走る", reading: "はしる", targetKanji: ["走"] },
  { id: "g3_sousha_reading_diff", grade: 3, type: KANJI_QUESTION_TYPES.readingDiff, prompt: "走者", reading: "そうしゃ", targetKanji: ["走"] },
  { id: "g3_kimeru_reading_diff", grade: 3, type: KANJI_QUESTION_TYPES.readingDiff, prompt: "決める", reading: "きめる", targetKanji: ["決"] },
  { id: "g3_kesshou_reading_diff", grade: 3, type: KANJI_QUESTION_TYPES.readingDiff, prompt: "決勝", reading: "けっしょう", targetKanji: ["決"] },
  { id: "g3_omoi_reading_diff", grade: 3, type: KANJI_QUESTION_TYPES.readingDiff, prompt: "重い", reading: "おもい", targetKanji: ["重"] },
  { id: "g3_juuyou_reading_diff", grade: 3, type: KANJI_QUESTION_TYPES.readingDiff, prompt: "重要", reading: "じゅうよう", targetKanji: ["重"] },
  { id: "g3_kangaeru_sentence", grade: 3, type: KANJI_QUESTION_TYPES.sentence, prompt: "考える", reading: "かんがえる", targetKanji: ["考"], sentence: "答えを 考える", writeSentence: "答えを かんがえる" },
  { id: "g3_hakobu_sentence", grade: 3, type: KANJI_QUESTION_TYPES.sentence, prompt: "運ぶ", reading: "はこぶ", targetKanji: ["運"], sentence: "荷物を 運ぶ", writeSentence: "荷物を はこぶ" },
  { id: "g3_hiraku_sentence", grade: 3, type: KANJI_QUESTION_TYPES.sentence, prompt: "開く", reading: "ひらく", targetKanji: ["開"], sentence: "教科書を 開く", writeSentence: "教科書を ひらく" },
  { id: "g3_sodateru_sentence", grade: 3, type: KANJI_QUESTION_TYPES.sentence, prompt: "育てる", reading: "そだてる", targetKanji: ["育"], sentence: "花を 育てる", writeSentence: "花を そだてる" },
  { id: "g3_shiraberu_sentence", grade: 3, type: KANJI_QUESTION_TYPES.sentence, prompt: "調べる", reading: "しらべる", targetKanji: ["調"], sentence: "地図で 調べる", writeSentence: "地図で しらべる" },
  { id: "g3_susumu_sentence", grade: 3, type: KANJI_QUESTION_TYPES.sentence, prompt: "進む", reading: "すすむ", targetKanji: ["進"], sentence: "前へ 進む", writeSentence: "前へ すすむ" },
  { id: "g3_tasukeru_sentence", grade: 3, type: KANJI_QUESTION_TYPES.sentence, prompt: "助ける", reading: "たすける", targetKanji: ["助"], sentence: "友だちを 助ける", writeSentence: "友だちを たすける" },
  { id: "g3_undoukai_sentence", grade: 3, type: KANJI_QUESTION_TYPES.sentence, prompt: "運動会", reading: "うんどうかい", targetKanji: ["運", "動", "会"], sentence: "運動会で 走る", writeSentence: "うんどうかいで 走る" },
  ...createSupplementalSpecs(KANJI_QUESTION_TYPES.okurigana, [
    ["g1_ookina_more", 1, "大きな", "おおきな", ["大"]],
    ["g1_chiisana_more", 1, "小さな", "ちいさな", ["小"]],
    ["g1_akarui_more", 1, "明るい", "あかるい", ["明"]],
    ["g1_ureshii_more", 1, "楽しい", "たのしい", ["楽"]],
    ["g1_iku_more", 1, "行く", "いく", ["行"]],
    ["g2_utsusu_more", 2, "写す", "うつす", ["写"]],
    ["g2_kanjiru_more", 2, "感じる", "かんじる", ["感"]],
    ["g2_kimeru_more", 2, "決める", "きめる", ["決"]],
    ["g2_kotaeru_more", 2, "答える", "こたえる", ["答"]],
    ["g2_shiru_more", 2, "知る", "しる", ["知"]],
    ["g2_omou_more", 2, "思う", "おもう", ["思"]],
    ["g2_takai_more", 2, "高い", "たかい", ["高"]],
    ["g2_hikui_more", 2, "低い", "ひくい", ["低"]],
    ["g2_nagai_more", 2, "長い", "ながい", ["長"]],
    ["g2_ooi_more", 2, "多い", "おおい", ["多"]],
    ["g2_sukunai_more", 2, "少ない", "すくない", ["少"]],
    ["g2_futoi_more", 2, "太い", "ふとい", ["太"]],
    ["g2_hosoi_more", 2, "細い", "ほそい", ["細"]],
    ["g2_atarashii_more", 2, "新しい", "あたらしい", ["新"]],
    ["g2_furui_more", 2, "古い", "ふるい", ["古"]],
    ["g2_atarui_more", 2, "当たる", "あたる", ["当"]],
    ["g2_ataru_more", 2, "当てる", "あてる", ["当"]],
    ["g2_mitsukeru_more", 2, "見つける", "みつける", ["見"]],
    ["g2_kotaeawaseru_more", 2, "合わせる", "あわせる", ["合"]],
    ["g2_au_more", 2, "会う", "あう", ["会"]],
    ["g2_karau_more", 2, "買う", "かう", ["買"]],
    ["g2_uru_more", 2, "売る", "うる", ["売"]],
    ["g2_shiraberu_more", 2, "調べる", "しらべる", ["調"]],
    ["g2_hataraku_more", 2, "働く", "はたらく", ["働"]],
    ["g2_makeru_more", 2, "負ける", "まける", ["負"]],
    ["g3_aku_more", 3, "開ける", "あける", ["開"]],
    ["g3_tojiru_more", 3, "閉じる", "とじる", ["閉"]],
    ["g3_ugoku_more", 3, "動く", "うごく", ["動"]],
    ["g3_narau_more", 3, "習う", "ならう", ["習"]],
    ["g3_manabu_more", 3, "学ぶ", "まなぶ", ["学"]],
    ["g3_mamoru_more", 3, "守る", "まもる", ["守"]],
    ["g3_nageru_more", 3, "投げる", "なげる", ["投"]],
    ["g3_ukeru_more", 3, "受ける", "うける", ["受"]],
    ["g3_motsu_more", 3, "持つ", "もつ", ["持"]],
    ["g3_toru_more", 3, "取る", "とる", ["取"]],
    ["g3_todoku_more", 3, "届く", "とどく", ["届"]],
    ["g3_tomeru_more", 3, "止める", "とめる", ["止"]],
    ["g3_nobiru_more", 3, "伸びる", "のびる", ["伸"]],
    ["g3_sakeru_more", 3, "避ける", "さける", ["避"]],
    ["g3_susumeru_more", 3, "進める", "すすめる", ["進"]],
    ["g3_kimeru_more", 3, "決める", "きめる", ["決"]],
    ["g3_nokoru_more", 3, "残る", "のこる", ["残"]],
    ["g3_nokosu_more", 3, "残す", "のこす", ["残"]],
    ["g3_arawasu_more", 3, "表す", "あらわす", ["表"]],
    ["g3_mousu_more", 3, "申す", "もうす", ["申"]],
    ["g3_hirou_more", 3, "拾う", "ひろう", ["拾"]],
    ["g3_oyogu_more", 3, "泳ぐ", "およぐ", ["泳"]],
    ["g3_noru_more", 3, "乗る", "のる", ["乗"]],
    ["g3_shimesu_more", 3, "示す", "しめす", ["示"]],
    ["g3_yaku_more", 3, "役立つ", "やくだつ", ["役", "立"]],
    ["g3_sadameru_more", 3, "定める", "さだめる", ["定"]],
    ["g3_fukameru_more", 3, "深める", "ふかめる", ["深"]],
    ["g3_fukai_more", 3, "深い", "ふかい", ["深"]],
    ["g3_karui_more", 3, "軽い", "かるい", ["軽"]],
    ["g3_omoi_more", 3, "重い", "おもい", ["重"]]
  ]),
  ...createSupplementalSpecs(KANJI_QUESTION_TYPES.word, [
    ["g1_kodomo_more", 1, "子ども", "こども", ["子"]],
    ["g1_teashi_more", 1, "手足", "てあし", ["手", "足"]],
    ["g1_medama_more", 1, "目玉", "めだま", ["目", "玉"]],
    ["g1_nichiyou_more", 1, "日曜", "にちよう", ["日", "曜"]],
    ["g1_ichinichi_more", 1, "一日", "いちにち", ["一", "日"]],
    ["g1_ongaku_more", 1, "音楽", "おんがく", ["音", "楽"]],
    ["g1_kyuujitsu_more", 1, "休日", "きゅうじつ", ["休", "日"]],
    ["g1_kingyo_more", 1, "金魚", "きんぎょ", ["金", "魚"]],
    ["g2_sansuu_more", 2, "算数", "さんすう", ["算", "数"]],
    ["g2_kouen_more", 2, "公園", "こうえん", ["公", "園"]],
    ["g2_douro_more", 2, "道路", "どうろ", ["道", "路"]],
    ["g2_kaidan_more", 2, "階段", "かいだん", ["階", "段"]],
    ["g2_undou_more", 2, "運動", "うんどう", ["運", "動"]],
    ["g2_benkyou_more", 2, "勉強", "べんきょう", ["勉", "強"]],
    ["g2_shukudai_more", 2, "宿題", "しゅくだい", ["宿", "題"]],
    ["g2_kazoku_more", 2, "家族", "かぞく", ["家", "族"]],
    ["g2_gyuunyuu_more", 2, "牛乳", "ぎゅうにゅう", ["牛", "乳"]],
    ["g2_chizu_more", 2, "地図", "ちず", ["地", "図"]],
    ["g2_toshokan_more", 2, "図書館", "としょかん", ["図", "書", "館"]],
    ["g2_bunshou_more", 2, "文章", "ぶんしょう", ["文", "章"]],
    ["g2_mondai_more", 2, "問題", "もんだい", ["問", "題"]],
    ["g2_shitsumon_more", 2, "質問", "しつもん", ["質", "問"]],
    ["g2_shashin_more", 2, "写真", "しゃしん", ["写", "真"]],
    ["g2_yuubin_more", 2, "郵便", "ゆうびん", ["郵", "便"]],
    ["g2_kaimono_more", 2, "買物", "かいもの", ["買", "物"]],
    ["g2_asaichi_more", 2, "朝市", "あさいち", ["朝", "市"]],
    ["g2_yuuyake_more", 2, "夕焼け", "ゆうやけ", ["夕", "焼"]],
    ["g2_koutsuu_more", 2, "交通", "こうつう", ["交", "通"]],
    ["g2_kousaten_more", 2, "交差点", "こうさてん", ["交", "差", "点"]],
    ["g2_genki_more", 2, "元気", "げんき", ["元", "気"]],
    ["g3_shakai_more", 3, "社会", "しゃかい", ["社", "会"]],
    ["g3_sekai_more", 3, "世界", "せかい", ["世", "界"]],
    ["g3_seikatsu_more", 3, "生活", "せいかつ", ["生", "活"]],
    ["g3_kagaku_more", 3, "科学", "かがく", ["科", "学"]],
    ["g3_jikken_more", 3, "実験", "じっけん", ["実", "験"]],
    ["g3_kansatsu_more", 3, "観察", "かんさつ", ["観", "察"]],
    ["g3_yotei_more", 3, "予定", "よてい", ["予", "定"]],
    ["g3_keikaku_more", 3, "計画", "けいかく", ["計", "画"]],
    ["g3_kaigi_more", 3, "会議", "かいぎ", ["会", "議"]],
    ["g3_ginkou_more", 3, "銀行", "ぎんこう", ["銀", "行"]],
    ["g3_shouwa_more", 3, "昭和", "しょうわ", ["昭", "和"]],
    ["g3_heiwa_more", 3, "平和", "へいわ", ["平", "和"]],
    ["g3_koufuku_more", 3, "幸福", "こうふく", ["幸", "福"]],
    ["g3_anzen_more", 3, "安全", "あんぜん", ["安", "全"]],
    ["g3_kyuushoku_more", 3, "給食", "きゅうしょく", ["給", "食"]],
    ["g3_yasai_more", 3, "野菜", "やさい", ["野", "菜"]],
    ["g3_shoutai_more", 3, "招待", "しょうたい", ["招", "待"]],
    ["g3_joukyou_more", 3, "状況", "じょうきょう", ["状", "況"]],
    ["g3_hyougen_more", 3, "表現", "ひょうげん", ["表", "現"]],
    ["g3_kandou_more", 3, "感動", "かんどう", ["感", "動"]],
    ["g3_yuusou_more", 3, "郵送", "ゆうそう", ["郵", "送"]],
    ["g3_shousetsu_more", 3, "小説", "しょうせつ", ["小", "説"]],
    ["g3_kaigan_more", 3, "海岸", "かいがん", ["海", "岸"]],
    ["g3_minatomachi_more", 3, "港町", "みなとまち", ["港", "町"]],
    ["g3_honbako_more", 3, "本箱", "ほんばこ", ["本", "箱"]],
    ["g3_kyokumen_more", 3, "局面", "きょくめん", ["局", "面"]],
    ["g3_sakuhin_more", 3, "作品", "さくひん", ["作", "品"]],
    ["g3_meian_more", 3, "名案", "めいあん", ["名", "案"]],
    ["g3_yakuwari_more", 3, "役割", "やくわり", ["役", "割"]],
    ["g3_shuyaku_more", 3, "主役", "しゅやく", ["主", "役"]],
    ["g3_tanmatsu_more", 3, "短文", "たんぶん", ["短", "文"]],
    ["g3_chuushin_more", 3, "中心", "ちゅうしん", ["中", "心"]],
    ["g3_byoushitsu_more", 3, "病室", "びょうしつ", ["病", "室"]],
    ["g3_shoumei_more", 3, "照明", "しょうめい", ["照", "明"]],
    ["g3_kaiten_more", 3, "開店", "かいてん", ["開", "店"]],
    ["g3_mensetsu_more", 3, "面接", "めんせつ", ["面", "接"]],
    ["g3_seibutsu_more", 3, "生物", "せいぶつ", ["生", "物"]],
    ["g3_yuuki_more", 3, "勇気", "ゆうき", ["勇", "気"]],
    ["g3_doryoku_more", 3, "努力", "どりょく", ["努", "力"]],
    ["g3_hatsumei_more", 3, "発明", "はつめい", ["発", "明"]],
    ["g3_bunka_more", 3, "文化", "ぶんか", ["文", "化"]],
    ["g3_shouhin_more", 3, "商品", "しょうひん", ["商", "品"]]
  ]),
  ...createSupplementalSpecs(KANJI_QUESTION_TYPES.sentence, [
    ["g1_te_sentence_more", 1, "手", "て", ["手"], "手を あらう", "てを あらう"],
    ["g1_ashi_sentence_more", 1, "足", "あし", ["足"], "足で ける", "あしで ける"],
    ["g1_hana_sentence_more", 1, "花", "はな", ["花"], "花が さいた", "はなが さいた"],
    ["g1_sora_sentence_more", 1, "空", "そら", ["空"], "空を 見上げる", "そらを 見上げる"],
    ["g1_inu_sentence_more", 1, "犬", "いぬ", ["犬"], "犬と 走る", "いぬと 走る"],
    ["g1_kodomo_sentence_more", 1, "子ども", "こども", ["子"], "子どもが 遊ぶ", "こどもが 遊ぶ"],
    ["g1_ongaku_sentence_more", 1, "音楽", "おんがく", ["音", "楽"], "音楽を 聞く", "おんがくを 聞く"],
    ["g1_kyuujitsu_sentence_more", 1, "休日", "きゅうじつ", ["休", "日"], "休日に 出かける", "きゅうじつに 出かける"],
    ["g2_kouen_sentence_more", 2, "公園", "こうえん", ["公", "園"], "公園で 遊ぶ", "こうえんで 遊ぶ"],
    ["g2_douro_sentence_more", 2, "道路", "どうろ", ["道", "路"], "道路を 歩く", "どうろを 歩く"],
    ["g2_sansuu_sentence_more", 2, "算数", "さんすう", ["算", "数"], "算数の 問題を 解く", "さんすうの 問題を 解く"],
    ["g2_kyoushitsu_sentence_more", 2, "教室", "きょうしつ", ["教", "室"], "教室で 勉強する", "きょうしつで 勉強する"],
    ["g2_toshokan_sentence_more", 2, "図書館", "としょかん", ["図", "書", "館"], "図書館で 本を 借りる", "としょかんで 本を 借りる"],
    ["g2_kazoku_sentence_more", 2, "家族", "かぞく", ["家", "族"], "家族で 食事を する", "かぞくで 食事を する"],
    ["g2_benkyou_sentence_more", 2, "勉強", "べんきょう", ["勉", "強"], "明るい 部屋で 勉強する", "明るい 部屋で べんきょうする"],
    ["g2_chizu_sentence_more", 2, "地図", "ちず", ["地", "図"], "地図を 見る", "ちずを 見る"],
    ["g2_shashin_sentence_more", 2, "写真", "しゃしん", ["写", "真"], "写真を とる", "しゃしんを とる"],
    ["g2_kaimono_sentence_more", 2, "買物", "かいもの", ["買", "物"], "店で 買物を する", "店で かいものを する"],
    ["g2_kaisha_sentence_more", 2, "会社", "かいしゃ", ["会", "社"], "父が 会社へ 行く", "父が かいしゃへ 行く"],
    ["g2_denki_sentence_more", 2, "電気", "でんき", ["電", "気"], "電気を つける", "でんきを つける"],
    ["g2_undou_sentence_more", 2, "運動", "うんどう", ["運", "動"], "毎朝 運動する", "毎朝 うんどうする"],
    ["g2_yuuyake_sentence_more", 2, "夕焼け", "ゆうやけ", ["夕", "焼"], "夕焼けが きれいだ", "ゆうやけが きれいだ"],
    ["g2_koutsuu_sentence_more", 2, "交通", "こうつう", ["交", "通"], "交通ルールを 守る", "こうつうルールを 守る"],
    ["g2_mondai_sentence_more", 2, "問題", "もんだい", ["問", "題"], "問題を よく 読む", "もんだいを よく 読む"],
    ["g2_shitsumon_sentence_more", 2, "質問", "しつもん", ["質", "問"], "先生に 質問する", "先生に しつもんする"],
    ["g2_genki_sentence_more", 2, "元気", "げんき", ["元", "気"], "元気に あいさつする", "げんきに あいさつする"],
    ["g2_chikai_sentence_more", 2, "近い", "ちかい", ["近"], "学校が 近い", "学校が ちかい"],
    ["g2_tooi_sentence_more", 2, "遠い", "とおい", ["遠"], "駅まで 遠い", "駅まで とおい"],
    ["g2_takai_sentence_more", 2, "高い", "たかい", ["高"], "高い 山を 見る", "たかい 山を 見る"],
    ["g2_nagai_sentence_more", 2, "長い", "ながい", ["長"], "長い 道を 歩く", "ながい 道を 歩く"],
    ["g3_shakai_sentence_more", 3, "社会", "しゃかい", ["社", "会"], "社会の 勉強を する", "しゃかいの 勉強を する"],
    ["g3_sekai_sentence_more", 3, "世界", "せかい", ["世", "界"], "世界の 国を 調べる", "せかいの 国を 調べる"],
    ["g3_shizen_sentence_more", 3, "自然", "しぜん", ["自", "然"], "自然を 大切にする", "しぜんを 大切にする"],
    ["g3_seikatsu_sentence_more", 3, "生活", "せいかつ", ["生", "活"], "生活の リズムを 整える", "せいかつの リズムを 整える"],
    ["g3_kagaku_sentence_more", 3, "科学", "かがく", ["科", "学"], "科学の 本を 読む", "かがくの 本を 読む"],
    ["g3_jikken_sentence_more", 3, "実験", "じっけん", ["実", "験"], "理科で 実験する", "理科で じっけんする"],
    ["g3_kansatsu_sentence_more", 3, "観察", "かんさつ", ["観", "察"], "花を 観察する", "花を かんさつする"],
    ["g3_yotei_sentence_more", 3, "予定", "よてい", ["予", "定"], "明日の 予定を 書く", "明日の よていを 書く"],
    ["g3_keikaku_sentence_more", 3, "計画", "けいかく", ["計", "画"], "旅行の 計画を 立てる", "旅行の けいかくを 立てる"],
    ["g3_kaigi_sentence_more", 3, "会議", "かいぎ", ["会", "議"], "学級会で 会議を する", "学級会で かいぎを する"],
    ["g3_ginkou_sentence_more", 3, "銀行", "ぎんこう", ["銀", "行"], "銀行の 前を 通る", "ぎんこうの 前を 通る"],
    ["g3_heiwa_sentence_more", 3, "平和", "へいわ", ["平", "和"], "平和を 願う", "へいわを 願う"],
    ["g3_anzen_sentence_more", 3, "安全", "あんぜん", ["安", "全"], "安全に 気をつける", "あんぜんに 気をつける"],
    ["g3_kyuushoku_sentence_more", 3, "給食", "きゅうしょく", ["給", "食"], "給食を 食べる", "きゅうしょくを 食べる"],
    ["g3_yasai_sentence_more", 3, "野菜", "やさい", ["野", "菜"], "野菜を 育てる", "やさいを 育てる"],
    ["g3_shoutai_sentence_more", 3, "招待", "しょうたい", ["招", "待"], "友だちを 招待する", "友だちを しょうたいする"],
    ["g3_hyougen_sentence_more", 3, "表現", "ひょうげん", ["表", "現"], "気持ちを 表現する", "気持ちを ひょうげんする"],
    ["g3_kandou_sentence_more", 3, "感動", "かんどう", ["感", "動"], "物語に 感動する", "物語に かんどうする"],
    ["g3_ryokou_sentence_more", 3, "旅行", "りょこう", ["旅", "行"], "家族で 旅行する", "家族で りょこうする"],
    ["g3_hakubutsukan_sentence_more", 3, "博物館", "はくぶつかん", ["博", "物", "館"], "博物館へ 行く", "はくぶつかんへ 行く"],
    ["g3_yakyuu_sentence_more", 3, "野球", "やきゅう", ["野", "球"], "野球の 試合を見る", "やきゅうの 試合を見る"],
    ["g3_byouin_sentence_more", 3, "病院", "びょういん", ["病", "院"], "病院で 診てもらう", "びょういんで 診てもらう"],
    ["g3_shukudai_sentence_more", 3, "宿題", "しゅくだい", ["宿", "題"], "宿題を すませる", "しゅくだいを すませる"],
    ["g3_kenkyuu_sentence_more", 3, "研究", "けんきゅう", ["研", "究"], "テーマを 研究する", "テーマを けんきゅうする"],
    ["g3_kanji_sentence_more", 3, "漢字", "かんじ", ["漢", "字"], "漢字を ていねいに 書く", "かんじを ていねいに 書く"],
    ["g3_sakuhin_sentence_more", 3, "作品", "さくひん", ["作", "品"], "作品を 発表する", "さくひんを 発表する"],
    ["g3_yakuwari_sentence_more", 3, "役割", "やくわり", ["役", "割"], "自分の 役割を 果たす", "自分の やくわりを 果たす"],
    ["g3_shouhin_sentence_more", 3, "商品", "しょうひん", ["商", "品"], "店に 商品が 並ぶ", "店に しょうひんが 並ぶ"],
    ["g3_bunka_sentence_more", 3, "文化", "ぶんか", ["文", "化"], "地域の 文化を 学ぶ", "地域の ぶんかを 学ぶ"]
  ]),
  ...createSupplementalSpecs(KANJI_QUESTION_TYPES.okurigana, [
    ["g2_hareru_more2", 2, "晴れる", "はれる", ["晴"]],
    ["g2_kiru_more2", 2, "切る", "きる", ["切"]],
    ["g2_tomeru_more2", 2, "止める", "とめる", ["止"]],
    ["g3_narau_more2", 3, "習う", "ならう", ["習"]],
    ["g3_kaeru_more2", 3, "変える", "かえる", ["変"]],
    ["g3_kawaru_more2", 3, "変わる", "かわる", ["変"]],
    ["g3_tsutaeru_more2", 3, "伝える", "つたえる", ["伝"]],
    ["g3_tsutawaru_more2", 3, "伝わる", "つたわる", ["伝"]],
    ["g3_tasukaru_more2", 3, "助かる", "たすかる", ["助"]],
    ["g3_makeru_more2", 3, "負ける", "まける", ["負"]],
    ["g3_katsu_more2", 3, "勝つ", "かつ", ["勝"]],
    ["g3_hajimeru_more2", 3, "始める", "はじめる", ["始"]],
    ["g3_owaru_more2", 3, "終わる", "おわる", ["終"]],
    ["g3_yameru_more2", 3, "止める", "やめる", ["止"]],
    ["g3_oshieru_more2", 3, "教える", "おしえる", ["教"]],
    ["g3_sasou_more2", 3, "誘う", "さそう", ["誘"]],
    ["g3_tsukau_more2", 3, "使う", "つかう", ["使"]],
    ["g3_erabu_more2", 3, "選ぶ", "えらぶ", ["選"]],
    ["g3_kanashii_more2", 3, "悲しい", "かなしい", ["悲"]]
  ]),
  ...createSupplementalSpecs(KANJI_QUESTION_TYPES.word, [
    ["g2_shinbun_more2", 2, "新聞", "しんぶん", ["新", "聞"]],
    ["g2_shokuji_more2", 2, "食事", "しょくじ", ["食", "事"]],
    ["g2_mainichi_more2", 2, "毎日", "まいにち", ["毎", "日"]],
    ["g2_nanboku_more2", 2, "南北", "なんぼく", ["南", "北"]],
    ["g2_toukei_more2", 2, "時計", "とけい", ["時", "計"]],
    ["g3_chuumoku_more2", 3, "注目", "ちゅうもく", ["注", "目"]],
    ["g3_kakunin_more2", 3, "確認", "かくにん", ["確", "認"]],
    ["g3_hatsubai_more2", 3, "発売", "はつばい", ["発", "売"]],
    ["g3_kaishi_more2", 3, "開始", "かいし", ["開", "始"]],
    ["g3_shuuryou_more2", 3, "終了", "しゅうりょう", ["終", "了"]],
    ["g3_sentaku_more2", 3, "選択", "せんたく", ["選", "択"]]
  ]),
  ...createSupplementalSpecs(KANJI_QUESTION_TYPES.sentence, [
    ["g2_shinbun_sentence_more2", 2, "新聞", "しんぶん", ["新", "聞"], "朝に 新聞を 読む", "朝に しんぶんを 読む"],
    ["g2_shokuji_sentence_more2", 2, "食事", "しょくじ", ["食", "事"], "家族で 食事を する", "家族で しょくじを する"],
    ["g2_mainichi_sentence_more2", 2, "毎日", "まいにち", ["毎", "日"], "毎日 本を 読む", "まいにち 本を 読む"],
    ["g2_nanboku_sentence_more2", 2, "南北", "なんぼく", ["南", "北"], "地図で 南北を たしかめる", "地図で なんぼくを たしかめる"],
    ["g2_toukei_sentence_more2", 2, "時計", "とけい", ["時", "計"], "時計を 見る", "とけいを 見る"],
    ["g2_hareru_sentence_more2", 2, "晴れる", "はれる", ["晴"], "明日は 晴れる", "明日は はれる"],
    ["g2_kiru_sentence_more2", 2, "切る", "きる", ["切"], "紙を 切る", "紙を きる"],
    ["g2_tomeru_sentence_more2", 2, "止める", "とめる", ["止"], "車を 止める", "車を とめる"],
    ["g3_chuumoku_sentence_more2", 3, "注目", "ちゅうもく", ["注", "目"], "発表に 注目する", "発表に ちゅうもくする"],
    ["g3_kakunin_sentence_more2", 3, "確認", "かくにん", ["確", "認"], "答えを 確認する", "答えを かくにんする"],
    ["g3_hatsubai_sentence_more2", 3, "発売", "はつばい", ["発", "売"], "本が 発売される", "本が はつばいされる"],
    ["g3_kaishi_sentence_more2", 3, "開始", "かいし", ["開", "始"], "試合を 開始する", "試合を かいしする"],
    ["g3_shuuryou_sentence_more2", 3, "終了", "しゅうりょう", ["終", "了"], "授業が 終了する", "授業が しゅうりょうする"],
    ["g3_sentaku_sentence_more2", 3, "選択", "せんたく", ["選", "択"], "答えを 選択する", "答えを せんたくする"],
    ["g3_tsutaeru_sentence_more2", 3, "伝える", "つたえる", ["伝"], "気持ちを 伝える", "気持ちを つたえる"],
    ["g3_katsu_sentence_more2", 3, "勝つ", "かつ", ["勝"], "試合に 勝つ", "試合に かつ"],
    ["g3_makeru_sentence_more2", 3, "負ける", "まける", ["負"], "試合に 負ける", "試合に まける"],
    ["g3_hajimeru_sentence_more2", 3, "始める", "はじめる", ["始"], "練習を 始める", "練習を はじめる"],
    ["g3_owaru_sentence_more2", 3, "終わる", "おわる", ["終"], "授業が 終わる", "授業が おわる"],
    ["g3_oshieru_sentence_more2", 3, "教える", "おしえる", ["教"], "友だちに 教える", "友だちに おしえる"],
    ["g3_erabu_sentence_more2", 3, "選ぶ", "えらぶ", ["選"], "好きな 本を 選ぶ", "好きな 本を えらぶ"],
    ["g3_sasou_sentence_more2", 3, "誘う", "さそう", ["誘"], "友だちを 誘う", "友だちを さそう"],
    ["g3_kanashii_sentence_more2", 3, "悲しい", "かなしい", ["悲"], "悲しい 気持ちになる", "かなしい 気持ちになる"],
    ["g3_todokeru_sentence_more3", 3, "届ける", "とどける", ["届"], "手紙を 届ける", "手紙を とどける"],
    ["g3_mamoru_sentence_more3", 3, "守る", "まもる", ["守"], "約束を 守る", "約束を まもる"],
    ["g3_toru_sentence_more3", 3, "取る", "とる", ["取"], "本を 取る", "本を とる"],
    ["g3_nokoru_sentence_more3", 3, "残る", "のこる", ["残"], "給食が 残る", "給食が のこる"],
    ["g3_karui_sentence_more3", 3, "軽い", "かるい", ["軽"], "軽い 荷物を 持つ", "かるい 荷物を 持つ"],
    ["g3_fukai_sentence_more3", 3, "深い", "ふかい", ["深"], "深い 池を 見る", "ふかい 池を 見る"]
  ])
];

const generatedKanjiQuestions = createGeneratedKanjiQuestions(kanjiData, kanjiQuestions);

function createSupplementalSpecs(type, rows) {
  return rows.map(([id, grade, prompt, reading, targetKanji, sentence = "", writeSentence = ""]) => ({
    id,
    grade,
    type,
    prompt,
    reading,
    targetKanji,
    sentence,
    writeSentence
  }));
}

function createGeneratedKanjiQuestions(kanjiItems, fixedQuestions) {
  const existingIds = new Set(fixedQuestions.map((question) => question.id));
  const questions = [];

  kanjiItems.forEach((item) => {
    const reading = normalizeGeneratedText(item.readings?.[0]);
    if (!reading) return;
    const baseId = `auto_${item.id}`;

    addGeneratedQuestion(questions, existingIds, {
      id: `${baseId}_read_single`,
      grade: item.grade,
      mode: KANJI_QUESTION_MODES.read,
      type: KANJI_QUESTION_TYPES.single,
      prompt: item.kanji,
      answer: reading,
      reading,
      targetKanji: [item.kanji],
      choices: buildGeneratedReadingChoices(reading, item.grade, KANJI_QUESTION_TYPES.single),
      sentence: ""
    });

    addGeneratedQuestion(questions, existingIds, {
      id: `${baseId}_write_single`,
      grade: item.grade,
      mode: KANJI_QUESTION_MODES.write,
      type: KANJI_QUESTION_TYPES.single,
      prompt: reading,
      answer: item.kanji,
      reading,
      targetKanji: [item.kanji],
      sentence: ""
    });
  });

  createSupplementalQuestionPairs().forEach((question) => addGeneratedQuestion(questions, existingIds, question));

  return questions;
}

function createSupplementalQuestionPairs() {
  return supplementalQuestionSpecs.flatMap((spec) => [{
    id: `supp_${spec.id}_read`,
    grade: spec.grade,
    mode: KANJI_QUESTION_MODES.read,
    type: spec.type,
    prompt: spec.prompt,
    answer: spec.reading,
    reading: spec.reading,
    targetKanji: spec.targetKanji,
    choices: buildGeneratedReadingChoices(spec.reading, spec.grade, spec.type),
    sentence: spec.readSentence || spec.sentence || ""
  }, {
    id: `supp_${spec.id}_write`,
    grade: spec.grade,
    mode: KANJI_QUESTION_MODES.write,
    type: spec.type,
    prompt: spec.reading,
    answer: spec.prompt,
    reading: spec.reading,
    targetKanji: spec.targetKanji,
    sentence: spec.writeSentence || spec.sentence || ""
  }]);
}

function addGeneratedQuestion(questions, existingIds, question) {
  if (existingIds.has(question.id)) return;
  existingIds.add(question.id);
  questions.push(question);
}

function buildGeneratedReadingChoices(answer, grade, type, suffix = "") {
  const candidates = uniqueGeneratedTexts([
    answer,
    ...kanjiQuestions
      .filter((question) => question.mode === KANJI_QUESTION_MODES.read && question.grade === grade && question.type === type)
      .map((question) => question.answer),
    ...kanjiData
      .filter((item) => item.grade === grade)
      .flatMap((item) => item.readings || [])
      .map((reading) => `${reading}${suffix}`),
    ...kanjiQuestions
      .filter((question) => question.mode === KANJI_QUESTION_MODES.read)
      .map((question) => question.answer),
    ...fallbackGeneratedReadings.map((reading) => `${reading}${suffix}`)
  ]);
  const distractors = candidates.filter((choice) => choice !== answer);
  return [answer, ...distractors.slice(0, 3)];
}

function uniqueGeneratedTexts(values) {
  const seen = new Set();
  return values.map(normalizeGeneratedText).filter((value) => {
    if (!value || seen.has(value)) return false;
    seen.add(value);
    return true;
  });
}

function normalizeGeneratedText(value) {
  return String(value || "").trim();
}

function isNaturalGeneratedSentence(sentence, reading) {
  const text = normalizeGeneratedText(sentence);
  if (!text) return false;
  return text !== `${reading}を かく` && text !== `${reading}をかく`;
}
