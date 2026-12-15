import React, { useState, useEffect } from 'react';
import {
  X,
  Scale,
  ShieldCheck,
  Cookie,
  Copyright,
  AlertTriangle,
  CheckCircle2,
  Trash2,
  ExternalLink,
  FileText,
} from 'lucide-react';
import {
  ConsentLevel,
  LegalConsentState,
  LEGAL_POLICY_VERSION,
  getLegalConsent,
  saveLegalConsent,
  clearNonEssentialAssetCacheSafely,
} from '../utils/legalConsent';

export type LegalTab = 'terms' | 'privacy' | 'cookies' | 'copyright' | 'disclaimer';

interface LegalModalProps {
  isOpen: boolean;
  initialTab?: LegalTab;
  onClose: () => void;
  onConsentUpdated?: (consent: LegalConsentState) => void;
}

const TABS: { id: LegalTab; label: string; shortLabel: string; icon: React.ReactNode }[] = [
  {
    id: 'terms',
    label: 'Terms of Service',
    shortLabel: 'Terms',
    icon: <Scale className="w-3.5 h-3.5 shrink-0" />,
  },
  {
    id: 'privacy',
    label: 'Privacy Policy',
    shortLabel: 'Privacy',
    icon: <ShieldCheck className="w-3.5 h-3.5 shrink-0" />,
  },
  {
    id: 'cookies',
    label: 'Cookies & Cache',
    shortLabel: 'Cookies',
    icon: <Cookie className="w-3.5 h-3.5 shrink-0" />,
  },
  {
    id: 'copyright',
    label: 'Copyrights & IP',
    shortLabel: 'Copyright',
    icon: <Copyright className="w-3.5 h-3.5 shrink-0" />,
  },
  {
    id: 'disclaimer',
    label: 'Fiction Disclaimer',
    shortLabel: 'Disclaimer',
    icon: <AlertTriangle className="w-3.5 h-3.5 shrink-0" />,
  },
];

