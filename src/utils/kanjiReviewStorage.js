import { getCurrentKanjiProfile, getProfileScopedKey, readJson, writeJson } from "./kanjiProfileStorage";

export const KANJI_WRONG_ITEMS_KEY = "kanji_wrong_items_v1";

const resolveProfileId = (profileId) => profileId || getCurrentKanjiProfile().id;

const readWrongMap = (profileId) => {
  const scoped = readJson(getProfileScopedKey(KANJI_WRONG_ITEMS_KEY, resolveProfileId(profileId)), {});
  if (scoped && typeof scoped === "object" && !Array.isArray(scoped) && Object.keys(scoped).length) return scoped;

  const legacy = readJson(KANJI_WRONG_ITEMS_KEY, {});
  if (resolveProfileId(profileId) === "guest" && legacy && typeof legacy === "object" && !Array.isArray(legacy)) {
    return legacy;
  }
  return {};
};

const writeWrongMap = (map, profileId) => {
  writeJson(
    getProfileScopedKey(KANJI_WRONG_ITEMS_KEY, resolveProfileId(profileId)),
    map && typeof map === "object" ? map : {}
  );
};

export const getKanjiWrongItems = (profileId) => Object.values(readWrongMap(profileId)).filter((item) => item?.id && item?.kanji);

export const getKanjiWrongItemsByGrade = (grade, profileId) =>
  getKanjiWrongItems(profileId).filter((item) => Number(item.grade) === Number(grade));

export const recordKanjiWrong = (question, profileId) => {
  const kanji = question?.kanji;
  if (!kanji?.id) return [];

  const map = readWrongMap(profileId);
  const existing = map[kanji.id] || {};
  const now = new Date().toISOString();

  map[kanji.id] = {
    id: kanji.id,
    kanji: kanji.kanji,
    grade: kanji.grade,
    readings: kanji.readings,
    wrongCount: Number(existing.wrongCount || 0) + 1,
    correctInReviewCount: Number(existing.correctInReviewCount || 0),
    lastWrongAt: now,
    lastReviewedAt: existing.lastReviewedAt || null,
    lastQuestionType: question.questionType,
    updatedAt: now
  };

  writeWrongMap(map, profileId);
  return getKanjiWrongItems(profileId);
};

export const markKanjiReviewCorrect = (kanjiId, profileId) => {
  if (!kanjiId) return [];
  const map = readWrongMap(profileId);
  const existing = map[kanjiId];
  if (!existing) return getKanjiWrongItems(profileId);

  const now = new Date().toISOString();
  const updated = {
    ...existing,
    correctInReviewCount: Number(existing.correctInReviewCount || 0) + 1,
    lastReviewedAt: now,
    updatedAt: now
  };

  if (updated.correctInReviewCount >= 1) {
    delete map[kanjiId];
  } else {
    map[kanjiId] = updated;
  }

  writeWrongMap(map, profileId);
  return getKanjiWrongItems(profileId);
};

export const clearKanjiWrongItems = (profileId) => writeWrongMap({}, profileId);
