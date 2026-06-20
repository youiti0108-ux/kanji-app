export const KANJI_PROFILES = [
  { id: "haruka", name: "はるか" },
  { id: "shiori", name: "しおり" },
  { id: "guest", name: "ゲスト" }
];

export const KANJI_CURRENT_PROFILE_KEY = "kanji_current_profile_v1";
export const KANJI_DAILY_PROGRESS_KEY = "kanji_daily_progress_v1";
export const KANJI_STAMPS_KEY = "kanji_stamps_v1";
export const KANJI_LEARNING_SETTINGS_KEY = "kanji_learning_settings_v1";
export const KANJI_MONTHLY_PROGRESS_KEY = "kanji_monthly_progress_v1";
export const KANJI_PRACTICE_SETTINGS_KEY = "kanji_practice_settings_v1";

export const KANJI_GRADE_RANGES = [
  { id: "grade1", label: "小1", grades: [1] },
  { id: "grade2", label: "小2", grades: [2] },
  { id: "grade3", label: "小3", grades: [3] },
  { id: "all", label: "小1〜小3", grades: [1, 2, 3] }
];

export const KANJI_ORDER_MODES = [
  { id: "random", label: "ランダム" },
  { id: "sequential", label: "順番" }
];

export const KANJI_STAMP_LABELS = {
  first_practice: "はじめの一歩",
  three_correct: "3問正解",
  ten_practice: "10問練習"
};

const DEFAULT_PROFILE_ID = "guest";

const defaultLearningSettings = {
  haruka: { gradeRange: "grade3", orderMode: "random", sequentialPositions: {} },
  shiori: { gradeRange: "grade1", orderMode: "random", sequentialPositions: {} },
  guest: { gradeRange: "all", orderMode: "random", sequentialPositions: {} }
};

const defaultPracticeSettings = {
  haruka: { practiceSet: "read", questionCount: 10 },
  shiori: { practiceSet: "write", questionCount: 5 },
  guest: { practiceSet: "mixed", questionCount: 10 }
};

const stampDefinitions = [
  { id: "first_practice", label: KANJI_STAMP_LABELS.first_practice, condition: (today) => today.answeredCount >= 1 },
  { id: "three_correct", label: KANJI_STAMP_LABELS.three_correct, condition: (today) => today.correctCount >= 3 },
  { id: "ten_practice", label: KANJI_STAMP_LABELS.ten_practice, condition: (today) => today.answeredCount >= 10 }
];

export const getSafeProfileId = (profileId) =>
  KANJI_PROFILES.some((profile) => profile.id === profileId) ? profileId : DEFAULT_PROFILE_ID;

export const getProfileById = (profileId) =>
  KANJI_PROFILES.find((profile) => profile.id === getSafeProfileId(profileId)) || KANJI_PROFILES[2];

export const getCurrentKanjiProfile = () => {
  if (typeof localStorage === "undefined") return getProfileById(DEFAULT_PROFILE_ID);
  try {
    return getProfileById(localStorage.getItem(KANJI_CURRENT_PROFILE_KEY));
  } catch {
    return getProfileById(DEFAULT_PROFILE_ID);
  }
};

export const saveCurrentKanjiProfile = (profileId) => {
  const safeProfileId = getSafeProfileId(profileId);
  if (typeof localStorage !== "undefined") {
    try {
      localStorage.setItem(KANJI_CURRENT_PROFILE_KEY, safeProfileId);
    } catch {
      // Storage can fail in private mode or when the quota is full.
    }
  }
  return getProfileById(safeProfileId);
};

export const getProfileScopedKey = (baseKey, profileId) => `${baseKey}_${getSafeProfileId(profileId)}`;

export const getGradeRangeById = (rangeId) =>
  KANJI_GRADE_RANGES.find((range) => range.id === rangeId) || KANJI_GRADE_RANGES[3];

export const getOrderModeById = (orderModeId) =>
  KANJI_ORDER_MODES.find((mode) => mode.id === orderModeId) || KANJI_ORDER_MODES[0];

