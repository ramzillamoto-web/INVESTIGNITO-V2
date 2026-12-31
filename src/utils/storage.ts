import { CaseProgress, ViewMode } from '../types';
import { mirrorProgressToIndexedDB, broadcastProgressUpdate } from './persistence';

const STORAGE_KEY = 'thornbury_case_1_progress_v2';
export const STORAGE_VERSION = 1;
export const SESSION_STORAGE_KEY = 'investignito_session_v1';
export const SEEN_HOWTO_KEY = 'investignito_seen_howto_v1';
const COOLDOWN_DURATION_MS = 5 * 60 * 1000; // 5 minutes cooldown

export interface SessionData {
  view: ViewMode;
  selectedCaseId: string;
}

const VALID_VIEWS: ViewMode[] = ['how_to_play', 'case_detail'];
const VALID_CASE_IDS = ['case-1', 'case-2', 'case-3', 'case-4', 'case-5', 'case-006', 'case-6', 'case-007', 'case-7', 'case-008', 'case-8', 'case-009', 'case-9', 'case-010', 'case-10', 'case-011', 'case-11', 'case-012', 'case-12'];

export function loadSession(): SessionData | null {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;

    const view = parsed.view;
    const selectedCaseId = parsed.selectedCaseId;

    if (
      typeof view === 'string' &&
      VALID_VIEWS.includes(view as ViewMode) &&
      typeof selectedCaseId === 'string' &&
      VALID_CASE_IDS.includes(selectedCaseId)
    ) {
      return {
        view: view as ViewMode,
        selectedCaseId,
      };
    }
    return null;
  } catch (e) {
    console.warn('Failed to load session from localStorage:', e);
    return null;
  }
}

export function saveSession(session: SessionData): void {
  try {
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  } catch (e) {
    console.warn('Failed to save session to localStorage:', e);
  }
}

export function clearSession(): void {
  try {
    localStorage.removeItem(SESSION_STORAGE_KEY);
  } catch (e) {
    console.warn('Failed to clear session from localStorage:', e);
  }
}

export function hasSeenHowTo(): boolean {
  try {
    return localStorage.getItem(SEEN_HOWTO_KEY) === 'true';
  } catch (e) {
    console.warn('Failed to read seen howto flag:', e);
    return false;
  }
}

export function markSeenHowTo(): void {
  try {
    localStorage.setItem(SEEN_HOWTO_KEY, 'true');
  } catch (e) {
    console.warn('Failed to save seen howto flag:', e);
  }
}

export function getInitialProgress(caseId: string): CaseProgress {
  return {
    caseId,
    status: 'unsolved',
    elapsedSeconds: 0,
    startedAt: null,
    lastActiveAt: null,
    markings: {},
    markingColors: {},
    activeMarkColor: 'red',
    cooldownUntil: null,
    solvedAt: null,
    solveTimeSeconds: null,
    incorrectAttempts: 0,
    notes: '',
    checkedClues: [],
  };
}

export function migrateStorageData(rawParsed: unknown): Record<string, unknown> {
  if (!rawParsed || typeof rawParsed !== 'object' || Array.isArray(rawParsed)) {
    return {};
  }

  const data = rawParsed as Record<string, unknown>;

  // Current or versioned format: { version: number, cases: Record<string, unknown> }
  if (typeof data.version === 'number') {
    const cases =
      data.cases && typeof data.cases === 'object' && !Array.isArray(data.cases)
        ? (data.cases as Record<string, unknown>)
        : {};

    // Future version migrations can be chained here (e.g. if (data.version < 2) { ... })
    return cases;
  }

  // Legacy format 1: Single case object { caseId: 'case-1', ... }
  if ('caseId' in data && typeof data.caseId === 'string') {
    return { [data.caseId]: data };
  }

  // Legacy format 2: Unversioned dictionary of cases { 'case-1': {...}, 'case-2': {...} }
  const legacyCases: Record<string, unknown> = {};
  for (const [key, val] of Object.entries(data)) {
    if (key === 'version') continue;
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      legacyCases[key] = val;
    }
  }

  return legacyCases;
}

