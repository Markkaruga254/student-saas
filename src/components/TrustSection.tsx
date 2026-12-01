import { useLanguage } from '../i18n/LanguageContext';

export function TrustSection() {
  const { t } = useLanguage();

  return (
    <section
      id="trust"
      className="border-t border-[#0B1F3A]/10 bg-white py-16 sm:py-24 dark:border-[#FAF7F2]/10 dark:bg-[#0B1F3A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#0F766E] uppercase dark:text-[#2DD4BF]">
            {t.trust.eyebrow}
          </p>
          <h2 className="mt-3 font-editorial text-3xl font-semibold tracking-tight text-[#0B1F3A] text-balance sm:text-4xl dark:text-[#FAF7F2]">
            {t.trust.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#0B1F3A]/75 sm:text-lg dark:text-[#FAF7F2]/75">
            {t.trust.intro}
          </p>
        </div>

        {/* Three honest commitments */}
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {t.trust.commitments.map((item) => (
            <div
              key={item.number}
              className="border-t border-[#0B1F3A]/15 pt-6 dark:border-[#FAF7F2]/15"
            >
              <span className="font-mono text-xs font-medium tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
                {item.number}
              </span>
              <h3 className="mt-2 font-editorial text-xl font-semibold text-[#0B1F3A] dark:text-[#FAF7F2]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#0B1F3A]/75 sm:text-base dark:text-[#FAF7F2]/75">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        {/* Clear explanation of what happens after registering */}
        <div className="mt-14 rounded-2xl border border-[#0B1F3A]/10 bg-[#FAF7F2] p-6 sm:p-10 dark:border-[#FAF7F2]/12 dark:bg-[#071324]">
          <div className="max-w-2xl">
            <h3 className="font-editorial text-2xl font-semibold text-[#0B1F3A] dark:text-[#FAF7F2]">
              {t.trust.afterTitle}
            </h3>
            <p className="mt-2 text-sm text-[#0B1F3A]/75 sm:text-base dark:text-[#FAF7F2]/75">
              {t.trust.afterSubtitle}
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {t.trust.afterSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-xl border border-[#0B1F3A]/10 bg-white p-5 dark:border-[#FAF7F2]/12 dark:bg-[#102642]"
              >
                <span className="font-mono text-xs font-semibold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
                  {step.step}
                </span>
                <h4 className="mt-2 text-base font-semibold text-[#0B1F3A] dark:text-[#FAF7F2]">
                  {step.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#0B1F3A]/75 dark:text-[#FAF7F2]/75">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