export const readJson = (key, fallback) => {
  if (typeof localStorage === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
};

export const writeJson = (key, value) => {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can fail in private mode or when the quota is full.
  }
};

const getLearningSettingsMap = () => {
  const parsed = readJson(KANJI_LEARNING_SETTINGS_KEY, {});
  return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
};

export const getLearningSettings = (profileId) => {
  const safeProfileId = getSafeProfileId(profileId);
  const allSettings = getLearningSettingsMap();
  const defaults = defaultLearningSettings[safeProfileId] || defaultLearningSettings.guest;
  const saved = allSettings[safeProfileId] || {};
  return {
    ...defaults,
    ...saved,
    gradeRange: getGradeRangeById(saved.gradeRange || defaults.gradeRange).id,
    orderMode: getOrderModeById(saved.orderMode || defaults.orderMode).id,
    sequentialPositions:
      saved.sequentialPositions && typeof saved.sequentialPositions === "object" && !Array.isArray(saved.sequentialPositions)
        ? saved.sequentialPositions
        : defaults.sequentialPositions
  };
};

export const saveLearningSettings = (profileId, nextSettings) => {
  const safeProfileId = getSafeProfileId(profileId);
  const allSettings = getLearningSettingsMap();
  const current = getLearningSettings(safeProfileId);
  const merged = {
    ...current,
    ...nextSettings,
    gradeRange: getGradeRangeById(nextSettings.gradeRange || current.gradeRange).id,
    orderMode: getOrderModeById(nextSettings.orderMode || current.orderMode).id,
    sequentialPositions:
      nextSettings.sequentialPositions && typeof nextSettings.sequentialPositions === "object"
        ? nextSettings.sequentialPositions
        : current.sequentialPositions
  };
  allSettings[safeProfileId] = merged;
  writeJson(KANJI_LEARNING_SETTINGS_KEY, allSettings);
  return merged;
};

export const getSequentialPosition = (profileId, gradeRangeId) => {
  const settings = getLearningSettings(profileId);
  return Number(settings.sequentialPositions?.[getGradeRangeById(gradeRangeId).id] || 0);
};

export const saveSequentialPosition = (profileId, gradeRangeId, nextPosition) => {
  const settings = getLearningSettings(profileId);
  return saveLearningSettings(profileId, {
    ...settings,
    sequentialPositions: {
      ...settings.sequentialPositions,
      [getGradeRangeById(gradeRangeId).id]: Math.max(0, Number(nextPosition) || 0)
    }
  });
};

const getPracticeSettingsMap = () => {
  const parsed = readJson(KANJI_PRACTICE_SETTINGS_KEY, {});
  return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
};

export const getPracticeSettings = (profileId) => {
  const safeProfileId = getSafeProfileId(profileId);
  const allSettings = getPracticeSettingsMap();
  const defaults = defaultPracticeSettings[safeProfileId] || defaultPracticeSettings.guest;
  const saved = allSettings[safeProfileId] || {};
  return {
    practiceSet: ["read", "write", "mixed", "review"].includes(saved.practiceSet)
      ? saved.practiceSet
      : defaults.practiceSet,
    questionCount: [5, 10, 20].includes(Number(saved.questionCount))
      ? Number(saved.questionCount)
      : defaults.questionCount
  };
};

export const savePracticeSettings = (profileId, nextSettings) => {
  const safeProfileId = getSafeProfileId(profileId);
  const allSettings = getPracticeSettingsMap();
  const current = getPracticeSettings(safeProfileId);
  const merged = {
    ...current,
    ...nextSettings,
    practiceSet: ["read", "write", "mixed", "review"].includes(nextSettings.practiceSet)
      ? nextSettings.practiceSet
      : current.practiceSet,
    questionCount: [5, 10, 20].includes(Number(nextSettings.questionCount))
      ? Number(nextSettings.questionCount)
      : current.questionCount
  };
  allSettings[safeProfileId] = merged;
  writeJson(KANJI_PRACTICE_SETTINGS_KEY, allSettings);
  return merged;
};

