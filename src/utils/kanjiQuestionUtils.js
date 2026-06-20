import { getKanjiByGrade, kanjiData } from "../data/kanjiData";

export const KANJI_QUESTION_TYPES = {
  readingChoice: "reading-choice",
  inputPractice: "input-practice",
  sentenceWriting: "sentence-writing"
};

const sentenceExamples = {
  山: "やまに のぼる",
  川: "かわで あそぶ",
  木: "きの そばに すわる",
  森: "もりを あるく",
  水: "みずを のむ",
  火: "ひを けす",
  雨: "あめが ふる",
  花: "はなが さく",
  空: "そらを みる",
  犬: "いぬと あそぶ",
  手: "てを あげる",
  足: "あしで あるく",
  目: "めを とじる",
  耳: "みみで きく",
  口: "くちを あける",
  人: "ひとが あるく",
  町: "まちへ いく",
  村: "むらに すむ",
  糸: "いとを むすぶ",
  車: "くるまに のる"
};

export const createReadingChoiceQuestion = (kanji, choices) => ({
  id: `kanji_${KANJI_QUESTION_TYPES.readingChoice}_${kanji.id}`,
  sourceId: kanji.id,
  grade: kanji.grade,
  questionType: KANJI_QUESTION_TYPES.readingChoice,
  prompt: `「${kanji.readings[0]}」に合う漢字を選ぼう`,
  reading: kanji.readings[0],
  acceptedReadings: kanji.readings,
  answer: kanji.kanji,
  choices,
  kanji
});

export const createInputPracticeQuestion = (kanji, choices) => ({
  id: `kanji_${KANJI_QUESTION_TYPES.inputPractice}_${kanji.id}`,
  sourceId: kanji.id,
  grade: kanji.grade,
  questionType: KANJI_QUESTION_TYPES.inputPractice,
  prompt: `「${kanji.readings[0]}」を漢字にしよう`,
  reading: kanji.readings[0],
  acceptedReadings: kanji.readings,
  answer: kanji.kanji,
  choices,
  kanji
});

export const createSentenceWritingQuestion = (kanji, choices) => {
  const practice = buildSentencePractice(kanji);
  const sentence = practice.sentence;
  const targetText = practice.reading;
  return {
    id: `kanji_${KANJI_QUESTION_TYPES.sentenceWriting}_${kanji.id}`,
    sourceId: kanji.id,
    grade: kanji.grade,
    questionType: KANJI_QUESTION_TYPES.sentenceWriting,
    prompt: `「${targetText}」を漢字にしよう`,
    reading: targetText,
    acceptedReadings: kanji.readings,
    answer: practice.answer,
    choices,
    kanji,
    sentence,
    targetText,
    completedSentence: sentence.replace(targetText, practice.answer)
  };
};

export const createKanjiQuestion = ({ kanji, questionType = KANJI_QUESTION_TYPES.readingChoice, choiceGrades }) => {
  const choices = buildKanjiChoices(kanji, 4, choiceGrades);
  if (questionType === KANJI_QUESTION_TYPES.inputPractice) {
    return createInputPracticeQuestion(kanji, choices);
  }
  if (questionType === KANJI_QUESTION_TYPES.sentenceWriting) {
    return createSentenceWritingQuestion(kanji, choices);
  }
  return createReadingChoiceQuestion(kanji, choices);
};

export const buildKanjiQuestions = ({ grade, limit = 10, questionType = KANJI_QUESTION_TYPES.readingChoice }) => {
  const gradeItems = shuffle(getKanjiByGrade(grade));
  return gradeItems.slice(0, limit).map((kanji) => createKanjiQuestion({ kanji, questionType }));
};

export const getNextKanjiQuestion = ({
  grade,
  grades,
  excludeId,
  questionType = KANJI_QUESTION_TYPES.readingChoice,
  orderMode = "random",
  sequenceIndex = 0
} = {}) => {
  const items = getKanjiPool({ grade, grades });
  if (!items.length) return null;
  if (orderMode === "sequential") {
    const kanji = items[Math.max(0, Number(sequenceIndex) || 0) % items.length];
    return createKanjiQuestion({ kanji, questionType, choiceGrades: grades || [grade] });
  }
  const pool = items.filter((item) => item.id !== excludeId);
  const [kanji] = shuffle(pool.length ? pool : items);
  return kanji ? createKanjiQuestion({ kanji, questionType, choiceGrades: grades || [grade] }) : null;
};

export const getNextKanjiQuestionFromPool = ({ kanjiItems, excludeId, questionType = KANJI_QUESTION_TYPES.sentenceWriting } = {}) => {
  const items = Array.isArray(kanjiItems) ? kanjiItems.filter(Boolean) : [];
  const pool = items.filter((item) => item.id !== excludeId);
  const [kanji] = shuffle(pool.length ? pool : items);
  return kanji ? createKanjiQuestion({ kanji, questionType }) : null;
};

export const buildKanjiChoices = (answerKanji, count = 4, choiceGrades) => {
  const rangeItems = getKanjiPool({ grades: choiceGrades }).filter((item) => item.id !== answerKanji.id);
  const sameGrade = getKanjiByGrade(answerKanji.grade).filter((item) => item.id !== answerKanji.id);
  const fallback = kanjiData.filter((item) => item.id !== answerKanji.id);
  const preferred = rangeItems.length >= count - 1 ? rangeItems : sameGrade.length >= count - 1 ? sameGrade : fallback;
  const distractors = shuffle(preferred)
    .slice(0, count - 1)
    .map((item) => item.kanji);
  return shuffle([answerKanji.kanji, ...distractors]);
};

export const isAcceptedReading = (input, question) => {
  const normalizedInput = normalizeReading(input);
  return question.acceptedReadings.some((reading) => normalizeReading(reading) === normalizedInput);
};

const buildSentencePractice = (kanji) => {
  if (sentenceExamples[kanji.kanji]) {
    return {
      reading: kanji.readings[0],
      sentence: sentenceExamples[kanji.kanji],
      answer: kanji.kanji
    };
  }
  const configuredSentence = kanji.sentences?.find((item) => item?.reading && item?.sentence && item?.answer);
  if (configuredSentence) {
    return {
      reading: configuredSentence.reading,
      sentence: configuredSentence.sentence,
      answer: configuredSentence.answer
    };
  }
  const exampleWithKanji = kanji.examples.find((example) => example.includes(kanji.kanji));
  if (exampleWithKanji) {
    return {
      reading: kanji.readings[0],
      sentence: exampleWithKanji.replace(kanji.kanji, kanji.readings[0]),
      answer: kanji.kanji
    };
  }
  return {
    reading: kanji.readings[0],
    sentence: `${kanji.readings[0]}を 漢字で 書く`,
    answer: kanji.kanji
  };
};

const normalizeReading = (value) => String(value || "").trim();

const getKanjiPool = ({ grade, grades } = {}) => {
  if (Array.isArray(grades) && grades.length) {
    const gradeSet = new Set(grades.map(Number));
    return kanjiData.filter((item) => gradeSet.has(item.grade)).sort(sortByGradeAndOrder);
  }
  return getKanjiByGrade(grade).sort(sortByGradeAndOrder);
};

const sortByGradeAndOrder = (a, b) => a.grade - b.grade || a.order - b.order;

const shuffle = (items) => {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
};
