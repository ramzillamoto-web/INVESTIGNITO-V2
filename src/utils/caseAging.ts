import { CaseData, CaseProgress } from '../types';
import { getInitialProgress } from './storage';

export const ONE_WEEK_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
export const LEGACY_RED_CASE_IDS = new Set(['case-1', 'case-2', 'case-3', 'case-4']);

function toValidTimestamp(value: unknown): number | null {
  if (typeof value === 'number' && isFinite(value) && value > 0) {
    return value;
  }
  if (typeof value === 'string' && value.trim()) {
    const parsed = Date.parse(value);
    if (isFinite(parsed) && parsed > 0) {
      return parsed;
    }
  }
  return null;
}

/**
 * Resolves the earliest known reference timestamp (ms) for a case on a player's account.
 * Uses the case's official release date (if configured), account-recorded firstSeenAt,
 * or existing gameplay timestamps without ever mutating gameplay progress.
 */
export function getCaseReferenceTimeMs(
  caseItem: CaseData,
  progress?: Partial<CaseProgress> | null
): number | null {
  const candidates = [
    toValidTimestamp(caseItem.releasedAt),
    toValidTimestamp(progress?.firstSeenAt),
    toValidTimestamp(progress?.startedAt),
    toValidTimestamp(progress?.solvedAt),
  ].filter((t): t is number => t !== null);

  if (candidates.length === 0) return null;
  return Math.min(...candidates);
}

/**
 * Returns true when a case has reached 1 week (7 days) of age or belongs to the original red tier,
 * meaning its outline should display in classic red like the first cases.
 */
export function isCaseAgedToRed(
  caseItem: CaseData,
  progress?: Partial<CaseProgress> | null,
  nowMs: number = Date.now()
): boolean {
  if (LEGACY_RED_CASE_IDS.has(caseItem.id)) {
    return true;
  }

  if (toValidTimestamp(progress?.agedToRedAt) !== null) {
    return true;
  }

  const referenceTimeMs = getCaseReferenceTimeMs(caseItem, progress);
  if (referenceTimeMs === null) {
    return false;
  }

  return nowMs - referenceTimeMs >= ONE_WEEK_MS;
}

/**
 * Records per-account firstSeenAt and agedToRedAt metadata on CaseProgress entries
 * without altering any existing gameplay progress (status, markings, clues, notes, timers).
 */
export function syncAccountCaseAging(
  cases: CaseData[],
  progressMap: Record<string, CaseProgress>,
  nowMs: number = Date.now()
): { nextProgress: Record<string, CaseProgress>; changed: boolean } {
  let changed = false;
  const nextProgress: Record<string, CaseProgress> = { ...progressMap };

  for (const caseItem of cases) {
    const existing = nextProgress[caseItem.id];
    const isTrackedCase = !LEGACY_RED_CASE_IDS.has(caseItem.id) || Boolean(existing);
    if (!isTrackedCase) continue;

    const refTime = getCaseReferenceTimeMs(caseItem, existing);
    const desiredFirstSeenAt =
      toValidTimestamp(existing?.firstSeenAt) ?? refTime ?? nowMs;

    const aged = isCaseAgedToRed(
      caseItem,
      { ...existing, firstSeenAt: desiredFirstSeenAt },
      nowMs
    );

    const existingAgedAt = toValidTimestamp(existing?.agedToRedAt);
    const desiredAgedToRedAt = existingAgedAt ?? (aged ? nowMs : null);

    const prevFirstSeen = existing?.firstSeenAt ?? null;
    const prevAgedAt = existing?.agedToRedAt ?? null;

    if (!existing || prevFirstSeen !== desiredFirstSeenAt || prevAgedAt !== desiredAgedToRedAt) {
      const base = existing || getInitialProgress(caseItem.id);
      nextProgress[caseItem.id] = {
        ...base,
        firstSeenAt: desiredFirstSeenAt,
        agedToRedAt: desiredAgedToRedAt,
      };
      changed = true;
    }
  }

  return { nextProgress, changed };
}
