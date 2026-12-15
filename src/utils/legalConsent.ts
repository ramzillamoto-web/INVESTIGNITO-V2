/**
 * Legal Consent & Safe Cache Preferences Utility
 *
 * Strictly isolated from player game progress, session state, and detective credentials.
 * Never alters or deletes 'thornbury_case_1_progress_v2', 'inv_user_session',
 * 'investignito_session_v1', or IndexedDB 'investignito_persistent_db'.
 */

export const LEGAL_CONSENT_STORAGE_KEY = 'investignito_legal_consent_v1';
export const LEGAL_POLICY_VERSION = '2026-12-14';

export type ConsentLevel = 'essential' | 'all';

export interface LegalConsentState {
  level: ConsentLevel;
  acknowledgedAt: number;
  policyVersion: string;
}

export function getLegalConsent(): LegalConsentState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(LEGAL_CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      (parsed.level === 'essential' || parsed.level === 'all') &&
      typeof parsed.acknowledgedAt === 'number'
    ) {
      return {
        level: parsed.level,
        acknowledgedAt: parsed.acknowledgedAt,
        policyVersion:
          typeof parsed.policyVersion === 'string'
            ? parsed.policyVersion
            : LEGAL_POLICY_VERSION,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveLegalConsent(level: ConsentLevel): LegalConsentState {
  const next: LegalConsentState = {
    level,
    acknowledgedAt: Date.now(),
    policyVersion: LEGAL_POLICY_VERSION,
  };
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(LEGAL_CONSENT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Non-fatal if storage quota/private mode prevents persistence
    }
  }
  return next;
}

/**
 * Safely clears ONLY static Service Worker asset caches and optional UI tip flags.
 * Strictly preserves all player case progress, solved statuses, markings, notes,
 * detective account sessions, and IndexedDB progress backups.
 */
export async function clearNonEssentialAssetCacheSafely(): Promise<{
  cachesCleared: number;
}> {
  let cachesCleared = 0;

  if (typeof window !== 'undefined') {
    // Only clear optional UI dismiss flags (NEVER touch progress/auth/session keys)
    const optionalUiKeys = [
      'investignito_sync_tip_dismissed_v1',
      'investignito_crosscrime_hidden_until',
    ];
    for (const key of optionalUiKeys) {
      try {
        localStorage.removeItem(key);
      } catch {
        // ignore
      }
    }

    // Clear browser CacheStorage static assets if available (Service Worker cache)
    if ('caches' in window) {
      try {
        const cacheNames = await window.caches.keys();
        await Promise.all(
          cacheNames.map(async (name) => {
            const deleted = await window.caches.delete(name);
            if (deleted) cachesCleared += 1;
          })
        );
      } catch {
        // ignore
      }
    }
  }

  return { cachesCleared };
}