export function loadAllProgress(): Record<string, CaseProgress> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }

    const rawRecords = migrateStorageData(parsed);

    const sanitized: Record<string, CaseProgress> = {};
    for (const [key, item] of Object.entries(rawRecords)) {
      try {
        if (!item || typeof item !== 'object' || Array.isArray(item)) {
          // Unknown or corrupt data for this case -> reset only this case
          sanitized[key] = getInitialProgress(key);
          continue;
        }

        const rawItem = item as Record<string, any>;
        const validStatus =
          rawItem.status === 'solved' || rawItem.status === 'in_progress' || rawItem.status === 'unsolved'
            ? rawItem.status
            : 'unsolved';

        sanitized[key] = {
          ...getInitialProgress(key),
          ...rawItem,
          caseId: typeof rawItem.caseId === 'string' && rawItem.caseId ? rawItem.caseId : key,
          status: validStatus,
          markings:
            rawItem.markings && typeof rawItem.markings === 'object' && !Array.isArray(rawItem.markings)
              ? rawItem.markings
              : {},
          markingColors:
            rawItem.markingColors && typeof rawItem.markingColors === 'object' && !Array.isArray(rawItem.markingColors)
              ? rawItem.markingColors
              : {},
          checkedClues: Array.isArray(rawItem.checkedClues) ? rawItem.checkedClues : [],
          notes: typeof rawItem.notes === 'string' ? rawItem.notes : '',
          elapsedSeconds:
            typeof rawItem.elapsedSeconds === 'number' && !isNaN(rawItem.elapsedSeconds) && isFinite(rawItem.elapsedSeconds)
              ? Math.max(0, rawItem.elapsedSeconds)
              : 0,
          firstSeenAt:
            typeof rawItem.firstSeenAt === 'number' && isFinite(rawItem.firstSeenAt) && rawItem.firstSeenAt > 0
              ? rawItem.firstSeenAt
              : null,
          agedToRedAt:
            typeof rawItem.agedToRedAt === 'number' && isFinite(rawItem.agedToRedAt) && rawItem.agedToRedAt > 0
              ? rawItem.agedToRedAt
              : null,
        };
      } catch (caseErr) {
        console.warn(`Corrupt data for case "${key}". Resetting only this case:`, caseErr);
        sanitized[key] = getInitialProgress(key);
      }
    }

    return sanitized;
  } catch (e) {
    console.error('Failed to load progress from localStorage', e);
    return {};
  }
}

type SaveListener = () => void;
const saveListeners: Set<SaveListener> = new Set();

export function onProgressSaved(listener: SaveListener): () => void {
  saveListeners.add(listener);
  return () => {
    saveListeners.delete(listener);
  };
}

function notifySaveListeners(): void {
  saveListeners.forEach((fn) => {
    try {
      fn();
    } catch (err) {
      console.warn('Error in save listener:', err);
    }
  });
}

function getMeaningfulSignature(data: Record<string, CaseProgress>): string {
  try {
    return Object.entries(data)
      .map(([id, p]) => `${id}:${p.status}:${p.notes}:${p.checkedClues?.length || 0}:${p.cooldownUntil || 0}:${Object.keys(p.markings || {}).length}:${p.activeMarkColor || ''}`)
      .join('|');
  } catch {
    return '';
  }
}

let saveTimeout: ReturnType<typeof setTimeout> | null = null;
let pendingSaveData: Record<string, CaseProgress> | null = null;
let pendingSaveIsMeaningful = false;
let pendingSaveSignature = '';
let pendingTimeoutDelay = 0;
let lastMeaningfulSignature = '';