export const getTodayKey = () => new Date().toISOString().slice(0, 10);

export const getDailyProgressMap = (profileId) => {
  const parsed = readJson(getProfileScopedKey(KANJI_DAILY_PROGRESS_KEY, profileId), {});
  return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
};

export const getTodayProgress = (profileId) => {
  const todayKey = getTodayKey();
  const map = getDailyProgressMap(profileId);
  return {
    date: todayKey,
    answeredCount: 0,
    correctCount: 0,
    wrongCount: 0,
    ...(map[todayKey] || {})
  };
};

export const getKanjiStamps = (profileId) => {
  const parsed = readJson(getProfileScopedKey(KANJI_STAMPS_KEY, profileId), []);
  return Array.isArray(parsed) ? parsed.filter((stamp) => stamp?.id && stamp?.label) : [];
};

const getAllMonthlyProgress = () => {
  const parsed = readJson(KANJI_MONTHLY_PROGRESS_KEY, {});
  return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
};

export const getMonthlyProgressMap = (profileId) => {
  const safeProfileId = getSafeProfileId(profileId);
  const allMonthlyProgress = getAllMonthlyProgress();
  const saved = allMonthlyProgress[safeProfileId];
  const monthlyMap = saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
  return {
    ...getDailyProgressMap(safeProfileId),
    ...monthlyMap
  };
};

const saveMonthlyProgressMap = (profileId, profileProgress) => {
  const safeProfileId = getSafeProfileId(profileId);
  const allMonthlyProgress = getAllMonthlyProgress();
  allMonthlyProgress[safeProfileId] =
    profileProgress && typeof profileProgress === "object" && !Array.isArray(profileProgress)
      ? profileProgress
      : {};
  writeJson(KANJI_MONTHLY_PROGRESS_KEY, allMonthlyProgress);
  return allMonthlyProgress[safeProfileId];
};

export const recordDailyPractice = ({ profileId, correct }) => {
  const safeProfileId = getSafeProfileId(profileId);
  const todayKey = getTodayKey();
  const dailyMap = getDailyProgressMap(safeProfileId);
  const current = {
    date: todayKey,
    answeredCount: 0,
    correctCount: 0,
    wrongCount: 0,
    ...(dailyMap[todayKey] || {})
  };
  const now = new Date().toISOString();
  const today = {
    ...current,
    answeredCount: Number(current.answeredCount || 0) + 1,
    correctCount: Number(current.correctCount || 0) + (correct ? 1 : 0),
    wrongCount: Number(current.wrongCount || 0) + (correct ? 0 : 1),
    updatedAt: now
  };

  const existingStamps = getKanjiStamps(safeProfileId);
  const existingIds = new Set(existingStamps.map((stamp) => stamp.id));
  const earnedStamps = stampDefinitions
    .filter((stamp) => !existingIds.has(stamp.id) && stamp.condition(today))
    .map((stamp) => ({ id: stamp.id, label: stamp.label, earnedAt: now }));
  const stamps = [...existingStamps, ...earnedStamps];
  writeJson(getProfileScopedKey(KANJI_STAMPS_KEY, safeProfileId), stamps);

  const earnedStampsToday = stamps.filter((stamp) => String(stamp.earnedAt || "").slice(0, 10) === todayKey);
  const todayWithStamps = {
    ...today,
    stampCount: earnedStampsToday.length,
    earnedStamps: earnedStampsToday.map((stamp) => stamp.id)
  };

  dailyMap[todayKey] = todayWithStamps;
  writeJson(getProfileScopedKey(KANJI_DAILY_PROGRESS_KEY, safeProfileId), dailyMap);

  const monthlyProgress = {
    ...getMonthlyProgressMap(safeProfileId),
    [todayKey]: todayWithStamps
  };
  saveMonthlyProgressMap(safeProfileId, monthlyProgress);

  return { today: todayWithStamps, stamps, monthlyProgress };
};
