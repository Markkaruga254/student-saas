import { useState, type FormEvent } from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { AudienceRole } from '../i18n/translations';

interface WaitlistSectionProps {
  selectedRole: AudienceRole;
  onRoleChange: (role: AudienceRole) => void;
}

type SubmissionState =
  | { kind: 'idle' }
  | { kind: 'loading' }
  | { kind: 'created'; message: string }
  | { kind: 'duplicate'; message: string }
  | { kind: 'error'; message: string };

export function WaitlistSection({ selectedRole, onRoleChange }: WaitlistSectionProps) {
  const { language, t } = useLanguage();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [organizationOrRoute, setOrganizationOrRoute] = useState('');
  const [submission, setSubmission] = useState<SubmissionState>({ kind: 'idle' });

  const activeRoleConfig =
    t.waitlist.roles.find((r) => r.role === selectedRole) ?? t.waitlist.roles[0];

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmission({ kind: 'loading' });

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: selectedRole,
          fullName,
          email,
          phone,
          neighborhood,
          organizationOrRoute,
          language,
        }),
      });

      const data = (await response.json()) as {
        status?: string;
        message?: string;
      };

      if (!response.ok) {
        setSubmission({
          kind: 'error',
          message: data.message ?? t.waitlist.errorFallback,
        });
        return;
      }

      if (data.status === 'duplicate') {
        setSubmission({
          kind: 'duplicate',
          message: data.message ?? t.waitlist.duplicateMessage,
        });
        return;
      }

      setSubmission({
        kind: 'created',
        message: data.message ?? t.waitlist.successMessage,
      });
    } catch {
      setSubmission({
        kind: 'error',
        message: t.waitlist.errorFallback,
      });
    }
  };

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setNeighborhood('');
    setOrganizationOrRoute('');
    setSubmission({ kind: 'idle' });
  };

  return (
    <section
      id="waitlist"
      className="border-t border-[#0B1F3A]/10 bg-[#0B1F3A] py-16 text-[#FAF7F2] sm:py-24 dark:border-[#FAF7F2]/10 dark:bg-[#071324]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left invitation */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#F59E0B] uppercase">
              {t.waitlist.eyebrow}
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold tracking-tight text-[#FAF7F2] text-balance sm:text-4xl">
              {t.waitlist.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#FAF7F2]/85 sm:text-lg">
              {t.waitlist.intro}
            </p>

            <div className="mt-8 border-t border-[#FAF7F2]/15 pt-6">
              <p className="text-sm font-medium text-[#FAF7F2]/90">{activeRoleConfig.helper}</p>
            </div>
          </div>

          {/* Right registration card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#0B1F3A]/10 bg-[#FAF7F2] p-6 text-[#0B1F3A] sm:p-9 dark:border-[#FAF7F2]/12 dark:bg-[#102642] dark:text-[#FAF7F2]">
              {submission.kind === 'created' || submission.kind === 'duplicate' ? (
                <div className="py-4" role="status" aria-live="polite">
                  <div className="flex items-start gap-3">
                    {submission.kind === 'created' ? (
                      <CheckCircle2
                        className="mt-0.5 h-6 w-6 shrink-0 text-[#0F766E] dark:text-[#2DD4BF]"
                        aria-hidden="true"
                      />
                    ) : (
                      <Info
                        className="mt-0.5 h-6 w-6 shrink-0 text-[#F59E0B]"
                        aria-hidden="true"
                      />
                    )}
                    <div>
                      <h3 className="font-editorial text-2xl font-semibold text-[#0B1F3A] dark:text-[#FAF7F2]">
                        {submission.kind === 'created'
                          ? t.waitlist.successTitle
                          : t.waitlist.duplicateTitle}
                      </h3>
                      <p className="mt-2 text-base leading-relaxed text-[#0B1F3A]/85 dark:text-[#FAF7F2]/85">
                        {submission.message}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-7 inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#0B1F3A]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] transition-colors duration-150 hover:border-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-[#FAF7F2] dark:border-[#FAF7F2]/20 dark:bg-[#0B1F3A] dark:text-[#FAF7F2] dark:hover:border-[#F59E0B] dark:hover:bg-[#F59E0B] dark:hover:text-[#0B1F3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488]"
                  >
                    {t.waitlist.resetAction}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div>
                    <label className="block text-xs font-semibold tracking-wide text-[#0B1F3A]/75 uppercase dark:text-[#FAF7F2]/75">
                      {t.waitlist.rolePrompt}
                    </label>
                    <div
                      className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3"
                      role="radiogroup"
                      aria-label={t.waitlist.rolePrompt}
                    >
                      {t.waitlist.roles.map((r) => {
                        const isSelected = r.role === selectedRole;
                        return (
                          <button
                            key={r.role}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            onClick={() => onRoleChange(r.role)}
                            className={`min-h-[44px] rounded-lg border px-3 py-2.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D9488] sm:text-sm ${
                              isSelected
                                ? 'border-[#0B1F3A] bg-[#0B1F3A] text-[#FAF7F2] dark:border-[#F59E0B] dark:bg-[#F59E0B] dark:text-[#0B1F3A]'
                                : 'border-[#0B1F3A]/15 bg-white text-[#0B1F3A] hover:border-[#0B1F3A]/40 dark:border-[#FAF7F2]/15 dark:bg-[#0B1F3A] dark:text-[#FAF7F2] dark:hover:border-[#FAF7F2]/35'
                            }`}
                          >
                            {r.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="waitlist-full-name"
                        className="block text-sm font-medium text-[#0B1F3A] dark:text-[#FAF7F2]"
                      >
                        {t.waitlist.fields.fullNameLabel} *
                      </label>
                      <input
                        id="waitlist-full-name"
                        name="fullName"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={t.waitlist.fields.fullNamePlaceholder}
                        className="mt-1.5 w-full min-h-[44px] rounded-lg border border-[#0B1F3A]/20 bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-[#0B1F3A]/40 focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 dark:border-[#FAF7F2]/15 dark:bg-[#071324] dark:text-[#FAF7F2] dark:placeholder:text-[#FAF7F2]/40 dark:focus:border-[#2DD4BF]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="waitlist-email"
                        className="block text-sm font-medium text-[#0B1F3A] dark:text-[#FAF7F2]"
                      >
                        {t.waitlist.fields.emailLabel} *
                      </label>
                      <input
                        id="waitlist-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.waitlist.fields.emailPlaceholder}
                        className="mt-1.5 w-full min-h-[44px] rounded-lg border border-[#0B1F3A]/20 bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-[#0B1F3A]/40 focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 dark:border-[#FAF7F2]/15 dark:bg-[#071324] dark:text-[#FAF7F2] dark:placeholder:text-[#FAF7F2]/40 dark:focus:border-[#2DD4BF]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="waitlist-neighborhood"
                        className="block text-sm font-medium text-[#0B1F3A] dark:text-[#FAF7F2]"
                      >
                        {t.waitlist.fields.neighborhoodLabel} *
                      </label>
                      <input
                        id="waitlist-neighborhood"
                        name="neighborhood"
                        type="text"
                        required
                        value={neighborhood}
                        onChange={(e) => setNeighborhood(e.target.value)}
                        placeholder={t.waitlist.fields.neighborhoodPlaceholder}
                        className="mt-1.5 w-full min-h-[44px] rounded-lg border border-[#0B1F3A]/20 bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-[#0B1F3A]/40 focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 dark:border-[#FAF7F2]/15 dark:bg-[#071324] dark:text-[#FAF7F2] dark:placeholder:text-[#FAF7F2]/40 dark:focus:border-[#2DD4BF]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="waitlist-phone"
                        className="block text-sm font-medium text-[#0B1F3A] dark:text-[#FAF7F2]"
                      >
                        {t.waitlist.fields.phoneLabel}
                      </label>
                      <input
                        id="waitlist-phone"
                        name="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.waitlist.fields.phonePlaceholder}
                        className="mt-1.5 w-full min-h-[44px] rounded-lg border border-[#0B1F3A]/20 bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-[#0B1F3A]/40 focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 dark:border-[#FAF7F2]/15 dark:bg-[#071324] dark:text-[#FAF7F2] dark:placeholder:text-[#FAF7F2]/40 dark:focus:border-[#2DD4BF]"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="waitlist-org"
                      className="block text-sm font-medium text-[#0B1F3A] dark:text-[#FAF7F2]"
                    >
                      {activeRoleConfig.orgLabel}
                    </label>
                    <input
                      id="waitlist-org"
                      name="organizationOrRoute"
                      type="text"
                      value={organizationOrRoute}
                      onChange={(e) => setOrganizationOrRoute(e.target.value)}
                      placeholder={activeRoleConfig.orgPlaceholder}
                      className="mt-1.5 w-full min-h-[44px] rounded-lg border border-[#0B1F3A]/20 bg-white px-3.5 py-2.5 text-sm text-[#0B1F3A] placeholder:text-[#0B1F3A]/40 focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 dark:border-[#FAF7F2]/15 dark:bg-[#071324] dark:text-[#FAF7F2] dark:placeholder:text-[#FAF7F2]/40 dark:focus:border-[#2DD4BF]"
                    />
                  </div>

                  {submission.kind === 'error' && (
                    <p
                      role="alert"
                      className="mt-4 rounded-lg border border-red-700/20 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-900 dark:border-red-400/30 dark:bg-red-950/50 dark:text-red-200"
                    >
                      {submission.message}
                    </p>
                  )}

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={submission.kind === 'loading'}
                      className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#0D9488] px-6 py-3 text-sm font-bold text-white transition-colors duration-150 hover:bg-[#0F766E] disabled:opacity-60 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F3A] dark:focus-visible:outline-[#FAF7F2]"
                    >
                      {submission.kind === 'loading'
                        ? t.waitlist.submitLoading
                        : t.waitlist.submitIdle}
                    </button>

                    <p className="text-xs leading-relaxed text-[#0B1F3A]/65 sm:max-w-xs sm:text-right dark:text-[#FAF7F2]/65">
                      {t.waitlist.privacyNote}
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
