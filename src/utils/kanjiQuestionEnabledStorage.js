import { KANJI_PROFILES, readJson, writeJson } from "./kanjiProfileStorage";

export const KANJI_QUESTION_ENABLED_KEY = "kanji_question_enabled_v1";

const profileIds = KANJI_PROFILES.map((profile) => profile.id);

export function getQuestionEnabledSettings() {
  const parsed = readJson(KANJI_QUESTION_ENABLED_KEY, {});
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
  return profileIds.reduce((settings, profileId) => {
    const profileSettings = parsed[profileId];
    settings[profileId] = profileSettings && typeof profileSettings === "object" && !Array.isArray(profileSettings)
      ? Object.fromEntries(Object.entries(profileSettings).map(([id, enabled]) => [id, Boolean(enabled)]))
      : {};
    return settings;
  }, {});
}

export function saveQuestionEnabledSettings(settings) {
  const safeSettings = profileIds.reduce((nextSettings, profileId) => {
    const profileSettings = settings?.[profileId];
    nextSettings[profileId] = profileSettings && typeof profileSettings === "object" && !Array.isArray(profileSettings)
      ? Object.fromEntries(Object.entries(profileSettings).map(([id, enabled]) => [id, Boolean(enabled)]))
      : {};
    return nextSettings;
  }, {});
  writeJson(KANJI_QUESTION_ENABLED_KEY, safeSettings);
  return safeSettings;
}

export function isQuestionEnabled(settings, profileId, questionId) {
  const profileSettings = settings?.[profileId] || {};
  if (!Object.prototype.hasOwnProperty.call(profileSettings, questionId)) return true;
  return Boolean(profileSettings[questionId]);
}

export function filterEnabledQuestions(questions, settings, profileId) {
  return questions.filter((question) => isQuestionEnabled(settings, profileId, question.id));
}

export function setQuestionEnabled(settings, profileId, questionId, enabled) {
  const nextSettings = {
    ...settings,
    [profileId]: {
      ...(settings?.[profileId] || {}),
      [questionId]: Boolean(enabled)
    }
  };
  return saveQuestionEnabledSettings(nextSettings);
}

export function setQuestionsEnabled(settings, profileId, questionIds, enabled) {
  const nextProfileSettings = { ...(settings?.[profileId] || {}) };
  questionIds.forEach((questionId) => {
    nextProfileSettings[questionId] = Boolean(enabled);
  });
  return saveQuestionEnabledSettings({
    ...settings,
    [profileId]: nextProfileSettings
  });
}

export function removeQuestionEnabledState(settings, questionId) {
  const nextSettings = profileIds.reduce((result, profileId) => {
    const profileSettings = { ...(settings?.[profileId] || {}) };
    delete profileSettings[questionId];
    result[profileId] = profileSettings;
    return result;
  }, {});
  return saveQuestionEnabledSettings(nextSettings);
}
