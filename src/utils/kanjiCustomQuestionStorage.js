export const KANJI_CUSTOM_QUESTIONS_KEY = "kanji_custom_questions_v1";

const VALID_GRADES = [1, 2, 3];
const VALID_MODES = ["read", "write"];
const VALID_TYPES = ["single", "okurigana", "word", "readingDiff", "sentence"];

export function getCustomKanjiQuestions() {
  if (typeof localStorage === "undefined") return [];
  try {
    const parsed = JSON.parse(localStorage.getItem(KANJI_CUSTOM_QUESTIONS_KEY) || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.map(normalizeStoredQuestion).filter(Boolean);
  } catch {
    return [];
  }
}

export function saveCustomKanjiQuestions(questions) {
  const safeQuestions = Array.isArray(questions)
    ? questions.map(normalizeStoredQuestion).filter(Boolean)
    : [];
  if (typeof localStorage !== "undefined") {
    try {
      localStorage.setItem(KANJI_CUSTOM_QUESTIONS_KEY, JSON.stringify(safeQuestions));
    } catch {
      // Storage can fail in private mode or when quota is full.
    }
  }
  return safeQuestions;
}

export function createCustomKanjiQuestion(form, existingIds = []) {
  const normalized = normalizeFormQuestion(form);
  const errors = validateCustomKanjiQuestion(normalized, existingIds);
  if (errors.length) {
    return { ok: false, errors, question: null };
  }
  return {
    ok: true,
    errors: [],
    question: {
      ...normalized,
      id: createCustomQuestionId(existingIds),
      source: "custom",
      createdAt: new Date().toISOString()
    }
  };
}

export function addCustomKanjiQuestion(form, existingIds = []) {
  const current = getCustomKanjiQuestions();
  const result = createCustomKanjiQuestion(form, [
    ...existingIds,
    ...current.map((question) => question.id)
  ]);
  if (!result.ok) return { ...result, questions: current };
  const questions = saveCustomKanjiQuestions([...current, result.question]);
  return { ...result, questions };
}

export function deleteCustomKanjiQuestion(questionId) {
  const current = getCustomKanjiQuestions();
  const questions = saveCustomKanjiQuestions(current.filter((question) => question.id !== questionId));
  return questions;
}

export function updateCustomKanjiQuestion(questionId, form) {
  const current = getCustomKanjiQuestions();
  const target = current.find((question) => question.id === questionId);
  if (!target) {
    return { ok: false, errors: ["編集する追加問題が見つかりません。"], question: null, questions: current };
  }

  const normalized = normalizeFormQuestion(form);
  const errors = validateCustomKanjiQuestion(normalized, []);
  if (errors.length) {
    return { ok: false, errors, question: null, questions: current };
  }

  const updatedQuestion = {
    ...normalized,
    id: target.id,
    source: "custom",
    createdAt: target.createdAt,
    updatedAt: new Date().toISOString()
  };
  const questions = saveCustomKanjiQuestions(current.map((question) => (
    question.id === target.id ? updatedQuestion : question
  )));
  return { ok: true, errors: [], question: updatedQuestion, questions };
}

function normalizeStoredQuestion(question) {
  if (!question || typeof question !== "object") return null;
  const normalized = normalizeFormQuestion(question);
  if (!question.id || validateCustomKanjiQuestion(normalized, []).length) return null;
  return {
    ...normalized,
    id: String(question.id),
    source: "custom",
    createdAt: typeof question.createdAt === "string" ? question.createdAt : "",
    updatedAt: typeof question.updatedAt === "string" ? question.updatedAt : ""
  };
}

function normalizeFormQuestion(form) {
  const mode = String(form.mode || "").trim();
  const answer = String(form.answer || "").trim();
  const reading = String(form.reading || "").trim() || (mode === "read" ? answer : String(form.prompt || "").trim());
  const choices = Array.isArray(form.choices)
    ? form.choices.map((choice) => String(choice || "").trim()).filter(Boolean)
    : [];

  return {
    grade: Number(form.grade),
    mode,
    type: String(form.type || "").trim(),
    prompt: String(form.prompt || "").trim(),
    answer,
    reading,
    targetKanji: normalizeTargetKanji(form.targetKanji),
    choices: mode === "read" ? choices : undefined,
    sentence: String(form.sentence || "").trim(),
    memo: String(form.memo || "").trim(),
    source: "custom"
  };
}

function validateCustomKanjiQuestion(question, existingIds) {
  const errors = [];
  if (!VALID_GRADES.includes(Number(question.grade))) errors.push("学年を選んでください。");
  if (!VALID_MODES.includes(question.mode)) errors.push("モードを選んでください。");
  if (!VALID_TYPES.includes(question.type)) errors.push("種類を選んでください。");
  if (!question.prompt) errors.push("問題表示を入力してください。");
  if (!question.answer) errors.push("正答を入力してください。");
  if (!Array.isArray(question.targetKanji) || question.targetKanji.length === 0) {
    errors.push("対象漢字を入力してください。");
  }
  if (question.mode === "read") {
    if (!Array.isArray(question.choices) || question.choices.length !== 4) {
      errors.push("読み問題は選択肢を4つ入力してください。");
    } else if (!question.choices.includes(question.answer)) {
      errors.push("読み問題の選択肢には正答を含めてください。");
    }
  }
  const idSet = new Set(existingIds);
  if (question.id && idSet.has(question.id)) errors.push("id が重複しています。");
  return errors;
}

function normalizeTargetKanji(value) {
  if (Array.isArray(value)) {
    return value.map((item) => String(item || "").trim()).filter(Boolean);
  }
  return String(value || "")
    .split(/[,\s、，]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function createCustomQuestionId(existingIds) {
  const idSet = new Set(existingIds);
  let id = "";
  do {
    id = `custom_${new Date().toISOString().slice(0, 10).replaceAll("-", "")}_${Date.now().toString(36)}_${Math.random()
      .toString(36)
      .slice(2, 6)}`;
  } while (idSet.has(id));
  return id;
}
