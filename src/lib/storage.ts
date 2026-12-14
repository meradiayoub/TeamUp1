import type { UserProfile } from "../types";
import { defaultProfile } from "../data";

const PROFILE_KEY = "teamup.profile.v1";
const APPLIED_KEY = "teamup.applied.v1";
const SAVED_KEY = "teamup.saved.v1";

export function loadProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    return raw ? { ...defaultProfile, ...JSON.parse(raw) } : defaultProfile;
  } catch { return defaultProfile; }
}
export function saveProfile(profile: UserProfile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}
export function loadIds(key: string): number[] {
  try { return JSON.parse(localStorage.getItem(key) || "[]"); } catch { return []; }
}
export function saveIds(key: string, ids: number[]) {
  localStorage.setItem(key, JSON.stringify(ids));
}
export const keys = { applied: APPLIED_KEY, saved: SAVED_KEY };