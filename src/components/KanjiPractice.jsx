import { useEffect, useMemo, useRef, useState } from "react";
import { getKanjiById, getKanjiCountsByGrade, kanjiData } from "../data/kanjiData";
import {
  KANJI_QUESTION_MODES as DATA_QUESTION_MODES,
  KANJI_QUESTION_TYPES as DATA_QUESTION_TYPES,
  getAllKanjiQuestions,
  getKanjiQuestions,
  kanjiQuestions
} from "../data/kanjiQuestions";
import { KANJI_QUESTION_TYPES, getNextKanjiQuestion, getNextKanjiQuestionFromPool, isAcceptedReading } from "../utils/kanjiQuestionUtils";
import { getKanjiWrongItems, markKanjiReviewCorrect, recordKanjiWrong } from "../utils/kanjiReviewStorage";
import {
  KANJI_GRADE_RANGES,
  KANJI_ORDER_MODES,
  KANJI_PROFILES,
  KANJI_STAMP_LABELS,
  getCurrentKanjiProfile,
  getGradeRangeById,
  getKanjiStamps,
  getLearningSettings,
  getMonthlyProgressMap,
  getOrderModeById,
  getPracticeSettings,
  getSequentialPosition,
  getTodayKey,
  getTodayProgress,
  recordDailyPractice,
  saveCurrentKanjiProfile,
  saveLearningSettings,
  savePracticeSettings,
  saveSequentialPosition
} from "../utils/kanjiProfileStorage";
import {
  filterEnabledQuestions,
  getQuestionEnabledSettings,
  isQuestionEnabled,
  removeQuestionEnabledState,
  setQuestionEnabled,
  setQuestionsEnabled
} from "../utils/kanjiQuestionEnabledStorage";
import {
  addCustomKanjiQuestion,
  deleteCustomKanjiQuestion,
  getCustomKanjiQuestions,
  updateCustomKanjiQuestion
} from "../utils/kanjiCustomQuestionStorage";

const READING_PRACTICE_MODE = "reading-practice";
const WRITING_PRACTICE_MODE = "writing-practice";
const READING_CHOICE_COUNT = 4;
const QUESTION_POOL_PAGE_SIZE = 120;

const PRACTICE_SET_MODES = {
  read: "read",
  write: "write",
  mixed: "mixed",
  review: "review"
};

const practiceSetOptions = [
  { id: PRACTICE_SET_MODES.read, label: "読み", description: "4択で読みを選ぶ" },
  { id: PRACTICE_SET_MODES.write, label: "書き", description: "キャンバスに書いて丸つけ" },
  { id: PRACTICE_SET_MODES.mixed, label: "ミックス", description: "読みと書きを混ぜる" },
  { id: PRACTICE_SET_MODES.review, label: "苦手", description: "苦手リストから練習" }
];

const practiceQuestionCountOptions = [5, 10, 20];

const practiceSetModeMap = {
  [PRACTICE_SET_MODES.read]: READING_PRACTICE_MODE,
  [PRACTICE_SET_MODES.write]: WRITING_PRACTICE_MODE,
  [PRACTICE_SET_MODES.review]: "review"
};

const readingTypeOptions = [
  { id: "all", label: "全部", type: null },
  { id: DATA_QUESTION_TYPES.single, label: "1文字", type: DATA_QUESTION_TYPES.single },
  { id: DATA_QUESTION_TYPES.okurigana, label: "送り仮名", type: DATA_QUESTION_TYPES.okurigana },
  { id: DATA_QUESTION_TYPES.word, label: "熟語", type: DATA_QUESTION_TYPES.word },
  { id: DATA_QUESTION_TYPES.readingDiff, label: "読み分け", type: DATA_QUESTION_TYPES.readingDiff },
  { id: DATA_QUESTION_TYPES.sentence, label: "文中", type: DATA_QUESTION_TYPES.sentence }
];

const writingTypeOptions = [
  { id: "all", label: "全部", type: null },
  { id: DATA_QUESTION_TYPES.single, label: "1文字", type: DATA_QUESTION_TYPES.single },
  { id: DATA_QUESTION_TYPES.okurigana, label: "送り仮名", type: DATA_QUESTION_TYPES.okurigana },
  { id: DATA_QUESTION_TYPES.word, label: "熟語", type: DATA_QUESTION_TYPES.word },
  { id: DATA_QUESTION_TYPES.sentence, label: "文中", type: DATA_QUESTION_TYPES.sentence }
];

const customQuestionInitialForm = {
  grade: "1",
  mode: DATA_QUESTION_MODES.read,
  type: DATA_QUESTION_TYPES.single,
  prompt: "",
  answer: "",
  targetKanji: "",
  choices: ["", "", "", ""],
  sentence: "",
  memo: ""
};

const practiceModes = [
  {
    id: READING_PRACTICE_MODE,
    label: "読み学習",
    description: "漢字や言葉を見て、正しい読みを4択から選びます。",
    featured: true
  },
  {
    id: WRITING_PRACTICE_MODE,
    label: "書きモード",
    description: "マウスやタッチで書いてから、答えを見て自分で丸つけします。",
    featured: true
  },
  {
    id: KANJI_QUESTION_TYPES.inputPractice,
    label: "入力練習モード",
    description: "読みを入力してから、変換候補のように漢字を選びます。"
  },
  {
    id: KANJI_QUESTION_TYPES.sentenceWriting,
    label: "文中書き取り",
    description: "文の中のひらがなを、読みを入力してから正しい漢字に直します。"
  },
  {
    id: "review",
    label: "苦手復習",
    description: "まちがえた漢字だけを、書き取り練習でもう一度練習します。"
  }
];

function getMonthKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${year}-${month}`;
}

function shiftMonthKey(monthKey, offset) {
  const [year, month] = monthKey.split("-").map(Number);
  return getMonthKey(new Date(year, month - 1 + offset, 1));
}

function getFirstDateOfMonth(monthKey) {
  return `${monthKey}-01`;
}

export default function KanjiPractice({ onBack }) {
  const grades = useMemo(() => getKanjiCountsByGrade(), []);
  const [currentProfile, setCurrentProfile] = useState(getCurrentKanjiProfile());
  const [learningSettings, setLearningSettings] = useState(() => getLearningSettings(getCurrentKanjiProfile().id));
  const [practiceSettings, setPracticeSettings] = useState(() => getPracticeSettings(getCurrentKanjiProfile().id));
  const [selectedRangeId, setSelectedRangeId] = useState(() => getLearningSettings(getCurrentKanjiProfile().id).gradeRange);
  const [selectedMode, setSelectedMode] = useState(null);
  const [question, setQuestion] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [readingInput, setReadingInput] = useState("");
  const [showCandidates, setShowCandidates] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [questionCount, setQuestionCount] = useState(0);
  const [selectedReadingType, setSelectedReadingType] = useState("all");
  const [selectedWritingType, setSelectedWritingType] = useState("all");
  const [answerRevealed, setAnswerRevealed] = useState(false);
  const [canvasResetKey, setCanvasResetKey] = useState(0);
  const [writingHintLevel, setWritingHintLevel] = useState(0);
  const [writingHintUsed, setWritingHintUsed] = useState(false);
  const [hintPromptVisible, setHintPromptVisible] = useState(false);
  const [wrongItems, setWrongItems] = useState(() => getKanjiWrongItems(getCurrentKanjiProfile().id));
  const [todayProgress, setTodayProgress] = useState(() => getTodayProgress(getCurrentKanjiProfile().id));
  const [stamps, setStamps] = useState(() => getKanjiStamps(getCurrentKanjiProfile().id));
  const [monthlyProgress, setMonthlyProgress] = useState(() => getMonthlyProgressMap(getCurrentKanjiProfile().id));
  const [calendarMonth, setCalendarMonth] = useState(() => getMonthKey());
  const [selectedCalendarDate, setSelectedCalendarDate] = useState(() => getTodayKey());
  const [customQuestions, setCustomQuestions] = useState(() => getCustomKanjiQuestions());
  const [customQuestionMessage, setCustomQuestionMessage] = useState(null);
  const [questionEnabledSettings, setQuestionEnabledSettings] = useState(() => getQuestionEnabledSettings());
  const [practiceSession, setPracticeSession] = useState(null);
  const [practiceSessionMessage, setPracticeSessionMessage] = useState("");
  const allQuestionPool = useMemo(() => getAllKanjiQuestions(), [customQuestions]);
  const isInputMode = selectedMode === KANJI_QUESTION_TYPES.inputPractice;
  const isReadingPracticeMode = selectedMode === READING_PRACTICE_MODE;
  const isWritingPracticeMode = selectedMode === WRITING_PRACTICE_MODE;
  const isSentenceQuestion = question?.questionType === KANJI_QUESTION_TYPES.sentenceWriting;
  const isReviewMode = selectedMode === "review";
  const isReviewQuestion = isReviewMode || Boolean(question?.isReview);
  const needsReadingInput = isInputMode || isSentenceQuestion;
  const activeRange = getGradeRangeById(selectedRangeId || learningSettings.gradeRange);
  const activeOrderMode = getOrderModeById(learningSettings.orderMode);
  const gradeWrongItems = wrongItems.filter((item) => activeRange.grades.includes(Number(item.grade)));
  const isPracticeSessionActive = Boolean(practiceSession && practiceSession.status === "active");
  const isPracticeSessionComplete = Boolean(practiceSession && practiceSession.status === "complete");
  const getEnabledQuestionPool = (filters = {}) =>
    filterEnabledQuestions(getKanjiQuestions(filters), questionEnabledSettings, currentProfile.id);

  useEffect(() => {
    if (!isWritingPracticeMode || !question || feedback || answerRevealed) return undefined;
    setHintPromptVisible(false);
    const promptTimer = window.setTimeout(() => {
      setHintPromptVisible(true);
    }, 30000);
    const guideTimer = window.setTimeout(() => {
      setWritingHintLevel((level) => Math.max(level, 3));
      setWritingHintUsed(true);
      setHintPromptVisible(false);
    }, 60000);
    return () => {
      window.clearTimeout(promptTimer);
      window.clearTimeout(guideTimer);
    };
  }, [answerRevealed, feedback, isWritingPracticeMode, question?.id]);

  const startRange = (rangeId) => {
    const nextSettings = saveLearningSettings(currentProfile.id, { ...learningSettings, gradeRange: rangeId });
    setLearningSettings(nextSettings);
    setWrongItems(getKanjiWrongItems(currentProfile.id));
    setSelectedRangeId(nextSettings.gradeRange);
    setSelectedMode(null);
    setQuestion(null);
    setSelectedAnswer("");
    setReadingInput("");
    setShowCandidates(false);
    setFeedback(null);
    setAnswerRevealed(false);
    setCanvasResetKey((key) => key + 1);
    setWritingHintLevel(0);
    setWritingHintUsed(false);
    setHintPromptVisible(false);
    setQuestionCount(0);
    setPracticeSession(null);
    setPracticeSessionMessage("");
  };

  const startMode = (mode) => {
    const nextQuestion = mode === "review"
      ? getNextReviewQuestion(undefined, currentProfile.id, questionEnabledSettings)
      : mode === READING_PRACTICE_MODE
        ? getNextReadingQuestion()
      : mode === WRITING_PRACTICE_MODE
        ? getNextWritingQuestion()
      : getNextQuestionForSettings(mode);
    setSelectedMode(mode === "review" && nextQuestion ? nextQuestion.questionType : mode);
    setQuestion(nextQuestion);
    setSelectedAnswer("");
    setReadingInput("");
    setShowCandidates(false);
    setFeedback(null);
    setAnswerRevealed(false);
    setCanvasResetKey((key) => key + 1);
    setWritingHintLevel(0);
    setWritingHintUsed(false);
    setHintPromptVisible(false);
    setQuestionCount(nextQuestion ? 1 : 0);
    setPracticeSession(null);
    setPracticeSessionMessage("");
  };

  const startPracticeSession = () => {
    const queue = buildPracticeSessionQueue(practiceSettings);
    if (!queue.length) {
      setPracticeSession(null);
      setPracticeSessionMessage(
        practiceSettings.practiceSet === PRACTICE_SET_MODES.review
          ? "まだ苦手問題はありません。通常の練習でまちがえた漢字が、ここに出てきます。"
          : "この条件の問題はまだありません。学年や問題タイプを変えてみてください。"
      );
      return;
    }
    const session = {
      status: "active",
      settings: { ...practiceSettings },
      queue,
      currentIndex: 0,
      answeredCount: 0,
      correctCount: 0,
      wrongCount: 0,
      modeResults: createEmptyPracticeModeResults()
    };
    setPracticeSession(session);
    setPracticeSessionMessage("");
    activatePracticeSessionItem(session, 0);
  };

  const buildPracticeSessionQueue = (settings) => {
    const targetCount = Number(settings.questionCount) || 10;
    if (settings.practiceSet === PRACTICE_SET_MODES.review) {
      return buildReviewPracticeQueue(targetCount);
    }
    if (settings.practiceSet === PRACTICE_SET_MODES.mixed) {
      return buildMixedPracticeQueue(targetCount);
    }
    const mode = practiceSetModeMap[settings.practiceSet] || READING_PRACTICE_MODE;
    return buildModePracticeQueue(mode, targetCount);
  };

  const buildModePracticeQueue = (mode, targetCount) => {
    const range = getGradeRangeById(selectedRangeId || learningSettings.gradeRange);
    const orderMode = getOrderModeById(learningSettings.orderMode).id;
    const selectedType = mode === READING_PRACTICE_MODE
      ? readingTypeOptions.find((option) => option.id === selectedReadingType)?.type || null
      : writingTypeOptions.find((option) => option.id === selectedWritingType)?.type || null;
    const sourceQuestions = getEnabledQuestionPool({
      grades: range.grades,
      mode: mode === READING_PRACTICE_MODE ? DATA_QUESTION_MODES.read : DATA_QUESTION_MODES.write,
      type: selectedType
    });
    const orderedQuestions = orderMode === "sequential" ? sourceQuestions : shuffle(sourceQuestions);
    return uniquePracticeQueue(orderedQuestions.map((sourceQuestion) => ({
      mode,
      question: mode === READING_PRACTICE_MODE
        ? createReadingPracticeQuestion(sourceQuestion)
        : createWritingPracticeQuestion(sourceQuestion)
    }))).slice(0, targetCount);
  };

  const buildMixedPracticeQueue = (targetCount) => {
    const readTarget = Math.ceil(targetCount / 2);
    const writeTarget = Math.floor(targetCount / 2);
    const readQueue = buildModePracticeQueue(READING_PRACTICE_MODE, readTarget);
    const writeQueue = buildModePracticeQueue(WRITING_PRACTICE_MODE, writeTarget);
    const combined = uniquePracticeQueue(interleaveQueues(readQueue, writeQueue));
    if (combined.length >= targetCount) return combined.slice(0, targetCount);
    const usedIds = new Set(combined.map(getPracticeQueueItemId));
    const fallback = [
      ...buildModePracticeQueue(READING_PRACTICE_MODE, targetCount),
      ...buildModePracticeQueue(WRITING_PRACTICE_MODE, targetCount)
    ].filter((item) => !usedIds.has(getPracticeQueueItemId(item)));
    return uniquePracticeQueue([...combined, ...fallback]).slice(0, targetCount);
  };

  const buildReviewPracticeQueue = (targetCount) => {
    const reviewKanji = gradeWrongItems
      .map((item) => getKanjiById(item.id) || (item.kanji ? { ...item, readings: item.readings || [] } : null))
      .filter(Boolean);
    const targetKanji = reviewKanji.map((kanjiItem) => kanjiItem.kanji);
    const sourceQuestions = getEnabledQuestionPool({
      grades: activeRange.grades,
      targetKanji
    }).filter((item) => (
      item.mode === DATA_QUESTION_MODES.read || item.mode === DATA_QUESTION_MODES.write
    ));
    const orderedQuestions = getOrderModeById(learningSettings.orderMode).id === "sequential" ? sourceQuestions : shuffle(sourceQuestions);
    return uniquePracticeQueue(orderedQuestions.map((sourceQuestion) => {
      const mode = sourceQuestion.mode === DATA_QUESTION_MODES.write ? WRITING_PRACTICE_MODE : READING_PRACTICE_MODE;
      return {
        mode,
        question: {
          ...(mode === WRITING_PRACTICE_MODE
            ? createWritingPracticeQuestion(sourceQuestion)
            : createReadingPracticeQuestion(sourceQuestion)),
          isReview: true
        }
      };
    })).slice(0, targetCount);
  };

  const activatePracticeSessionItem = (session, index) => {
    const item = session.queue[index];
    if (!item) return;
    setSelectedMode(item.mode);
    setQuestion(item.question);
    setSelectedAnswer("");
    setReadingInput("");
    setShowCandidates(false);
    setFeedback(null);
    setAnswerRevealed(false);
    setCanvasResetKey((key) => key + 1);
    setWritingHintLevel(0);
    setWritingHintUsed(false);
    setHintPromptVisible(false);
    setQuestionCount(index + 1);
  };

  const chooseAnswer = (choice) => {
    if (feedback || (needsReadingInput && !showCandidates)) return;
    const correct = choice === question.answer;
    let nextWrongItems = wrongItems;
    if (!correct) {
      nextWrongItems = recordKanjiWrong(question, currentProfile.id);
      setWrongItems(nextWrongItems);
    } else if (isReviewQuestion) {
      nextWrongItems = markKanjiReviewCorrect(question.kanji?.id, currentProfile.id);
      setWrongItems(nextWrongItems);
    }
    const nextPracticeSummary = recordDailyPractice({ profileId: currentProfile.id, correct });
    setTodayProgress(nextPracticeSummary.today);
    setStamps(nextPracticeSummary.stamps);
    setMonthlyProgress(nextPracticeSummary.monthlyProgress);
    setSelectedAnswer(choice);
    setFeedback({
      correct,
      text: correct ? (isReviewQuestion ? `復習できた！ ${question.answer}` : `正解！ ${question.answer}`) : `正解は「${question.answer}」`
    });
    recordPracticeSessionAnswer(correct);
  };

  const nextQuestion = () => {
    if (isPracticeSessionActive && practiceSession) {
      const nextIndex = practiceSession.currentIndex + 1;
      if (nextIndex >= practiceSession.queue.length) {
        setPracticeSession((session) => session ? { ...session, status: "complete" } : session);
        return;
      }
      const nextSession = { ...practiceSession, currentIndex: nextIndex };
      setPracticeSession(nextSession);
      activatePracticeSessionItem(nextSession, nextIndex);
      return;
    }
    const next = isReviewQuestion
      ? getNextReviewQuestion(question?.sourceId, currentProfile.id, questionEnabledSettings)
      : isReadingPracticeMode
        ? getNextReadingQuestion(question?.sourceId)
      : isWritingPracticeMode
        ? getNextWritingQuestion(question?.sourceId)
      : getNextQuestionForSettings(selectedMode, question?.sourceId);
    setQuestion(next);
    setSelectedAnswer("");
    setReadingInput("");
    setShowCandidates(false);
    setFeedback(null);
    setAnswerRevealed(false);
    setCanvasResetKey((key) => key + 1);
    setWritingHintLevel(0);
    setWritingHintUsed(false);
    setHintPromptVisible(false);
    setQuestionCount((count) => (next ? count + 1 : count));
  };

  const recordPracticeSessionAnswer = (correct) => {
    setPracticeSession((session) => {
      if (!session || session.status !== "active") return session;
      const answeredCount = session.answeredCount + 1;
      const correctCount = session.correctCount + (correct ? 1 : 0);
      const wrongCount = session.wrongCount + (correct ? 0 : 1);
      const modeKey = getPracticeResultModeKey(session.queue[session.currentIndex]?.mode);
      const previousModeResult = session.modeResults?.[modeKey] || { answeredCount: 0, correctCount: 0, wrongCount: 0 };
      return {
        ...session,
        status: answeredCount >= session.queue.length ? "complete" : "active",
        answeredCount,
        correctCount,
        wrongCount,
        modeResults: {
          ...createEmptyPracticeModeResults(),
          ...(session.modeResults || {}),
          [modeKey]: {
            answeredCount: previousModeResult.answeredCount + 1,
            correctCount: previousModeResult.correctCount + (correct ? 1 : 0),
            wrongCount: previousModeResult.wrongCount + (correct ? 0 : 1)
          }
        }
      };
    });
  };

  const getNextQuestionForSettings = (questionType, excludeId) => {
    const range = getGradeRangeById(selectedRangeId || learningSettings.gradeRange);
    const orderMode = getOrderModeById(learningSettings.orderMode).id;
    const sequenceIndex = getSequentialPosition(currentProfile.id, range.id);
    const next = getNextKanjiQuestion({
      grades: range.grades,
      excludeId,
      questionType,
      orderMode,
      sequenceIndex
    });
    if (orderMode === "sequential" && next) {
      saveSequentialPosition(currentProfile.id, range.id, sequenceIndex + 1);
    }
    return next;
  };

  const getNextReadingQuestion = (excludeId) => {
    const range = getGradeRangeById(selectedRangeId || learningSettings.gradeRange);
    const orderMode = getOrderModeById(learningSettings.orderMode).id;
    const selectedType = readingTypeOptions.find((option) => option.id === selectedReadingType)?.type || null;
    const questions = getEnabledQuestionPool({
      grades: range.grades,
      mode: DATA_QUESTION_MODES.read,
      type: selectedType
    });
    if (!questions.length) return null;
    const sequenceIndex = getSequentialPosition(currentProfile.id, range.id);
    const questionPool = orderMode === "sequential"
      ? questions
      : questions.filter((item) => item.id !== excludeId);
    const sourceQuestion = orderMode === "sequential"
      ? questions[Math.max(0, Number(sequenceIndex) || 0) % questions.length]
      : shuffle(questionPool.length ? questionPool : questions)[0];
    if (orderMode === "sequential") {
      saveSequentialPosition(currentProfile.id, range.id, sequenceIndex + 1);
    }
    return sourceQuestion ? createReadingPracticeQuestion(sourceQuestion) : null;
  };

  const getNextWritingQuestion = (excludeId) => {
    const range = getGradeRangeById(selectedRangeId || learningSettings.gradeRange);
    const orderMode = getOrderModeById(learningSettings.orderMode).id;
    const selectedType = writingTypeOptions.find((option) => option.id === selectedWritingType)?.type || null;
    const questions = getEnabledQuestionPool({
      grades: range.grades,
      mode: DATA_QUESTION_MODES.write,
      type: selectedType
    });
    if (!questions.length) return null;
    const sequenceIndex = getSequentialPosition(currentProfile.id, range.id);
    const questionPool = orderMode === "sequential"
      ? questions
      : questions.filter((item) => item.id !== excludeId);
    const sourceQuestion = orderMode === "sequential"
      ? questions[Math.max(0, Number(sequenceIndex) || 0) % questions.length]
      : shuffle(questionPool.length ? questionPool : questions)[0];
    if (orderMode === "sequential") {
      saveSequentialPosition(currentProfile.id, range.id, sequenceIndex + 1);
    }
    return sourceQuestion ? createWritingPracticeQuestion(sourceQuestion) : null;
  };

  const revealWritingAnswer = () => {
    if (!isWritingPracticeMode || feedback) return;
    setHintPromptVisible(false);
    setAnswerRevealed(true);
  };

  const showNextWritingHint = () => {
    if (!isWritingPracticeMode || answerRevealed || feedback) return;
    setWritingHintLevel((level) => Math.min(level + 1, 3));
    setWritingHintUsed(true);
    setHintPromptVisible(false);
  };

  const gradeWritingAnswer = (correct) => {
    if (!isWritingPracticeMode || !answerRevealed || feedback) return;
    let nextWrongItems = wrongItems;
    if (!correct) {
      nextWrongItems = recordKanjiWrong(question, currentProfile.id);
      setWrongItems(nextWrongItems);
    } else if (isReviewQuestion) {
      nextWrongItems = markKanjiReviewCorrect(question.kanji?.id, currentProfile.id);
      setWrongItems(nextWrongItems);
    }
    const nextPracticeSummary = recordDailyPractice({ profileId: currentProfile.id, correct });
    setTodayProgress(nextPracticeSummary.today);
    setStamps(nextPracticeSummary.stamps);
    setMonthlyProgress(nextPracticeSummary.monthlyProgress);
    setFeedback({
      correct,
      text: correct ? `できた！ ${question.answer}` : `苦手に入れたよ。正答は「${question.answer}」`
    });
    recordPracticeSessionAnswer(correct);
  };

  const showCandidateButtons = () => {
    if (!readingInput.trim()) return;
    setShowCandidates(true);
  };

  const handleInputKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      showCandidateButtons();
    }
  };

  const backToGrades = () => {
    setSelectedRangeId(learningSettings.gradeRange);
    setSelectedMode(null);
    setQuestion(null);
    setSelectedAnswer("");
    setReadingInput("");
    setShowCandidates(false);
    setFeedback(null);
    setAnswerRevealed(false);
    setCanvasResetKey((key) => key + 1);
    setWritingHintLevel(0);
    setWritingHintUsed(false);
    setHintPromptVisible(false);
    setQuestionCount(0);
    setPracticeSession(null);
    setPracticeSessionMessage("");
  };

  const changeProfile = (profileId) => {
    const nextProfile = saveCurrentKanjiProfile(profileId);
    const nextLearningSettings = getLearningSettings(nextProfile.id);
    setCurrentProfile(nextProfile);
    setLearningSettings(nextLearningSettings);
    setPracticeSettings(getPracticeSettings(nextProfile.id));
    setWrongItems(getKanjiWrongItems(nextProfile.id));
    setTodayProgress(getTodayProgress(nextProfile.id));
    setStamps(getKanjiStamps(nextProfile.id));
    setMonthlyProgress(getMonthlyProgressMap(nextProfile.id));
    setSelectedRangeId(nextLearningSettings.gradeRange);
    setSelectedMode(null);
    setQuestion(null);
    setSelectedAnswer("");
    setReadingInput("");
    setShowCandidates(false);
    setFeedback(null);
    setAnswerRevealed(false);
    setCanvasResetKey((key) => key + 1);
    setWritingHintLevel(0);
    setWritingHintUsed(false);
    setHintPromptVisible(false);
    setQuestionCount(0);
    setPracticeSession(null);
    setPracticeSessionMessage("");
  };

  const changeLearningSettings = (partialSettings) => {
    const nextSettings = saveLearningSettings(currentProfile.id, {
      ...learningSettings,
      ...partialSettings
    });
    setLearningSettings(nextSettings);
    if (partialSettings.gradeRange) setSelectedRangeId(nextSettings.gradeRange);
    setSelectedMode(null);
    setQuestion(null);
    setSelectedAnswer("");
    setReadingInput("");
    setShowCandidates(false);
    setFeedback(null);
    setAnswerRevealed(false);
    setCanvasResetKey((key) => key + 1);
    setWritingHintLevel(0);
    setWritingHintUsed(false);
    setHintPromptVisible(false);
    setQuestionCount(0);
    setPracticeSession(null);
    setPracticeSessionMessage("");
  };

  const changeReadingType = (typeId) => {
    setSelectedReadingType(typeId);
    setSelectedMode(null);
    setQuestion(null);
    setSelectedAnswer("");
    setReadingInput("");
    setShowCandidates(false);
    setFeedback(null);
    setAnswerRevealed(false);
    setCanvasResetKey((key) => key + 1);
    setWritingHintLevel(0);
    setWritingHintUsed(false);
    setHintPromptVisible(false);
    setQuestionCount(0);
    setPracticeSession(null);
    setPracticeSessionMessage("");
  };

  const changeWritingType = (typeId) => {
    setSelectedWritingType(typeId);
    setSelectedMode(null);
    setQuestion(null);
    setSelectedAnswer("");
    setReadingInput("");
    setShowCandidates(false);
    setFeedback(null);
    setAnswerRevealed(false);
    setCanvasResetKey((key) => key + 1);
    setWritingHintLevel(0);
    setWritingHintUsed(false);
    setHintPromptVisible(false);
    setQuestionCount(0);
    setPracticeSession(null);
    setPracticeSessionMessage("");
  };

  const moveCalendarMonth = (offset) => {
    const nextMonthKey = shiftMonthKey(calendarMonth, offset);
    setCalendarMonth(nextMonthKey);
    setSelectedCalendarDate(getFirstDateOfMonth(nextMonthKey));
  };

  const showCurrentCalendarMonth = () => {
    const todayKey = getTodayKey();
    setCalendarMonth(getMonthKey());
    setSelectedCalendarDate(todayKey);
  };

  const changePracticeSettings = (partialSettings) => {
    const nextSettings = savePracticeSettings(currentProfile.id, {
      ...practiceSettings,
      ...partialSettings
    });
    setPracticeSettings(nextSettings);
    setPracticeSession(null);
    setPracticeSessionMessage("");
    setSelectedMode(null);
    setQuestion(null);
  };

  const restartPracticeSession = () => {
    setPracticeSession(null);
    startPracticeSession();
  };

  const backToPracticeSettings = () => {
    setPracticeSession(null);
    setSelectedMode(null);
    setQuestion(null);
    setSelectedAnswer("");
    setReadingInput("");
    setShowCandidates(false);
    setFeedback(null);
    setAnswerRevealed(false);
    setCanvasResetKey((key) => key + 1);
    setWritingHintLevel(0);
    setWritingHintUsed(false);
    setHintPromptVisible(false);
    setQuestionCount(0);
  };

  const saveCustomQuestion = (form) => {
    const result = addCustomKanjiQuestion(form, kanjiQuestions.map((item) => item.id));
    setCustomQuestions(result.questions);
    if (!result.ok) {
      setCustomQuestionMessage({ type: "error", text: result.errors.join(" ") });
      return false;
    }
    setCustomQuestionMessage({ type: "success", text: "追加問題を保存しました。" });
    setSelectedMode(null);
    setQuestion(null);
    return true;
  };

  const removeCustomQuestion = (questionId) => {
    const nextQuestions = deleteCustomKanjiQuestion(questionId);
    setCustomQuestions(nextQuestions);
    setQuestionEnabledSettings((settings) => removeQuestionEnabledState(settings, questionId));
    setCustomQuestionMessage({ type: "success", text: "追加問題を削除しました。" });
    setSelectedMode(null);
    setQuestion(null);
  };

  const editCustomQuestion = (questionId, form) => {
    const result = updateCustomKanjiQuestion(questionId, form);
    setCustomQuestions(result.questions);
    if (!result.ok) {
      setCustomQuestionMessage({ type: "error", text: result.errors.join(" ") });
      return false;
    }
    setCustomQuestionMessage({ type: "success", text: "追加問題を更新しました。" });
    setSelectedMode(null);
    setQuestion(null);
    return true;
  };

  const toggleQuestionEnabled = (profileId, questionId, enabled) => {
    setQuestionEnabledSettings((settings) => setQuestionEnabled(settings, profileId, questionId, enabled));
  };

  const bulkToggleQuestionsEnabled = (profileId, questionIds, enabled) => {
    setQuestionEnabledSettings((settings) => setQuestionsEnabled(settings, profileId, questionIds, enabled));
  };

  const profilePanel = (
    <ProfilePanel
      currentProfile={currentProfile}
      onProfileChange={changeProfile}
      todayProgress={todayProgress}
      stamps={stamps}
      wrongCount={wrongItems.length}
    />
  );
  const learningSettingsPanel = (
    <LearningSettingsPanel
      settings={learningSettings}
      selectedRangeId={selectedRangeId}
      onChange={changeLearningSettings}
    />
  );
  const monthlyCalendarPanel = (
    <MonthlyCalendarPanel
      currentProfile={currentProfile}
      monthKey={calendarMonth}
      monthlyProgress={monthlyProgress}
      selectedDate={selectedCalendarDate}
      onSelectDate={setSelectedCalendarDate}
      onPreviousMonth={() => moveCalendarMonth(-1)}
      onNextMonth={() => moveCalendarMonth(1)}
      onCurrentMonth={showCurrentCalendarMonth}
    />
  );
  const customQuestionPanel = (
    <CustomQuestionPanel
      customQuestions={customQuestions}
      currentProfile={currentProfile}
      enabledSettings={questionEnabledSettings}
      onBulkToggleEnabled={bulkToggleQuestionsEnabled}
      message={customQuestionMessage}
      onDelete={removeCustomQuestion}
      onSave={saveCustomQuestion}
      onToggleEnabled={toggleQuestionEnabled}
      onUpdate={editCustomQuestion}
      questions={allQuestionPool}
    />
  );
  const practiceSetPanel = (
    <PracticeSetPanel
      activeRange={activeRange}
      message={practiceSessionMessage}
      onChange={changePracticeSettings}
      onStart={startPracticeSession}
      settings={practiceSettings}
      wrongCount={gradeWrongItems.length}
    />
  );

  if (!selectedMode) {
    return (
      <main className="page-shell kanji-shell">
        <div className="home-hero">
          <div>
            <p className="eyebrow">小学校1〜3年生</p>
            <h1>漢字れんしゅう</h1>
            <p>つかう人を選んで、読み・書き・ミックス・苦手からすぐ始められます。</p>
          </div>
          <button className="ghost-button" onClick={onBack}>← 最初にもどる</button>
        </div>
        {profilePanel}
        {practiceSetPanel}
        <details className="home-details-panel">
          <summary>
            <span>
              <strong>せってい</strong>
              <small>{activeRange.label} / {activeOrderMode.label} / 問題タイプ</small>
            </span>
          </summary>
          {learningSettingsPanel}
          <ReadingTypePanel selectedType={selectedReadingType} onChange={changeReadingType} />
          <WritingTypePanel selectedType={selectedWritingType} onChange={changeWritingType} />
        </details>
        <details className="home-details-panel">
          <summary>
            <span>
              <strong>記録を見る</strong>
              <small>月カレンダーと日ごとの記録</small>
            </span>
          </summary>
          {monthlyCalendarPanel}
        </details>
        <details className="home-details-panel">
          <summary>
            <span>
              <strong>おうちの人用</strong>
              <small>問題作成と出題ON/OFF</small>
            </span>
          </summary>
          {customQuestionPanel}
        </details>
      </main>
    );
  }

  if (isPracticeSessionComplete && practiceSession) {
    return (
      <main className="page-shell kanji-shell">
        <button className="ghost-button" onClick={backToPracticeSettings}>← ホームにもどる</button>
        {profilePanel}
        <PracticeResultPanel
          onBack={backToPracticeSettings}
          onRetry={restartPracticeSession}
          session={practiceSession}
        />
      </main>
    );
  }

  if (!question) {
    return (
      <main className="page-shell kanji-shell">
        <button className="ghost-button" onClick={() => setSelectedMode(null)}>← ホームにもどる</button>
        {profilePanel}
        {monthlyCalendarPanel}
        <section className="panel empty-state">
          <h1>{isReviewMode ? "まだ復習する漢字はありません" : "この学年の漢字データがありません"}</h1>
          {isReadingPracticeMode && <p>この出題範囲・問題タイプの読み問題はまだありません。</p>}
          {isReviewMode && <p>通常の練習でまちがえた漢字が、ここに出てきます。</p>}
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell kanji-shell">
      <div className="quiz-top">
        <button className="ghost-button" onClick={() => setSelectedMode(null)}>← ホームにもどる</button>
        <div className="progress-pill">
          {activeRange.label} / {activeOrderMode.label} / {modeLabel(selectedMode)}
          {isReadingPracticeMode && <span> / {readingTypeLabel(selectedReadingType)}</span>}
          {isWritingPracticeMode && <span> / {writingTypeLabel(selectedWritingType)}</span>}
          <span> / {isPracticeSessionActive && practiceSession ? `${practiceSession.currentIndex + 1} / ${practiceSession.queue.length}` : `${questionCount}問目`}</span>
          {isReviewQuestion && <span> / 苦手 {gradeWrongItems.length}字</span>}
        </div>
      </div>
      {profilePanel}

      <section className="kanji-question-panel">
        <p className="eyebrow">{modeLabel(selectedMode)}</p>
        {isReadingPracticeMode && (
          <p className="reading-type-pill">{readingTypeLabel(selectedReadingType)}</p>
        )}
        {isWritingPracticeMode && (
          <p className="reading-type-pill">{writingTypeLabel(selectedWritingType)}</p>
        )}
        {(isSentenceQuestion || (isWritingPracticeMode && question.dataQuestionType === DATA_QUESTION_TYPES.sentence)) && (
          <div className="kanji-sentence-card" aria-label="文中書き取りの問題文">
            <SentenceText sentence={question.sentence} targetText={question.targetText} />
          </div>
        )}
        <h1>{question.prompt}</h1>
        {isReadingPracticeMode && <p className="kanji-reading">{question.displayText}</p>}
        {isWritingPracticeMode && !question.sentence && <p className="kanji-reading">{question.reading}</p>}
        {!isReadingPracticeMode && !isWritingPracticeMode && !isSentenceQuestion && <p className="kanji-reading">{question.reading}</p>}
      </section>

      {isWritingPracticeMode && (
        <WritingPracticePanel
          answer={question.answer}
          answerRevealed={answerRevealed}
          feedback={feedback}
          hintLevel={writingHintLevel}
          hintPromptVisible={hintPromptVisible}
          hintUsed={writingHintUsed}
          onClear={() => setCanvasResetKey((key) => key + 1)}
          onHint={showNextWritingHint}
          onReveal={revealWritingAnswer}
          onGrade={gradeWritingAnswer}
          resetKey={canvasResetKey}
        />
      )}

      {needsReadingInput && (
        <section className="kanji-input-panel">
          <label htmlFor="kanji-reading-input">
            {isSentenceQuestion ? "文の中のひらがなを入力" : "読みをひらがなで入力"}
          </label>
          <div className="kanji-input-row">
            <input
              id="kanji-reading-input"
              type="text"
              value={readingInput}
              onChange={(event) => {
                setReadingInput(event.target.value);
                setShowCandidates(false);
              }}
              onKeyDown={handleInputKeyDown}
              placeholder="よみを入力"
              autoComplete="off"
              autoFocus
              disabled={Boolean(feedback)}
            />
            <button onClick={showCandidateButtons} disabled={!readingInput.trim() || Boolean(feedback)}>
              候補を見る
            </button>
          </div>
          {readingInput.trim() && showCandidates && (
            <p className={`kanji-reading-check ${isAcceptedReading(readingInput, question) ? "ok" : "try"}`}>
              {isAcceptedReading(readingInput, question) ? "読みも合っています" : "読みがちがっても、漢字候補から選んで確認できます"}
            </p>
          )}
        </section>
      )}

      {!isWritingPracticeMode && (!needsReadingInput || showCandidates) && (
        <section className="kanji-choice-grid" aria-label="漢字の選択肢">
          {question.choices.map((choice) => {
            const state = feedback && (choice === question.answer ? "correct" : choice === selectedAnswer ? "wrong" : "");
            return (
              <button className={`kanji-choice ${state}`} key={choice} onClick={() => chooseAnswer(choice)}>
                {choice}
              </button>
            );
          })}
        </section>
      )}

      {feedback && (
        <section className={`kanji-feedback ${feedback.correct ? "ok" : "try"}`}>
          <strong>{feedback.text}</strong>
          {question.completedSentence ? (
            <p className="kanji-completed-sentence">{question.completedSentence}</p>
          ) : isReadingPracticeMode ? (
            <p>正しい読み: {question.answer}</p>
          ) : isWritingPracticeMode ? (
            <p>正答: {question.answer}</p>
          ) : (
            <p>{question.kanji?.examples?.join(" / ") || `正しい読み: ${question.answer}`}</p>
          )}
          <button onClick={nextQuestion}>
            {isReviewQuestion && wrongItems.length === 0 ? "復習を終わる" : "次の問題へ"}
          </button>
        </section>
      )}
    </main>
  );
}

function modeLabel(mode) {
  return practiceModes.find((item) => item.id === mode)?.label || "漢字練習";
}

function readingTypeLabel(typeId) {
  return readingTypeOptions.find((item) => item.id === typeId)?.label || "全部";
}

function writingTypeLabel(typeId) {
  return writingTypeOptions.find((item) => item.id === typeId)?.label || "全部";
}

function createReadingPracticeQuestion(question) {
  const baseKanji = findKanjiDataForQuestion(question);
  const choices = buildReadingChoices(question);
  const isSentence = question.type === DATA_QUESTION_TYPES.sentence;
  const sentenceText = question.sentence || question.prompt;
  const targetText = (question.targetKanji || []).join("") || question.prompt;
  return {
    id: `read_${question.id}`,
    sourceId: question.id,
    grade: question.grade,
    questionType: READING_PRACTICE_MODE,
    dataQuestionType: question.type,
    prompt: isSentence
      ? `「${sentenceText}」の「${targetText}」の読みは？`
      : `「${question.prompt}」の読みは？`,
    displayText: isSentence ? sentenceText : question.prompt,
    reading: question.reading,
    acceptedReadings: [question.answer],
    answer: question.answer,
    choices,
    targetKanji: question.targetKanji,
    sentence: question.sentence,
    kanji: baseKanji || {
      id: question.id,
      kanji: question.targetKanji.join(""),
      grade: question.grade,
      readings: [question.reading],
      examples: question.sentence ? [question.sentence] : [question.prompt]
    }
  };
}

function buildReadingChoices(question) {
  const answer = normalizeChoiceText(question.answer);
  const originalChoices = Array.isArray(question.choices) ? question.choices : [];
  const sameTypeAnswers = kanjiQuestions
    .filter((item) => (
      item.mode === DATA_QUESTION_MODES.read
      && item.id !== question.id
      && item.grade === question.grade
      && item.type === question.type
    ))
    .map((item) => item.answer);
  const sameGradeAnswers = kanjiQuestions
    .filter((item) => item.mode === DATA_QUESTION_MODES.read && item.id !== question.id && item.grade === question.grade)
    .map((item) => item.answer);
  const fallbackAnswers = kanjiQuestions
    .filter((item) => item.mode === DATA_QUESTION_MODES.read && item.id !== question.id)
    .map((item) => item.answer);
  const candidates = uniqueChoiceTexts([
    answer,
    ...originalChoices,
    ...sameTypeAnswers,
    ...sameGradeAnswers,
    ...fallbackAnswers
  ]);
  if (!answer) return shuffle(candidates).slice(0, READING_CHOICE_COUNT);
  const distractors = candidates.filter((choice) => choice !== answer);
  return shuffle([answer, ...distractors.slice(0, READING_CHOICE_COUNT - 1)]);
}

function uniqueChoiceTexts(values) {
  const seen = new Set();
  return values.map(normalizeChoiceText).filter((value) => {
    if (!value || seen.has(value)) return false;
    seen.add(value);
    return true;
  });
}

function normalizeChoiceText(value) {
  return String(value || "").trim();
}

function createWritingPracticeQuestion(question) {
  const baseKanji = findKanjiDataForQuestion(question);
  const isSentence = question.type === DATA_QUESTION_TYPES.sentence;
  const targetText = isSentence ? question.reading : "";
  return {
    id: `write_${question.id}`,
    sourceId: question.id,
    grade: question.grade,
    questionType: WRITING_PRACTICE_MODE,
    dataQuestionType: question.type,
    prompt: isSentence
      ? `「${question.reading}」を漢字で書こう`
      : `「${question.prompt}」を漢字で書こう`,
    displayText: question.prompt,
    reading: question.reading,
    answer: question.answer,
    targetText,
    targetKanji: question.targetKanji,
    sentence: isSentence ? question.prompt : "",
    completedSentence: isSentence && question.prompt.includes(targetText)
      ? question.prompt.replace(targetText, question.answer)
      : "",
    kanji: baseKanji || {
      id: question.id,
      kanji: question.targetKanji.join(""),
      grade: question.grade,
      readings: [question.reading],
      examples: question.sentence ? [question.sentence] : [question.prompt]
    }
  };
}

function findKanjiDataForQuestion(question) {
  const targets = Array.isArray(question.targetKanji) ? question.targetKanji : [];
  return kanjiData.find((item) => targets.includes(item.kanji)) || null;
}

function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function interleaveQueues(firstQueue, secondQueue) {
  const result = [];
  const maxLength = Math.max(firstQueue.length, secondQueue.length);
  for (let index = 0; index < maxLength; index += 1) {
    if (firstQueue[index]) result.push(firstQueue[index]);
    if (secondQueue[index]) result.push(secondQueue[index]);
  }
  return result;
}

function uniquePracticeQueue(queue) {
  const seenIds = new Set();
  return queue.filter((item) => {
    const itemId = getPracticeQueueItemId(item);
    if (!itemId || seenIds.has(itemId)) return false;
    seenIds.add(itemId);
    return true;
  });
}

function getPracticeQueueItemId(item) {
  return item?.question?.id || item?.question?.sourceId || "";
}

function createEmptyPracticeModeResults() {
  return {
    read: { answeredCount: 0, correctCount: 0, wrongCount: 0 },
    write: { answeredCount: 0, correctCount: 0, wrongCount: 0 },
    review: { answeredCount: 0, correctCount: 0, wrongCount: 0 }
  };
}

function getPracticeResultModeKey(mode) {
  if (mode === READING_PRACTICE_MODE) return "read";
  if (mode === WRITING_PRACTICE_MODE) return "write";
  if (mode === "review") return "review";
  return "read";
}

function getNextReviewQuestion(excludeId, profileId, questionEnabledSettings) {
  const reviewKanji = getKanjiWrongItems(profileId)
    .map((item) => getKanjiById(item.id) || (item.kanji ? { ...item, readings: item.readings || [] } : null))
    .filter(Boolean);
  const targetKanji = reviewKanji.map((item) => item.kanji).filter(Boolean);
  if (!targetKanji.length) return null;

  const sourceQuestions = filterEnabledQuestions(getKanjiQuestions({ targetKanji }), questionEnabledSettings, profileId)
    .filter((item) => item.mode === DATA_QUESTION_MODES.read || item.mode === DATA_QUESTION_MODES.write);
  const questionPool = sourceQuestions.filter((item) => item.id !== excludeId);
  const sourceQuestion = shuffle(questionPool.length ? questionPool : sourceQuestions)[0];
  if (!sourceQuestion) return null;

  const mode = sourceQuestion.mode === DATA_QUESTION_MODES.write ? WRITING_PRACTICE_MODE : READING_PRACTICE_MODE;
  return {
    ...(mode === WRITING_PRACTICE_MODE
      ? createWritingPracticeQuestion(sourceQuestion)
      : createReadingPracticeQuestion(sourceQuestion)),
    isReview: true
  };
}

function ReadingTypePanel({ selectedType, onChange }) {
  return (
    <section className="reading-type-panel" aria-label="読み問題の種類">
      <div>
        <p className="eyebrow">読み問題の種類</p>
        <strong>{readingTypeLabel(selectedType)}</strong>
      </div>
      <div className="setting-group">
        {readingTypeOptions.map((item) => (
          <button
            className={item.id === selectedType ? "active" : ""}
            data-type-id={item.id}
            key={item.id}
            onClick={() => onChange(item.id)}
            type="button"
          >
            {item.label}
          </button>
        ))}
      </div>
    </section>
  );
}

function WritingTypePanel({ selectedType, onChange }) {
  return (
    <section className="writing-type-panel" aria-label="書き問題の種類">
      <div>
        <p className="eyebrow">書き問題の種類</p>
        <strong>{writingTypeLabel(selectedType)}</strong>
      </div>
      <div className="setting-group">
        {writingTypeOptions.map((item) => (
          <button
            className={item.id === selectedType ? "active" : ""}
            data-type-id={item.id}
            key={item.id}
            onClick={() => onChange(item.id)}
            type="button"
          >
            {item.label}
          </button>
        ))}
      </div>
    </section>
  );
}

function PracticeSetPanel({ activeRange, message, onChange, onStart, settings, wrongCount }) {
  return (
    <section className="practice-set-panel">
      <div className="practice-set-heading">
        <div>
          <p className="eyebrow">なにをれんしゅうする？</p>
          <h2>今日のれんしゅう</h2>
          <p>{activeRange.label}から、{settings.questionCount}問やります。</p>
        </div>
        <button type="button" onClick={onStart}>スタート</button>
      </div>
      <div className="practice-set-options" aria-label="練習セットの種類">
        {practiceSetOptions.map((option) => (
          <button
            className={settings.practiceSet === option.id ? "active" : ""}
            key={option.id}
            onClick={() => onChange({ practiceSet: option.id })}
            type="button"
          >
            <strong>{option.label}</strong>
            <span>{option.description}</span>
            {option.id === PRACTICE_SET_MODES.review && <small>苦手 {wrongCount}字</small>}
          </button>
        ))}
      </div>
      <div className="practice-count-options" aria-label="問題数">
        <span>なんもんやる？</span>
        {practiceQuestionCountOptions.map((count) => (
          <button
            className={settings.questionCount === count ? "active" : ""}
            key={count}
            onClick={() => onChange({ questionCount: count })}
            type="button"
          >
            {count}問
          </button>
        ))}
      </div>
      {message && <p className="practice-set-message">{message}</p>}
    </section>
  );
}

function PracticeResultPanel({ onBack, onRetry, session }) {
  const accuracy = session.answeredCount > 0
    ? Math.round((session.correctCount / session.answeredCount) * 100)
    : 0;
  const modeResults = {
    ...createEmptyPracticeModeResults(),
    ...(session.modeResults || {})
  };
  const visibleModeResults = [
    { key: "read", label: "読み", result: modeResults.read },
    { key: "write", label: "書き", result: modeResults.write },
    { key: "review", label: "苦手", result: modeResults.review }
  ].filter((item) => item.result.answeredCount > 0);
  return (
    <section className="practice-result-panel">
      <p className="eyebrow">練習結果</p>
      <h1>れんしゅう おわり！</h1>
      <div className="practice-result-grid">
        <div>
          <span>解いた問題</span>
          <strong>{session.answeredCount}問</strong>
        </div>
        <div>
          <span>正解</span>
          <strong>{session.correctCount}問</strong>
        </div>
        <div>
          <span>正解率</span>
          <strong>{accuracy}%</strong>
        </div>
      </div>
      <p>{session.queue.length}問中 {session.correctCount}問できました。</p>
      {visibleModeResults.length > 1 && (
        <div className="practice-result-breakdown" aria-label="読み書き別の結果">
          {visibleModeResults.map((item) => (
            <div key={item.key}>
              <span>{item.label}</span>
              <strong>{item.result.answeredCount}問中 {item.result.correctCount}問</strong>
            </div>
          ))}
        </div>
      )}
      <div className="practice-result-actions">
        <button type="button" onClick={onRetry}>もう一回</button>
        <button className="ghost-button" type="button" onClick={onBack}>ホームにもどる</button>
      </div>
    </section>
  );
}

function CustomQuestionPanel({
  currentProfile,
  customQuestions,
  enabledSettings,
  message,
  onBulkToggleEnabled,
  onDelete,
  onSave,
  onToggleEnabled,
  onUpdate,
  questions
}) {
  const [form, setForm] = useState(customQuestionInitialForm);
  const [editingQuestionId, setEditingQuestionId] = useState("");
  const [adminTab, setAdminTab] = useState("create");
  const isReadMode = form.mode === DATA_QUESTION_MODES.read;

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const updateChoice = (index, value) => {
    setForm((current) => ({
      ...current,
      choices: current.choices.map((choice, choiceIndex) => (choiceIndex === index ? value : choice))
    }));
  };

  const submitForm = (event) => {
    event.preventDefault();
    const saved = editingQuestionId ? onUpdate(editingQuestionId, form) : onSave(form);
    if (saved) {
      setEditingQuestionId("");
      setForm({
        ...customQuestionInitialForm,
        grade: form.grade,
        mode: form.mode,
        type: form.type
      });
    }
  };

  const startEditing = (question) => {
    setEditingQuestionId(question.id);
    setForm({
      grade: String(question.grade || "1"),
      mode: question.mode || DATA_QUESTION_MODES.read,
      type: question.type || DATA_QUESTION_TYPES.single,
      prompt: question.prompt || "",
      answer: question.answer || "",
      targetKanji: Array.isArray(question.targetKanji) ? question.targetKanji.join(",") : "",
      choices: Array.isArray(question.choices)
        ? [...question.choices, "", "", "", ""].slice(0, 4)
        : ["", "", "", ""],
      sentence: question.sentence || "",
      memo: question.memo || ""
    });
  };

  const cancelEditing = () => {
    setEditingQuestionId("");
    setForm(customQuestionInitialForm);
  };

  return (
    <section className="custom-question-panel" aria-label="おうちの人用">
      <div className="custom-question-panel-heading">
        <div>
          <strong>おうちの人用</strong>
          <small>追加問題 {customQuestions.length}問</small>
        </div>
      </div>
      <div className="admin-tab-buttons" role="tablist" aria-label="おうちの人用メニュー">
        <button className={adminTab === "create" ? "active" : ""} type="button" onClick={() => setAdminTab("create")}>
          問題をつくる
        </button>
        <button className={adminTab === "pool" ? "active" : ""} type="button" onClick={() => setAdminTab("pool")}>
          出題する問題をえらぶ
        </button>
      </div>

      {adminTab === "create" && (
        <>
          <form className="custom-question-form" onSubmit={submitForm}>
            <div className="custom-form-grid">
              <label>
                学年
                <select value={form.grade} onChange={(event) => updateField("grade", event.target.value)}>
                  <option value="1">小1</option>
                  <option value="2">小2</option>
                  <option value="3">小3</option>
                </select>
              </label>
              <label>
                モード
                <select value={form.mode} onChange={(event) => updateField("mode", event.target.value)}>
                  <option value={DATA_QUESTION_MODES.read}>読み</option>
                  <option value={DATA_QUESTION_MODES.write}>書き</option>
                </select>
              </label>
              <label>
                種類
                <select value={form.type} onChange={(event) => updateField("type", event.target.value)}>
                  <option value={DATA_QUESTION_TYPES.single}>1文字</option>
                  <option value={DATA_QUESTION_TYPES.okurigana}>送り仮名</option>
                  <option value={DATA_QUESTION_TYPES.word}>熟語</option>
                  <option value={DATA_QUESTION_TYPES.readingDiff}>読み分け</option>
                  <option value={DATA_QUESTION_TYPES.sentence}>文中</option>
                </select>
              </label>
              <label>
                問題表示
                <input
                  value={form.prompt}
                  onChange={(event) => updateField("prompt", event.target.value)}
                  placeholder={isReadMode ? "例: 読書" : "例: どくしょ"}
                />
              </label>
              <label>
                正答
                <input
                  value={form.answer}
                  onChange={(event) => updateField("answer", event.target.value)}
                  placeholder={isReadMode ? "例: どくしょ" : "例: 読書"}
                />
              </label>
              <label>
                対象漢字
                <input
                  value={form.targetKanji}
                  onChange={(event) => updateField("targetKanji", event.target.value)}
                  placeholder="例: 読 / 学,校"
                />
              </label>
              <label className="wide-field">
                例文
                <input
                  value={form.sentence}
                  onChange={(event) => updateField("sentence", event.target.value)}
                  placeholder="任意: 本を読む"
                />
              </label>
              <label className="wide-field">
                メモ
                <input
                  value={form.memo}
                  onChange={(event) => updateField("memo", event.target.value)}
                  placeholder="任意: 家庭用ドリル p.12"
                />
              </label>
            </div>

            {isReadMode && (
              <fieldset className="custom-choice-fields">
                <legend>読み問題の選択肢</legend>
                {form.choices.map((choice, index) => (
                  <label key={`choice-${index}`}>
                    選択肢{index + 1}
                    <input value={choice} onChange={(event) => updateChoice(index, event.target.value)} />
                  </label>
                ))}
              </fieldset>
            )}

            {message && <p className={`custom-question-message ${message.type}`}>{message.text}</p>}

            <div className="custom-form-actions">
              <button type="submit">{editingQuestionId ? "編集を保存" : "追加問題を保存"}</button>
              {editingQuestionId && (
                <button className="ghost-button" type="button" onClick={cancelEditing}>
                  編集をやめる
                </button>
              )}
            </div>
          </form>

          <div className="custom-question-list">
            <h3>追加した問題</h3>
            {customQuestions.length === 0 ? (
              <p>まだ追加問題はありません。</p>
            ) : (
              <ul>
                {customQuestions.map((question) => (
                  <li key={question.id}>
                    <div>
                      <strong>{question.prompt}</strong>
                      <span>
                        {question.grade}年 / {question.mode === DATA_QUESTION_MODES.read ? "読み" : "書き"} / {questionTypeLabel(question.type)}
                      </span>
                      <small>正答: {question.answer} / 対象: {question.targetKanji.join(", ")}</small>
                    </div>
                    <div className="custom-question-actions">
                      <button className="ghost-button" type="button" onClick={() => startEditing(question)}>
                        編集
                      </button>
                      <button className="ghost-button" type="button" onClick={() => onDelete(question.id)}>
                        削除
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}

      {adminTab === "pool" && (
        <QuestionPoolManagementPanel
          currentProfile={currentProfile}
          enabledSettings={enabledSettings}
          onBulkToggleEnabled={onBulkToggleEnabled}
          onDeleteCustom={onDelete}
          onEditCustom={(question) => {
            startEditing(question);
            setAdminTab("create");
          }}
          onToggleEnabled={onToggleEnabled}
          questions={questions}
        />
      )}
    </section>
  );
}

function QuestionPoolManagementPanel({
  currentProfile,
  enabledSettings,
  onBulkToggleEnabled,
  onDeleteCustom,
  onEditCustom,
  onToggleEnabled,
  questions
}) {
  const [filters, setFilters] = useState({
    query: "",
    grade: "all",
    mode: "all",
    type: "all",
    enabled: "all",
    source: "all"
  });
  const [visibleLimit, setVisibleLimit] = useState(QUESTION_POOL_PAGE_SIZE);

  const updateFilter = (field, value) => {
    setFilters((current) => ({ ...current, [field]: value }));
  };

  useEffect(() => {
    setVisibleLimit(QUESTION_POOL_PAGE_SIZE);
  }, [filters]);

  const filteredQuestions = useMemo(() => {
    const query = filters.query.trim().toLowerCase();
    return questions.filter((question) => {
      const enabled = isQuestionEnabled(enabledSettings, currentProfile.id, question.id);
      const source = question.source === "custom" ? "custom" : "fixed";
      if (filters.grade !== "all" && String(question.grade) !== filters.grade) return false;
      if (filters.mode !== "all" && question.mode !== filters.mode) return false;
      if (filters.type !== "all" && question.type !== filters.type) return false;
      if (filters.enabled === "on" && !enabled) return false;
      if (filters.enabled === "off" && enabled) return false;
      if (filters.source !== "all" && source !== filters.source) return false;
      if (!query) return true;
      return [
        question.id,
        question.prompt,
        question.answer,
        question.sentence,
        ...(question.targetKanji || [])
      ].some((value) => String(value || "").toLowerCase().includes(query));
    });
  }, [currentProfile.id, enabledSettings, filters, questions]);

  const enabledCount = questions.filter((question) => isQuestionEnabled(enabledSettings, currentProfile.id, question.id)).length;
  const visibleEnabledCount = filteredQuestions.filter((question) => isQuestionEnabled(enabledSettings, currentProfile.id, question.id)).length;
  const visibleQuestionIds = filteredQuestions.map((question) => question.id);
  const visibleQuestions = filteredQuestions.slice(0, visibleLimit);
  const remainingQuestionCount = Math.max(filteredQuestions.length - visibleQuestions.length, 0);

  return (
    <section className="question-pool-panel">
      <div className="question-pool-heading">
        <div>
          <p className="eyebrow">出題する問題を選ぶ</p>
          <h3>{currentProfile.name}: 出題ON {enabledCount}問 / 全{questions.length}問</h3>
          <p>表示中: {visibleEnabledCount}問ON / {filteredQuestions.length}問</p>
          <p>一覧表示: {visibleQuestions.length}問 / {filteredQuestions.length}問</p>
        </div>
        <div className="question-pool-bulk-actions">
          <button type="button" onClick={() => onBulkToggleEnabled(currentProfile.id, visibleQuestionIds, true)} disabled={!visibleQuestionIds.length}>
            条件に合う問題をすべてON
          </button>
          <button className="ghost-button" type="button" onClick={() => onBulkToggleEnabled(currentProfile.id, visibleQuestionIds, false)} disabled={!visibleQuestionIds.length}>
            条件に合う問題をすべてOFF
          </button>
        </div>
      </div>

      <div className="question-pool-filters">
        <label>
          検索
          <input
            value={filters.query}
            onChange={(event) => updateFilter("query", event.target.value)}
            placeholder="山 / 学校 / custom / g1"
          />
        </label>
        <label>
          学年
          <select value={filters.grade} onChange={(event) => updateFilter("grade", event.target.value)}>
            <option value="all">全部</option>
            <option value="1">小1</option>
            <option value="2">小2</option>
            <option value="3">小3</option>
          </select>
        </label>
        <label>
          モード
          <select value={filters.mode} onChange={(event) => updateFilter("mode", event.target.value)}>
            <option value="all">全部</option>
            <option value={DATA_QUESTION_MODES.read}>読み</option>
            <option value={DATA_QUESTION_MODES.write}>書き</option>
          </select>
        </label>
        <label>
          タイプ
          <select value={filters.type} onChange={(event) => updateFilter("type", event.target.value)}>
            <option value="all">全部</option>
            <option value={DATA_QUESTION_TYPES.single}>1文字</option>
            <option value={DATA_QUESTION_TYPES.okurigana}>送り仮名</option>
            <option value={DATA_QUESTION_TYPES.word}>熟語</option>
            <option value={DATA_QUESTION_TYPES.readingDiff}>読み分け</option>
            <option value={DATA_QUESTION_TYPES.sentence}>文中</option>
          </select>
        </label>
        <label>
          出題
          <select value={filters.enabled} onChange={(event) => updateFilter("enabled", event.target.value)}>
            <option value="all">全部</option>
            <option value="on">ON</option>
            <option value="off">OFF</option>
          </select>
        </label>
        <label>
          種類
          <select value={filters.source} onChange={(event) => updateFilter("source", event.target.value)}>
            <option value="all">全部</option>
            <option value="fixed">固定</option>
            <option value="custom">追加</option>
          </select>
        </label>
      </div>

      <div className="question-pool-list">
        {filteredQuestions.length === 0 ? (
          <p>この条件の問題はありません。</p>
        ) : (
          visibleQuestions.map((question) => {
            const enabled = isQuestionEnabled(enabledSettings, currentProfile.id, question.id);
            const isCustom = question.source === "custom";
            return (
              <div className={`question-pool-row ${enabled ? "" : "disabled"}`} key={question.id}>
                <label className="question-enabled-check">
                  <input
                    checked={enabled}
                    onChange={(event) => onToggleEnabled(currentProfile.id, question.id, event.target.checked)}
                    type="checkbox"
                  />
                  <span>{enabled ? "ON" : "OFF"}</span>
                </label>
                <div className="question-pool-main">
                  <strong>{question.prompt} → {question.answer}</strong>
                  <span>
                    小{question.grade} / {question.mode === DATA_QUESTION_MODES.read ? "読み" : "書き"} / {questionTypeLabel(question.type)} / {isCustom ? "追加" : "固定"}
                  </span>
                  <small>{question.id} / 対象: {(question.targetKanji || []).join(", ") || "未設定"}</small>
                  {question.sentence && <small>文: {question.sentence}</small>}
                </div>
                {isCustom && (
                  <div className="question-pool-actions">
                    <button className="ghost-button" type="button" onClick={() => onEditCustom(question)}>
                      編集
                    </button>
                    <button className="ghost-button" type="button" onClick={() => onDeleteCustom(question.id)}>
                      削除
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
        {remainingQuestionCount > 0 && (
          <div className="question-pool-more">
            <button type="button" onClick={() => setVisibleLimit((current) => current + QUESTION_POOL_PAGE_SIZE)}>
              さらに表示（あと{remainingQuestionCount}問）
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function questionTypeLabel(type) {
  return [...readingTypeOptions, ...writingTypeOptions].find((item) => item.id === type)?.label || type;
}

function splitAnswerChars(answer) {
  return Array.from(String(answer || ""));
}

function getWritingHintText(answer, level) {
  const chars = splitAnswerChars(answer);
  if (!chars.length || level <= 0) return "";
  if (level === 1) {
    return `${chars.length}文字: ${chars.map(() => "□").join("")}`;
  }
  if (level === 2) {
    const visibleCount = Math.min(1, chars.length);
    return chars.map((char, index) => (index < visibleCount ? char : "□")).join("");
  }
  return chars.join("");
}

function WritingPracticePanel({
  answer,
  answerRevealed,
  feedback,
  hintLevel,
  hintPromptVisible,
  hintUsed,
  onClear,
  onHint,
  onReveal,
  onGrade,
  resetKey
}) {
  const hintText = getWritingHintText(answer, hintLevel);
  const showGuide = hintLevel >= 3 && !answerRevealed;
  const nextHintLabel = hintLevel >= 3 ? "ヒントはここまで" : `ヒント ${hintLevel + 1}`;

  return (
    <section className="writing-practice-panel" aria-label="書きモードの手書き欄">
      <div className="writing-practice-heading">
        <div>
          <p className="eyebrow">ここに書こう</p>
          <strong>マウス・タッチで答えを書く</strong>
        </div>
        <button className="ghost-button" type="button" onClick={onClear} disabled={Boolean(feedback)}>
          けす
        </button>
      </div>
      <div className="writing-hint-toolbar">
        <button type="button" onClick={onHint} disabled={answerRevealed || Boolean(feedback) || hintLevel >= 3}>
          {nextHintLabel}
        </button>
        <span>{hintUsed ? `ヒント${hintLevel}まで使用中` : "わからない時だけ使おう"}</span>
      </div>
      {hintPromptVisible && !answerRevealed && !feedback && (
        <p className="writing-hint-nudge">少しむずかしいかな？ヒントを見ても大丈夫です。</p>
      )}
      {hintLevel > 0 && !answerRevealed && (
        <div className={`writing-hint-card level-${hintLevel}`} aria-live="polite">
          <span>ヒント{hintLevel}</span>
          <strong>{hintText}</strong>
          {hintLevel >= 3 && <small>うすいガイドを見ながら、上からなぞってみよう。</small>}
        </div>
      )}
      <DrawingCanvas answerText={answer} guideText={showGuide ? answer : ""} resetKey={resetKey} />
      <div className="writing-answer-area">
        {answerRevealed ? (
          <div className="writing-answer-card" aria-live="polite">
            <span>正答</span>
            <strong>{answer}</strong>
          </div>
        ) : (
          <p>書けたら「答えを見る」を押して、自分で丸つけしよう。</p>
        )}
      </div>
      <div className="writing-actions">
        <button type="button" onClick={onReveal} disabled={answerRevealed || Boolean(feedback)}>
          答えを見る
        </button>
        <button type="button" className="self-grade-ok" onClick={() => onGrade(true)} disabled={!answerRevealed || Boolean(feedback)}>
          ○ できた
        </button>
        <button type="button" className="self-grade-try" onClick={() => onGrade(false)} disabled={!answerRevealed || Boolean(feedback)}>
          × もう一回
        </button>
      </div>
    </section>
  );
}

function DrawingCanvas({ answerText, guideText, resetKey }) {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const activePointerIdRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(320, rect.width || 1080);
      const height = Math.max(260, rect.height || 420);
      const pixelRatio = window.devicePixelRatio || 1;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      const context = canvas.getContext("2d");
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      drawWritingBoard(context, width, height, answerText);
    };

    resizeCanvas();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resizeCanvas) : null;
    observer?.observe(canvas);
    lastPointRef.current = null;
    activePointerIdRef.current = null;
    drawingRef.current = false;
    return () => observer?.disconnect();
  }, [answerText, resetKey]);

  const getPoint = (event) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    return {
      x: Math.min(Math.max(x, 0), rect.width),
      y: Math.min(Math.max(y, 0), rect.height)
    };
  };

  const startDrawing = (event) => {
    event.preventDefault();
    if (activePointerIdRef.current !== null) return;
    activePointerIdRef.current = event.pointerId;
    drawingRef.current = true;
    const point = getPoint(event);
    lastPointRef.current = point;
    try {
      event.currentTarget.setPointerCapture?.(event.pointerId);
    } catch {
      // Some browsers can reject capture for interrupted touch sequences.
    }
    drawCanvasDot(canvasRef.current, point);
  };

  const draw = (event) => {
    if (!drawingRef.current || activePointerIdRef.current !== event.pointerId) return;
    event.preventDefault();
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    const nativeEvents = event.nativeEvent?.getCoalescedEvents?.() || [event];
    nativeEvents.forEach((pointerEvent) => {
      const nextPoint = getPoint(pointerEvent);
      const lastPoint = lastPointRef.current || nextPoint;
      drawCanvasSegment(context, lastPoint, nextPoint);
      lastPointRef.current = nextPoint;
    });
  };

  const stopDrawing = (event) => {
    if (!drawingRef.current || activePointerIdRef.current !== event.pointerId) return;
    drawingRef.current = false;
    lastPointRef.current = null;
    activePointerIdRef.current = null;
    try {
      event.currentTarget.releasePointerCapture?.(event.pointerId);
    } catch {
      // Pointer capture may already be released after cancel/leave.
    }
  };

  const handlePointerLeave = (event) => {
    if (activePointerIdRef.current !== event.pointerId) return;
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) return;
    stopDrawing(event);
  };

  return (
    <div className="writing-canvas-wrap">
      {guideText && <div className="writing-canvas-guide" aria-hidden="true">{guideText}</div>}
      <canvas
        aria-label="手書きキャンバス"
        className="writing-canvas"
        height="420"
        onPointerCancel={stopDrawing}
        onPointerDown={startDrawing}
        onPointerLeave={handlePointerLeave}
        onLostPointerCapture={stopDrawing}
        onPointerMove={draw}
        onPointerUp={stopDrawing}
        ref={canvasRef}
        width="1080"
      />
    </div>
  );
}

function drawWritingBoard(context, width, height, answerText) {
  context.clearRect(0, 0, width, height);
  context.fillStyle = "#fffdf8";
  context.fillRect(0, 0, width, height);
  const answerLength = Math.max(1, Array.from(String(answerText || "")).length);
  const columns = Math.min(Math.max(answerLength, 1), 4);
  const rows = Math.ceil(answerLength / columns);
  const cellWidth = width / columns;
  const cellHeight = height / rows;

  context.strokeStyle = "#dbe8ee";
  context.lineWidth = 2;
  for (let index = 1; index < columns; index += 1) {
    const x = cellWidth * index;
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, height);
    context.stroke();
  }
  for (let index = 1; index < rows; index += 1) {
    const y = cellHeight * index;
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(width, y);
    context.stroke();
  }

  context.strokeStyle = "#edf4f7";
  context.lineWidth = 1;
  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const x = column * cellWidth;
      const y = row * cellHeight;
      context.beginPath();
      context.moveTo(x + cellWidth / 2, y + 10);
      context.lineTo(x + cellWidth / 2, y + cellHeight - 10);
      context.stroke();
      context.beginPath();
      context.moveTo(x + 10, y + cellHeight / 2);
      context.lineTo(x + cellWidth - 10, y + cellHeight / 2);
      context.stroke();
    }
  }

  context.strokeStyle = "#f2c454";
  context.lineWidth = 3;
  context.strokeRect(2, 2, width - 4, height - 4);
}

function drawCanvasDot(canvas, point) {
  if (!canvas || !point) return;
  const context = canvas.getContext("2d");
  context.fillStyle = "#1f3138";
  context.beginPath();
  context.arc(point.x, point.y, 6, 0, Math.PI * 2);
  context.fill();
}

function drawCanvasSegment(context, fromPoint, toPoint) {
  if (!context || !fromPoint || !toPoint) return;
  context.strokeStyle = "#1f3138";
  context.lineWidth = 12;
  context.lineCap = "round";
  context.lineJoin = "round";
  context.beginPath();
  context.moveTo(fromPoint.x, fromPoint.y);
  context.lineTo(toPoint.x, toPoint.y);
  context.stroke();
}

function LearningSettingsPanel({ settings, selectedRangeId, onChange }) {
  const range = getGradeRangeById(selectedRangeId || settings.gradeRange);
  const orderMode = getOrderModeById(settings.orderMode);
  return (
    <section className="learning-settings-panel" aria-label="出題設定">
      <div>
        <p className="eyebrow">出題設定</p>
        <strong>{range.label} / {orderMode.label}</strong>
      </div>
      <div className="setting-group" aria-label="出題範囲">
        {KANJI_GRADE_RANGES.map((item) => (
          <button
            className={item.id === range.id ? "active" : ""}
            key={item.id}
            onClick={() => onChange({ gradeRange: item.id })}
            type="button"
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="setting-group" aria-label="出題順">
        {KANJI_ORDER_MODES.map((item) => (
          <button
            className={item.id === orderMode.id ? "active" : ""}
            key={item.id}
            onClick={() => onChange({ orderMode: item.id })}
            type="button"
          >
            {item.label}
          </button>
        ))}
      </div>
    </section>
  );
}

function MonthlyCalendarPanel({
  currentProfile,
  monthKey,
  monthlyProgress,
  selectedDate,
  onSelectDate,
  onPreviousMonth,
  onNextMonth,
  onCurrentMonth
}) {
  const [year, month] = monthKey.split("-").map(Number);
  const firstDay = new Date(year, month - 1, 1);
  const daysInMonth = new Date(year, month, 0).getDate();
  const leadingBlanks = firstDay.getDay();
  const todayKey = getTodayKey();
  const cells = [
    ...Array.from({ length: leadingBlanks }, (_, index) => ({ type: "blank", id: `blank-${index}` })),
    ...Array.from({ length: daysInMonth }, (_, index) => {
      const day = index + 1;
      const dateKey = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      return {
        type: "day",
        id: dateKey,
        day,
        record: monthlyProgress[dateKey] || null
      };
    })
  ];

  return (
    <section className="monthly-calendar-panel" aria-label={`${currentProfile.name}の月間練習記録`}>
      <div className="calendar-heading">
        <div>
          <p className="eyebrow">今月の記録</p>
          <h2>{currentProfile.name} / {year}年{month}月</h2>
        </div>
        <div className="calendar-controls">
          <button type="button" onClick={onPreviousMonth}>前の月</button>
          <button type="button" onClick={onCurrentMonth}>今月</button>
          <button type="button" onClick={onNextMonth}>次の月</button>
        </div>
      </div>
      <div className="calendar-grid" role="grid" aria-label="月カレンダー">
        {["日", "月", "火", "水", "木", "金", "土"].map((weekday) => (
          <div className="calendar-weekday" key={weekday} role="columnheader">{weekday}</div>
        ))}
        {cells.map((cell) => {
          if (cell.type === "blank") {
            return <div className="calendar-day empty" key={cell.id} role="gridcell" aria-hidden="true" />;
          }
          const record = cell.record || {};
          const answeredCount = Number(record.answeredCount || 0);
          const correctCount = Number(record.correctCount || 0);
          const stampCount = Number(record.stampCount || 0);
          return (
            <button
              className={`calendar-day ${cell.id === todayKey ? "today" : ""} ${cell.id === selectedDate ? "selected" : ""} ${answeredCount > 0 ? "has-record" : ""}`}
              key={cell.id}
              role="gridcell"
              type="button"
              aria-pressed={cell.id === selectedDate}
              aria-label={`${cell.day}日 ${answeredCount}問 ${correctCount}正解 スタンプ${stampCount}こ`}
              onClick={() => onSelectDate(cell.id)}
            >
              <strong>{cell.day}</strong>
              {answeredCount > 0 && (
                <span>
                  {answeredCount}問<br />
                  {correctCount}正解<br />
                  ★{stampCount}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <CalendarDayDetail dateKey={selectedDate} record={monthlyProgress[selectedDate]} />
    </section>
  );
}

function CalendarDayDetail({ dateKey, record }) {
  const [year, month, day] = dateKey.split("-").map(Number);
  const answeredCount = Number(record?.answeredCount || 0);
  const correctCount = Number(record?.correctCount || 0);
  const stampCount = Number(record?.stampCount || 0);
  const accuracy = answeredCount > 0 ? `${Math.round((correctCount / answeredCount) * 100)}%` : "-";
  const earnedStampIds = Array.isArray(record?.earnedStamps) ? record.earnedStamps : [];
  const stampText = earnedStampIds.length > 0
    ? earnedStampIds.map((stampId) => KANJI_STAMP_LABELS[stampId] || stampId).join("、")
    : stampCount > 0
      ? `${stampCount}個`
      : "なし";

  return (
    <section className="calendar-detail" aria-label="選んだ日の記録">
      <h3>{month}月{day}日の記録</h3>
      {answeredCount > 0 ? (
        <dl>
          <div>
            <dt>解いた問題</dt>
            <dd>{answeredCount}問</dd>
          </div>
          <div>
            <dt>正解</dt>
            <dd>{correctCount}問</dd>
          </div>
          <div>
            <dt>正解率</dt>
            <dd>{accuracy}</dd>
          </div>
          <div>
            <dt>スタンプ</dt>
            <dd>{stampText}</dd>
          </div>
        </dl>
      ) : (
        <p>この日はまだ練習していません</p>
      )}
      <small>{year}年{month}月{day}日</small>
    </section>
  );
}

function ProfilePanel({ currentProfile, onProfileChange, todayProgress, stamps, wrongCount }) {
  return (
    <section className="profile-panel" aria-label="プロフィール切り替え">
      <div>
        <p className="eyebrow">つかう人</p>
        <strong>{currentProfile.name}</strong>
      </div>
      <div className="profile-buttons">
        {KANJI_PROFILES.map((profile) => (
          <button
            className={profile.id === currentProfile.id ? "active" : ""}
            key={profile.id}
            onClick={() => onProfileChange(profile.id)}
            type="button"
          >
            {profile.name}
          </button>
        ))}
      </div>
      <div className="profile-stats" aria-label="今日の記録とスタンプ">
        <span>今日 {todayProgress.answeredCount || 0}問</span>
        <span>正解 {todayProgress.correctCount || 0}問</span>
        <span>苦手 {wrongCount}字</span>
        <span>スタンプ {stamps.length}こ</span>
      </div>
    </section>
  );
}

function SentenceText({ sentence, targetText }) {
  const index = sentence.indexOf(targetText);
  if (index === -1) return <p>{sentence}</p>;
  const before = sentence.slice(0, index);
  const after = sentence.slice(index + targetText.length);
  return (
    <p>
      {before}
      <mark>{targetText}</mark>
      {after}
    </p>
  );
}