function flushPendingSave(): void {
  if (!pendingSaveData) return;
  const dataToSave = pendingSaveData;
  const isMeaningful = pendingSaveIsMeaningful;
  const sig = pendingSaveSignature;

  saveTimeout = null;
  pendingTimeoutDelay = 0;
  pendingSaveIsMeaningful = false;

  try {
    const payload = {
      version: STORAGE_VERSION,
      cases: dataToSave,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    if (isMeaningful) {
      if (sig) {
        lastMeaningfulSignature = sig;
      }
      notifySaveListeners();
      // Only broadcast over network/channel when there is a meaningful state change (not clock ticks)
      broadcastProgressUpdate(dataToSave);
    }
    // Dual-layer persistence: mirror to IndexedDB
    mirrorProgressToIndexedDB(dataToSave).catch(() => {});
  } catch (e) {
    console.warn('Failed to save progress to localStorage (quota or private mode):', e);
    // Still attempt to save to IndexedDB even if localStorage failed (e.g. quota limit exceeded)
    mirrorProgressToIndexedDB(dataToSave).catch(() => {});
  }
}

export function saveAllProgress(data: Record<string, CaseProgress>, immediate = false): void {
  pendingSaveData = data;

  const currentSig = getMeaningfulSignature(data);
  const isMeaningfulChange = immediate || (currentSig !== '' && currentSig !== lastMeaningfulSignature);

  if (isMeaningfulChange) {
    pendingSaveIsMeaningful = true;
    pendingSaveSignature = currentSig;
  }

  if (immediate) {
    if (saveTimeout) {
      clearTimeout(saveTimeout);
      saveTimeout = null;
      pendingTimeoutDelay = 0;
    }
    flushPendingSave();
    return;
  }

  const targetDelay = isMeaningfulChange ? 500 : 5000;
  if (saveTimeout && pendingTimeoutDelay > targetDelay) {
    clearTimeout(saveTimeout);
    saveTimeout = null;
    pendingTimeoutDelay = 0;
  }

  if (!saveTimeout) {
    pendingTimeoutDelay = targetDelay;
    saveTimeout = setTimeout(flushPendingSave, targetDelay);
  }
}

/**
 * Checks whether progress data contains any real detective progress
 * (solved case, marked suspects, checked clues, notes, or active gameplay).
 */
export function hasMeaningfulProgress(data: Record<string, CaseProgress> | null | undefined): boolean {
  if (!data || typeof data !== 'object') return false;
  return Object.values(data).some(
    (p) =>
      p &&
      (p.status === 'solved' ||
        (p.markings && Object.keys(p.markings).length > 0) ||
        (p.checkedClues && p.checkedClues.length > 0) ||
        (p.notes && p.notes.trim().length > 0) ||
        (p.elapsedSeconds && p.elapsedSeconds > 10))
  );
}

/**
 * Safely merges two progress trees (e.g. cloud save and local device save).
 * Guarantees that solved cases, markings, notes, and clues are never wiped out by empty saves.
 */
export function mergeCaseProgress(
  local: Record<string, CaseProgress> | null | undefined,
  remote: Record<string, CaseProgress> | null | undefined
): Record<string, CaseProgress> {
  const safeLocal = local && typeof local === 'object' && !Array.isArray(local) ? local : {};
  const safeRemote = remote && typeof remote === 'object' && !Array.isArray(remote) ? remote : {};

  if (Object.keys(safeLocal).length === 0) return safeRemote;
  if (Object.keys(safeRemote).length === 0) return safeLocal;

  const allKeys = Array.from(new Set([...Object.keys(safeLocal), ...Object.keys(safeRemote)]));
  const merged: Record<string, CaseProgress> = {};

  for (const key of allKeys) {
    const loc = safeLocal[key];
    const rem = safeRemote[key];

    if (!loc) {
      merged[key] = rem;
      continue;
    }
    if (!rem) {
      merged[key] = loc;
      continue;
    }

    const isSolved = loc.status === 'solved' || rem.status === 'solved';
    const status = isSolved
      ? 'solved'
      : loc.status === 'in_progress' || rem.status === 'in_progress'
      ? 'in_progress'
      : 'unsolved';

    // Merge markings (union so marks made on either device are preserved)
    const mergedMarkings = { ...(rem.markings || {}), ...(loc.markings || {}) };
    const mergedColors = { ...(rem.markingColors || {}), ...(loc.markingColors || {}) };

    // Merge checked clues
    const checkedClues = Array.from(
      new Set([...(loc.checkedClues || []), ...(rem.checkedClues || [])])
    );

    // Notes: keep whichever is longer or non-empty
    const notes =
      loc.notes && loc.notes.length >= (rem.notes?.length || 0)
        ? loc.notes
        : rem.notes || loc.notes || '';

    const elapsedSeconds = Math.max(loc.elapsedSeconds || 0, rem.elapsedSeconds || 0);
    const solvedAt = loc.solvedAt || rem.solvedAt || null;
    const solveTimeSeconds = loc.solveTimeSeconds ?? rem.solveTimeSeconds ?? null;
    const lastActiveAt = Math.max(loc.lastActiveAt || 0, rem.lastActiveAt || 0) || null;
    const firstSeenCandidates = [loc.firstSeenAt, rem.firstSeenAt].filter(
      (v): v is number => typeof v === 'number' && isFinite(v) && v > 0
    );
    const firstSeenAt = firstSeenCandidates.length > 0 ? Math.min(...firstSeenCandidates) : null;
    const agedCandidates = [loc.agedToRedAt, rem.agedToRedAt].filter(
      (v): v is number => typeof v === 'number' && isFinite(v) && v > 0
    );
    const agedToRedAt = agedCandidates.length > 0 ? Math.min(...agedCandidates) : null;

    merged[key] = {
      ...loc,
      caseId: loc.caseId || rem.caseId || key,
      status,
      markings: mergedMarkings,
      markingColors: mergedColors,
      checkedClues,
      notes,
      elapsedSeconds,
      solvedAt,
      solvedDateFormatted: loc.solvedDateFormatted || rem.solvedDateFormatted,
      solveTimeSeconds,
      lastActiveAt,
      firstSeenAt,
      agedToRedAt,
    };
  }

  return merged;
}

export function getCaseProgress(caseId: string): CaseProgress {
  const all = loadAllProgress();
  if (all[caseId]) {
    return all[caseId];
  }
  const init = getInitialProgress(caseId);
  all[caseId] = init;
  saveAllProgress(all, true);
  return init;
}

export function saveCaseProgress(
  caseId: string,
  updater: (prev: CaseProgress) => CaseProgress
): CaseProgress {
  const all = loadAllProgress();
  const current = all[caseId] || getInitialProgress(caseId);
  const updated = updater(current);
  all[caseId] = updated;
  saveAllProgress(all, true);
  return updated;
}

export function formatTime(seconds: number | null | undefined): string {
  const s = typeof seconds === 'number' && !isNaN(seconds) && isFinite(seconds)
    ? Math.max(0, Math.floor(seconds))
    : 0;

  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;

  const pad = (n: number) => n.toString().padStart(2, '0');

  if (hrs > 0) {
    return `${hrs}:${pad(mins)}:${pad(secs)}`;
  }
  return `${pad(mins)}:${pad(secs)}`;
}

export function generateSyncCode(progressData: Record<string, CaseProgress>): string {
  try {
    const fullData: Record<string, CaseProgress> = { ...progressData };
    const defaultCases = ['case-1', 'case-2', 'case-3', 'case-4', 'case-5', 'case-006', 'case-007'];
    for (const caseId of defaultCases) {
      if (!fullData[caseId]) {
        fullData[caseId] = getInitialProgress(caseId);
      }
    }
    const payload = {
      v: STORAGE_VERSION,
      t: Date.now(),
      c: fullData,
    };
    const json = JSON.stringify(payload);
    const encoded = btoa(
      encodeURIComponent(json).replace(/%([0-9A-F]{2})/g, (_, p1) => {
        return String.fromCharCode(parseInt(p1, 16));
      })
    );
    return `INV-${encoded}`;
  } catch (e) {
    console.error('Failed to generate sync code:', e);
    return '';
  }
}

export function parseSyncCode(input: string): Record<string, CaseProgress> | null {
  if (!input || typeof input !== 'string') return null;
  try {
    let raw = input.trim();

    // Check if input is directly raw JSON
    if (raw.startsWith('{') && raw.endsWith('}')) {
      try {
        const directParsed = JSON.parse(raw);
        if (directParsed && typeof directParsed === 'object') {
          const directCases = directParsed.cases || directParsed.c || directParsed;
          const directMigrated = migrateStorageData({ version: STORAGE_VERSION, cases: directCases });
          return sanitizeParsedCases(directMigrated);
        }
      } catch {
        // Fall back to URL or base64 decoding
      }
    }

    // Handle full URLs, hashes, or query strings
    if (raw.includes('?') || raw.includes('#')) {
      const splitChar = raw.includes('?') ? '?' : '#';
      const urlQuery = raw.split(splitChar)[1] || '';
      const params = new URLSearchParams(urlQuery);
      const queryVal = params.get('restore') || params.get('sync');
      if (queryVal) {
        raw = queryVal;
      }
    }

    // Also handle raw strings that contain "restore=" or "sync=" directly
    if (raw.includes('restore=')) {
      raw = raw.split('restore=')[1].split('&')[0];
    } else if (raw.includes('sync=')) {
      raw = raw.split('sync=')[1].split('&')[0];
    }

    // URL-decode if needed (handles %3D and any nested encoding)
    try {
      while (raw.includes('%')) {
        const decoded = decodeURIComponent(raw);
        if (decoded === raw) break;
        raw = decoded;
      }
    } catch {
      // ignore
    }

    if (raw.startsWith('INV-')) {
      raw = raw.substring(4);
    }

    // Strip any whitespace or linebreaks
    raw = raw.replace(/\s+/g, '');

    const decodedStr = decodeURIComponent(
      Array.prototype.map
        .call(atob(raw), (c: string) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    const parsed = JSON.parse(decodedStr);
    if (!parsed || typeof parsed !== 'object') return null;
    const cases = parsed.c || parsed.cases || parsed;
    const migrated = migrateStorageData({ version: STORAGE_VERSION, cases });

    return sanitizeParsedCases(migrated);
  } catch (e) {
    console.warn('Failed to parse sync code or payload:', e);
    return null;
  }
}

function sanitizeParsedCases(migrated: Record<string, unknown>): Record<string, CaseProgress> | null {
  const sanitized: Record<string, CaseProgress> = {};
  for (const [key, item] of Object.entries(migrated)) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
    const rawItem = item as Record<string, any>;
    const validStatus =
      rawItem.status === 'solved' || rawItem.status === 'in_progress' || rawItem.status === 'unsolved'
        ? rawItem.status
        : 'unsolved';
    sanitized[key] = {
      ...getInitialProgress(key),
      ...rawItem,
      caseId: typeof rawItem.caseId === 'string' && rawItem.caseId ? rawItem.caseId : key,
      status: validStatus,
      markings:
        rawItem.markings && typeof rawItem.markings === 'object' && !Array.isArray(rawItem.markings)
          ? rawItem.markings
          : {},
      markingColors:
        rawItem.markingColors && typeof rawItem.markingColors === 'object' && !Array.isArray(rawItem.markingColors)
          ? rawItem.markingColors
          : {},
      checkedClues: Array.isArray(rawItem.checkedClues) ? rawItem.checkedClues : [],
      notes: typeof rawItem.notes === 'string' ? rawItem.notes : '',
      elapsedSeconds:
        typeof rawItem.elapsedSeconds === 'number' && !isNaN(rawItem.elapsedSeconds) && isFinite(rawItem.elapsedSeconds)
          ? Math.max(0, rawItem.elapsedSeconds)
          : 0,
      firstSeenAt:
        typeof rawItem.firstSeenAt === 'number' && isFinite(rawItem.firstSeenAt) && rawItem.firstSeenAt > 0
          ? rawItem.firstSeenAt
          : null,
      agedToRedAt:
        typeof rawItem.agedToRedAt === 'number' && isFinite(rawItem.agedToRedAt) && rawItem.agedToRedAt > 0
          ? rawItem.agedToRedAt
          : null,
    };
  }

  // If the parsed payload was valid but empty (e.g. freshly initialized sync), provide initial cases
  if (Object.keys(sanitized).length === 0) {
    for (const caseId of ['case-1', 'case-2', 'case-3', 'case-4', 'case-5', 'case-006', 'case-007']) {
      sanitized[caseId] = getInitialProgress(caseId);
    }
  }

  return sanitized;
}

export const OFFICIAL_RESTORE_BASE_URL = 'https://corexbooks.com/pages/investignito/';

export function generateSyncUrl(code: string, customBaseUrl?: string): string {
  const base = customBaseUrl || OFFICIAL_RESTORE_BASE_URL;
  const separator = base.includes('?') ? '&' : '?';
  return `${base}${separator}restore=${encodeURIComponent(code)}`;
}

export { COOLDOWN_DURATION_MS };