export const LegalModal: React.FC<LegalModalProps> = ({
  isOpen,
  initialTab = 'terms',
  onClose,
  onConsentUpdated,
}) => {
  const [activeTab, setActiveTab] = useState<LegalTab>(initialTab);
  const [consentState, setConsentState] = useState<LegalConsentState | null>(() =>
    getLegalConsent()
  );
  const [cacheMessage, setCacheMessage] = useState<string | null>(null);
  const [isClearingCache, setIsClearingCache] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setConsentState(getLegalConsent());
      setCacheMessage(null);
    }
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSetConsent = (level: ConsentLevel) => {
    const saved = saveLegalConsent(level);
    setConsentState(saved);
    if (onConsentUpdated) onConsentUpdated(saved);
    setCacheMessage(
      level === 'all'
        ? 'Preferences saved: Essential game storage + optional UI enhancements enabled.'
        : 'Preferences saved: Essential game progress & account storage only.'
    );
  };

  const handleClearStaticCache = async () => {
    setIsClearingCache(true);
    setCacheMessage(null);
    try {
      const { cachesCleared } = await clearNonEssentialAssetCacheSafely();
      setCacheMessage(
        `Static asset cache refreshed (${cachesCleared} cache bucket${
          cachesCleared === 1 ? '' : 's'
        } cleared). Your case progress, notes, and account remain 100% intact.`
      );
    } finally {
      setIsClearingCache(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Legal, Privacy, Cookie Cache & Copyright Documentation"
      className="fixed inset-0 z-[70] flex items-center justify-center p-2.5 sm:p-5 bg-black/90 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        id="legal-compliance-modal"
        className="bg-[#0b0b10] border-2 border-neutral-700/90 rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl relative text-neutral-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        style={{
          boxShadow: '0 25px 70px -15px rgba(0, 0, 0, 0.95), 0 0 30px rgba(220, 38, 38, 0.18)',
        }}
      >
        {/* Modal Header */}
        <div className="px-4 sm:px-6 py-4 border-b border-neutral-800 bg-[#08080c] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-red-950/70 border border-red-600/60 flex items-center justify-center text-red-400 shrink-0 shadow-md">
              <FileText className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-mono font-black uppercase tracking-widest text-red-400 block">
                INVESTIGNITO • COREX BOOKS LEGAL ARCHIVE
              </span>
              <h2 className="text-base sm:text-xl font-black font-display uppercase tracking-tight text-white truncate">
                Terms, Privacy, Cookies &amp; Copyrights
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal documentation"
            className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-3 sm:px-6 py-2.5 bg-[#0e0e14] border-b border-neutral-800 flex items-center gap-1.5 overflow-x-auto shrink-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-red-600 text-white border-red-400 shadow-md shadow-red-950/50'
                    : 'bg-neutral-900/90 text-neutral-400 hover:text-white border-neutral-800 hover:border-neutral-600'
                }`}
              >
                {tab.icon}
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Legal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 text-xs sm:text-sm text-neutral-300 leading-relaxed">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-neutral-800/80 text-[11px] font-mono text-neutral-400">
            <span>
              <strong className="text-neutral-200">Effective Date:</strong> December 14, 2026 (Version {LEGAL_POLICY_VERSION})
            </span>
            <span>
              <strong className="text-neutral-200">Operator:</strong> Corex Books / Investignito
            </span>
          </div>

          {activeTab === 'terms' && (
            <div className="space-y-4">
              <h3 className="text-base sm:text-lg font-black text-white uppercase tracking-tight">
                Terms of Service &amp; End User License Agreement (EULA)
              </h3>
              <p>
                Welcome to <strong>Investignito</strong> (&ldquo;Service&rdquo;), operated by{' '}
                <strong>Corex Books</strong> (&ldquo;Company,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or
                &ldquo;our&rdquo;). By accessing, browsing, creating a detective account, or playing any mystery dossier
                on Investignito, you agree to be legally bound by these Terms of Service. If you do not agree, do not
                access or use the Service.
              </p>

              <section className="space-y-1.5">
                <h4 className="font-mono font-black text-white uppercase text-xs tracking-wider">
                  1. Eligibility &amp; Account Responsibility
                </h4>
                <p>
                  You must be at least 13 years of age (or the minimum age of digital consent in your jurisdiction, such as
                  16 in certain EEA member states) to use Investignito. If you are under 18, you represent that a parent or
                  legal guardian has reviewed and agreed to these Terms. You are solely responsible for safeguarding your
                  detective Call Sign, email, password/case key, and any activity occurring under your account.
                </p>
              </section>

              <section className="space-y-1.5">
                <h4 className="font-mono font-black text-white uppercase text-xs tracking-wider">
                  2. Limited License &amp; Acceptable Use
                </h4>
                <p>
                  Subject to your compliance with these Terms, Corex Books grants you a limited, personal, non-exclusive,
                  non-transferable, non-sublicensable, revocable license to access and play Investignito for non-commercial
                  personal entertainment. You agree <strong>NOT</strong> to:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-neutral-300">
                  <li>
                    Scrape, mine, harvest, mirror, decompile, reverse-engineer, or systematically extract suspect rosters,
                    case briefs, audio/video outros, or logic puzzles using bots, scripts, or automated tools.
                  </li>
                  <li>
                    Reproduce, sell, sublicense, republish, upload to third-party sites, or commercially exploit any
                    Investignito case content, artwork, or source code without prior written permission.
                  </li>
                  <li>
                    Attempt to bypass locks, rate limits, cooldown timers, authentication checks, or interfere with
                    serverless sync endpoints and cloud infrastructure.
                  </li>
                </ul>
              </section>

              <section className="space-y-1.5">
                <h4 className="font-mono font-black text-white uppercase text-xs tracking-wider">
                  3. Subscriptions, Billing &amp; Digital Access
                </h4>
                <p>
                  Paid memberships, case unlocks, and billing management are handled via our designated billing portal (
                  <a
                    href="https://account.trycorex.store/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 underline hover:text-emerald-300"
                  >
                    account.trycorex.store
                  </a>
                  ) and Corex Books storefronts. Subscription prices, renewal cycles, trials, and cancellation rules
                  presented at checkout govern your purchase. Digital case access is delivered immediately upon activation;
                  except where required by mandatory consumer protection law, fees already incurred for an active billing
                  period are non-refundable. You may manage or cancel upcoming renewals at any time through the
                  subscription portal prior to your next renewal date.
                </p>
              </section>

              <section className="space-y-1.5">
                <h4 className="font-mono font-black text-white uppercase text-xs tracking-wider">
                  4. Service Availability &amp; Progress Preservation
                </h4>
                <p>
                  While we utilize local storage, IndexedDB backups, and optional cloud synchronization to preserve your
                  investigation progress, we cannot guarantee uninterrupted, error-free availability or immunity from
                  browser clears, private-browsing resets, or network disruptions. We recommend keeping a cloud account or
                  using Sync / Backup regularly. We reserve the right to update, modify, rebalance, or discontinue features
                  or cases at our discretion.
                </p>
              </section>

              <section className="space-y-1.5">
                <h4 className="font-mono font-black text-white uppercase text-xs tracking-wider">
                  5. Disclaimer of Warranties (&ldquo;AS IS&rdquo;)
                </h4>
                <p className="uppercase text-[11px] font-mono text-neutral-400 bg-neutral-900/70 p-3 rounded-xl border border-neutral-800">
                  THE SERVICE AND ALL CONTENT ARE PROVIDED &ldquo;AS IS&rdquo; AND &ldquo;AS AVAILABLE&rdquo; WITHOUT
                  WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR
                  A PARTICULAR PURPOSE, TITLE, NON-INFRINGEMENT, OR UNINTERRUPTED OPERATION, TO THE MAXIMUM EXTENT
                  PERMITTED BY APPLICABLE LAW.
                </p>
              </section>

              <section className="space-y-1.5">
                <h4 className="font-mono font-black text-white uppercase text-xs tracking-wider">
                  6. Limitation of Liability &amp; Indemnification
                </h4>
                <p>
                  To the fullest extent permitted by law, Corex Books, Investignito, and their founders, authors,
                  contractors, and licensors shall not be liable for any indirect, incidental, special, consequential,
                  exemplary, or punitive damages, or loss of data, profits, or goodwill arising out of or relating to
                  your use of the Service. In no event shall our aggregate liability exceed the greater of (a) the total
                  subscription fees you actually paid to us for Investignito during the three (3) months preceding the claim
                  or (b) USD $25.00. You agree to indemnify and hold harmless Corex Books from claims arising from your
                  misuse of the Service or breach of these Terms.
                </p>
              </section>

              <section className="space-y-1.5">
                <h4 className="font-mono font-black text-white uppercase text-xs tracking-wider">
                  7. Governing Law, Severability &amp; Contact
                </h4>
                <p>
                  If any provision of these Terms is held invalid or unenforceable, the remaining provisions remain in full
                  force. Any disputes shall be resolved in good faith first by contacting{' '}
                  <a href="mailto:support@corexbooks.com" className="text-red-400 underline hover:text-red-300">
                    support@corexbooks.com
                  </a>{' '}
                  within 30 days prior to initiating formal proceedings, subject to mandatory consumer protections in your
                  jurisdiction.
                </p>
              </section>
            </div>
          )}

          {activeTab === 'privacy' && (
            <div className="space-y-4">
              <h3 className="text-base sm:text-lg font-black text-white uppercase tracking-tight">
                Privacy Policy
              </h3>
              <p>
                This Privacy Policy explains how <strong>Investignito</strong> / <strong>Corex Books</strong> collects,
                processes, and protects information when you use the Investignito web application and cloud sync
                services.
              </p>

              <section className="space-y-1.5">
                <h4 className="font-mono font-black text-white uppercase text-xs tracking-wider">
                  1. Information We Collect
                </h4>
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    <strong>Account Data (When You Register or Log In):</strong> Email address, detective Call Sign
                    (username), and password credentials processed securely through our cloud sync function (
                    <code className="text-neutral-200">/.netlify/functions/sync-progress</code>) and stored via Netlify
                    Blobs.
                  </li>
                  <li>
                    <strong>Gameplay &amp; Investigation Data:</strong> Your case solve statuses, suspect markings,
                    checked clues, personal case notes, elapsed timers, solve timestamps, and per-case release/first-seen
                    aging timestamps.
                  </li>
                  <li>
                    <strong>Technical &amp; Hosting Logs:</strong> Standard HTTP request metadata (IP address, browser
                    type, device viewport, timestamps) processed transiently by hosting/CDN providers (such as Netlify
                    and Google Fonts) to serve assets securely and prevent abuse.
                  </li>
                </ul>
              </section>

              <section className="space-y-1.5">
                <h4 className="font-mono font-black text-white uppercase text-xs tracking-wider">
                  2. How We Use Information &amp; Legal Bases
                </h4>
                <p>
                  We process your data strictly to: (a) provide interactive gameplay and persist your progress locally and
                  across your devices; (b) authenticate your detective account and support password recovery; (c) maintain
                  security, prevent cheating/cooldown tampering, and diagnose technical errors; and (d) link you to
                  external subscription management if you choose to open it. We <strong>do not sell</strong> or rent your
                  personal information to data brokers or third-party advertisers.
                </p>
              </section>

              <section className="space-y-1.5">
                <h4 className="font-mono font-black text-white uppercase text-xs tracking-wider">
                  3. Third-Party Services &amp; External Links
                </h4>
                <p>
                  The Service loads typography from Google Fonts and connects to external portals when explicitly clicked
                  by you, such as{' '}
                  <a
                    href="https://account.trycorex.store/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 underline"
                  >
                    account.trycorex.store
                  </a>{' '}
                  for subscription management and{' '}
                  <a
                    href="https://corexbooks.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-400 underline"
                  >
                    corexbooks.com
                  </a>{' '}
                  for Corex Books / CrossCrime pages. Those external sites operate under their own privacy policies and
                  terms.
                </p>
              </section>

              <section className="space-y-1.5">
                <h4 className="font-mono font-black text-white uppercase text-xs tracking-wider">
                  4. Data Retention, Security &amp; Your Privacy Rights
                </h4>
                <p>
                  Account and gameplay progress are retained for as long as your account remains active or stored in your
                  browser. Under applicable privacy laws (including GDPR, UK GDPR, and CCPA/CPRA), you may have rights to
                  access, export (available anytime via <strong>Sync / Backup</strong>), correct, or request deletion of
                  your cloud account data by emailing{' '}
                  <a href="mailto:support@corexbooks.com" className="text-red-400 underline">
                    support@corexbooks.com
                  </a>
                  .
                </p>
              </section>

              <section className="space-y-1.5">
                <h4 className="font-mono font-black text-white uppercase text-xs tracking-wider">
                  5. Children&apos;s Privacy (COPPA)
                </h4>
                <p>
                  Investignito is not directed to children under 13, and we do not knowingly collect personal data from
                  children under 13. If you believe a child has submitted personal data, contact us promptly for removal.
                </p>
              </section>
            </div>
          )}

          {activeTab === 'cookies' && (
            <div className="space-y-4">
              <h3 className="text-base sm:text-lg font-black text-white uppercase tracking-tight">
                Cookie, Local Storage &amp; Cache Policy
              </h3>
              <p>
                Investignito is built as an offline-capable web application. Rather than using invasive third-party ad
                tracking cookies, we rely primarily on browser <strong>localStorage</strong>,{' '}
                <strong>sessionStorage</strong>, <strong>IndexedDB</strong>, <strong>BroadcastChannel</strong>, and{' '}
                <strong>Service Worker CacheStorage</strong> so your detective work is never lost.
              </p>

              {/* Interactive Preference Status & Controls */}
              <div className="p-4 rounded-xl bg-neutral-900/90 border border-neutral-700/80 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block">
                      YOUR CURRENT STORAGE &amp; CACHE PREFERENCE
                    </span>
                    <span className="text-xs sm:text-sm font-mono font-bold text-white flex items-center gap-1.5 mt-0.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      {consentState
                        ? `${
                            consentState.level === 'all'
                              ? 'All Essential & Experience Caches Accepted'
                              : 'Essential Game Storage Only'
                          } (${new Date(consentState.acknowledgedAt).toLocaleDateString()})`
                        : 'Essential Game Storage Active (Awaiting Preference Confirmation)'}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleSetConsent('essential')}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-mono font-bold uppercase cursor-pointer border transition-colors ${
                        consentState?.level === 'essential'
                          ? 'bg-neutral-200 text-black border-white'
                          : 'bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border-neutral-600'
                      }`}
                    >
                      Essential Only
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSetConsent('all')}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-mono font-black uppercase cursor-pointer border transition-colors ${
                        consentState?.level === 'all'
                          ? 'bg-emerald-500 text-black border-emerald-300'
                          : 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-400'
                      }`}
                    >
                      Accept All
                    </button>
                  </div>
                </div>

                {cacheMessage && (
                  <div className="p-2.5 rounded-lg bg-emerald-950/70 border border-emerald-600/70 text-emerald-200 text-xs font-mono">
                    {cacheMessage}
                  </div>
                )}

                <div className="pt-2 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[11px] text-neutral-400">
                    Need to refresh stale images or PWA assets? Clearing static cache{' '}
                    <strong className="text-emerald-400">never deletes player progress or login sessions</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={handleClearStaticCache}
                    disabled={isClearingCache}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 border border-neutral-600 text-neutral-200 text-[11px] font-mono font-bold uppercase cursor-pointer disabled:opacity-50"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-amber-400" />
                    <span>{isClearingCache ? 'Clearing...' : 'Refresh Static Asset Cache'}</span>
                  </button>
                </div>
              </div>

              <section className="space-y-2">
                <h4 className="font-mono font-black text-white uppercase text-xs tracking-wider">
                  Categories of Browser Storage &amp; Cache We Use
                </h4>
                <div className="grid grid-cols-1 gap-2.5">
                  <div className="p-3 rounded-xl bg-[#121218] border border-neutral-800">
                    <span className="font-mono font-bold text-emerald-400 text-xs uppercase block mb-1">
                      1. Strictly Necessary Progress &amp; Session Storage (Always Active)
                    </span>
                    <p className="text-xs text-neutral-300">
                      Stores your active case markings, solved statuses, notes, elapsed timers, active session view, and
                      signed-in detective credentials locally (<code className="text-neutral-200">thornbury_case_1_progress_v2</code>,{' '}
                      <code className="text-neutral-200">inv_user_session</code>,{' '}
                      <code className="text-neutral-200">investignito_session_v1</code>, and disaster-recovery IndexedDB{' '}
                      <code className="text-neutral-200">investignito_persistent_db</code>). Required for core game
                      saving and account sync.
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#121218] border border-neutral-800">
                    <span className="font-mono font-bold text-amber-400 text-xs uppercase block mb-1">
                      2. Functional UI Preferences
                    </span>
                    <p className="text-xs text-neutral-300">
                      Remembers whether you dismissed onboarding manuals, sync callout tips, CrossCrime shortcut
                      visibility, outro video replay flags, or your cookie notice choice (
                      <code className="text-neutral-200">investignito_legal_consent_v1</code>).
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#121218] border border-neutral-800">
                    <span className="font-mono font-bold text-cyan-400 text-xs uppercase block mb-1">
                      3. Offline PWA Cache &amp; Hosting Cookies
                    </span>
                    <p className="text-xs text-neutral-300">
                      Our Service Worker caches static scene photos, icons, and web fonts for instant loading and
                      offline capability. Hosting infrastructure (Netlify) and third-party links you visit may set
                      essential security/load-balancing cookies per their respective policies.
                    </p>
                  </div>
                </div>
              </section>
            </div>
          )}

          {activeTab === 'copyright' && (
            <div className="space-y-4">
              <h3 className="text-base sm:text-lg font-black text-white uppercase tracking-tight">
                Copyrights, Intellectual Property &amp; DMCA Notice
              </h3>

              <div className="p-3.5 rounded-xl bg-red-950/30 border border-red-700/60 text-xs font-mono text-neutral-200">
                <strong>&copy; 2025&ndash;2026 Investignito / Corex Books (trycorex.store &amp; corexbooks.com). All Rights Reserved.</strong>
              </div>

              <section className="space-y-1.5">
                <h4 className="font-mono font-black text-white uppercase text-xs tracking-wider">
                  1. Protected Works &amp; Ownership
                </h4>
                <p>
                  All content published within Investignito—including without limitation all mystery narratives, case
                  dossiers (Cases #1 through #9 and all future weekly case releases), clue logic chains, suspect lists,
                  character profiles, case briefs, crime scene illustrations, outro videos, logos, visual layouts,
                  animations, sound/UI elements, and software source code—is the exclusive intellectual property of Corex
                  Books and its licensors, protected under United States and international copyright, trademark, and
                  unfair competition laws.
                </p>
              </section>

              <section className="space-y-1.5">
                <h4 className="font-mono font-black text-white uppercase text-xs tracking-wider">
                  2. Trademarks
                </h4>
                <p>
                  <strong>INVESTIGNITO&trade;</strong>, <strong>COREX BOOKS&trade;</strong>,{' '}
                  <strong>CROSSCRIME&trade;</strong>, and associated emblems and trade dress are trademarks or registered
                  marks of Corex Books. Unauthorized use, imitation, or confusingly similar branding is strictly
                  prohibited.
                </p>
              </section>

              <section className="space-y-1.5">
                <h4 className="font-mono font-black text-white uppercase text-xs tracking-wider">
                  3. Content Creators &amp; Fair Commentary
                </h4>
                <p>
                  Players and content creators may capture brief gameplay screenshots or stream commentary provided they
                  do not redistribute full case solutions/rosters as standalone downloadable files or spoil paid/locked
                  dossiers for commercial resale.
                </p>
              </section>

              <section className="space-y-1.5">
                <h4 className="font-mono font-black text-white uppercase text-xs tracking-wider">
                  4. DMCA Takedown &amp; Copyright Claims (17 U.S.C. &sect; 512)
                </h4>
                <p>
                  We respect the intellectual property rights of others. If you believe any material in Investignito
                  infringes a valid copyright you own, please send a written notice containing: (a) your physical or
                  electronic signature; (b) identification of the copyrighted work claimed infringed; (c) exact location
                  of the allegedly infringing material; (d) your contact email and address; (e) a good-faith statement
                  that the use is unauthorized; and (f) a statement under penalty of perjury that the notice is
                  accurate. Send notices to:{' '}
                  <a href="mailto:support@corexbooks.com" className="text-red-400 underline">
                    support@corexbooks.com
                  </a>{' '}
                  (Subject: &ldquo;DMCA Copyright Notice - Investignito&rdquo;).
                </p>
              </section>

              <section className="space-y-1.5">
                <h4 className="font-mono font-black text-white uppercase text-xs tracking-wider">
                  5. Open-Source &amp; Font Licenses
                </h4>
                <p>
                  Interface icons are provided via <em>Lucide Icons</em> (ISC/MIT License), and display/body typography uses
                  Google Fonts (<em>Space Grotesk</em>, <em>Syne</em>, and <em>JetBrains Mono</em>) under the SIL Open
                  Font License 1.1.
                </p>
              </section>
            </div>
          )}

          {activeTab === 'disclaimer' && (
            <div className="space-y-4">
              <h3 className="text-base sm:text-lg font-black text-white uppercase tracking-tight">
                Fictional Works Disclaimer &amp; Content Advisory
              </h3>

              <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-600/60 space-y-2">
                <span className="font-mono font-black text-amber-400 uppercase text-xs tracking-wider block">
                  FICTITIOUS PERSONS &amp; EVENTS NOTICE
                </span>
                <p className="text-neutral-200">
                  <strong>
                    Investignito and every case file, victim, perpetrator, suspect list, manor, train, vessel, theater,
                    lighthouse, organization, and event depicted herein are entirely works of fiction.
                  </strong>{' '}
                  All names across our suspect registries are procedurally or creatively compiled for logic-puzzle
                  entertainment. Any resemblance to actual persons (living or dead), real-world institutions, businesses,
                  or actual criminal investigations is purely coincidental and unintentional.
                </p>
              </div>

              <section className="space-y-1.5">
                <h4 className="font-mono font-black text-white uppercase text-xs tracking-wider">
                  1. No Defamation, Endorsement, or Forensic Advice
                </h4>
                <p>
                  Designation of any fictional suspect character as a &ldquo;culprit,&rdquo; &ldquo;killer,&rdquo; or
                  &ldquo;suspect&rdquo; pertains solely to solving a fictional deduction puzzle and makes zero assertion
                  about any real human being. Nothing in Investignito constitutes legal, law-enforcement, investigative,
                  or professional forensic advice.
                </p>
              </section>

              <section className="space-y-1.5">
                <h4 className="font-mono font-black text-white uppercase text-xs tracking-wider">
                  2. Mystery Content Advisory
                </h4>
                <p>
                  Cases involve fictional murder-mystery themes, dramatic tension, and stylized crime-scene imagery
                  intended for teen and adult puzzle enthusiasts (13+). No graphic real-world violence is depicted.
                </p>
              </section>

              <section className="space-y-1.5">
                <h4 className="font-mono font-black text-white uppercase text-xs tracking-wider">
                  3. External Storefront &amp; Partner Links
                </h4>
                <p>
                  Subscription portal links (
                  <a
                    href="https://account.trycorex.store/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 underline inline-flex items-center gap-1"
                  >
                    <span>account.trycorex.store</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  ) and CrossCrime partner links are provided for convenience; transactions and accounts on external
                  domains are governed by their posted terms.
                </p>
              </section>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-3.5 border-t border-neutral-800 bg-[#08080c] flex flex-wrap items-center justify-between gap-2 shrink-0">
          <span className="text-[10px] sm:text-xs font-mono text-neutral-500">
            &copy; 2025&ndash;2026 Investignito &bull; Corex Books. All Rights Reserved.
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono font-black text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-md"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
