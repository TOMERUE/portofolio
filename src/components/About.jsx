import React from 'react';
import { portfolioData } from '../data/portfolioData';

export const About = ({ lang }) => {
  const { aboutStory } = portfolioData;

  const corePillars = [
    {
      titleId: "Game Design & Systems Thinking",
      titleEn: "Game Design & Systems Thinking",
      descId: "Merancang mekanika, loop, dan sistem yang saling terhubung agar gameplay terasa jelas, adiktif, dan seimbang.",
      descEn: "Designing mechanics, loops, and interconnected systems that make gameplay clear, engaging, and balanced."
    },
    {
      titleId: "Dokumentasi GDD Terstruktur",
      titleEn: "Structured GDD Architecture",
      descId: "Menulis dokumen desain yang komprehensif, modular, dan siap digunakan programmer (core loop, state AI, economy, UI/UX).",
      descEn: "Formulating comprehensive, modular, and dev-ready design documents (core loops, AI states, economy, UI/UX)."
    },
    {
      titleId: "Implementasi Teknis & Prototyping",
      titleEn: "Technical Implementation & Prototyping",
      descId: "Menerjemahkan desain menjadi prototype yang bisa dimainkan melalui scripting C#, sistem gameplay, dan iterasi cepat.",
      descEn: "Translating designs into playable prototypes through C# scripting, gameplay systems, and fast iteration."
    }
  ];

  return (
    <section id="about" className="py-24 sm:py-28 border-t border-rule bg-paper-deep/40">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        <div className="max-w-2xl">
          <div className="eyebrow">01 — {lang === 'id' ? 'Tentang' : 'About'}</div>
          <h2 className="mt-5 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight text-ink">
            {lang === 'id' ? (
              <>
                Menerjemahkan ide menjadi{' '}
                <em className="italic text-accent">pengalaman bermain.</em>
              </>
            ) : (
              <>
                Turning ideas into{' '}
                <em className="italic text-accent">playable experiences.</em>
              </>
            )}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
            {lang === 'id'
              ? 'Visi, latar belakang, dan pendekatan saya dalam merancang pengalaman game yang bermakna.'
              : 'My vision, background, and approach to crafting meaningful game experiences.'}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          <div className="lg:col-span-7">
            <div className="space-y-5 text-[15px] leading-relaxed text-ink-soft">
              {(lang === 'id' ? aboutStory.paragraphsId : aboutStory.paragraphsEn).map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <blockquote className="mt-10 border-l-2 border-accent pl-6">
              <p className="font-serif text-lg sm:text-xl italic leading-snug text-ink">
                {lang === 'id' ? aboutStory.quoteId : aboutStory.quoteEn}
              </p>
            </blockquote>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 border-t border-rule pt-7">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                  {lang === 'id' ? 'Desain' : 'Design'}
                </div>
                <p className="mt-2 text-sm text-ink-soft">
                  {lang === 'id'
                    ? 'Riset mekanika, balancing sheet, wireframe UI, dan penulisan GDD.'
                    : 'Mechanics research, balancing sheets, UI wireframes, and GDD writing.'}
                </p>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                  {lang === 'id' ? 'Produksi' : 'Production'}
                </div>
                <p className="mt-2 text-sm text-ink-soft">
                  {lang === 'id'
                    ? 'C# scripting, sistem gameplay, prototyping, dan iterasi fitur.'
                    : 'C# scripting, gameplay systems, prototyping, and feature iteration.'}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted pb-3 border-b border-ink">
              {lang === 'id' ? 'Tiga pilar pendekatan' : 'Three design pillars'}
            </div>

            <ol className="divide-y divide-rule">
              {corePillars.map((pillar, idx) => (
                <li key={idx} className="py-6">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-[11px] text-accent">0{idx + 1}</span>
                    <h3 className="font-serif text-lg text-ink">
                      {lang === 'id' ? pillar.titleId : pillar.titleEn}
                    </h3>
                  </div>
                  <p className="mt-2 pl-8 text-sm leading-relaxed text-ink-soft">
                    {lang === 'id' ? pillar.descId : pillar.descEn}
                  </p>
                </li>
              ))}
            </ol>
          </div>

        </div>
      </div>
    </section>
  );
};
