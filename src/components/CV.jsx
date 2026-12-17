import React from 'react';
import { portfolioData } from '../data/portfolioData';

export const CV = ({ lang }) => {
  const { profile } = portfolioData;

  const personal = [
    { labelId: 'Tempat, Tanggal Lahir', labelEn: 'Place, Date of Birth', valueId: 'Malang, 13 Agustus 2004', valueEn: 'Malang, August 13, 2004' },
    { labelId: 'Alamat', labelEn: 'Address', value: 'Jl. Ikan Kakap No. 41 RT 02 RW 06, Malang' },
    { labelId: 'Nomor Telepon', labelEn: 'Phone', value: '085157556860' },
    { labelId: 'Jenis Kelamin', labelEn: 'Gender', valueId: 'Laki-laki', valueEn: 'Male' },
    { labelId: 'Agama', labelEn: 'Religion', valueId: 'Islam', valueEn: 'Islam' },
    { labelId: 'Kewarganegaraan', labelEn: 'Nationality', valueId: 'Indonesia', valueEn: 'Indonesian' },
    { labelId: 'Email', labelEn: 'Email', value: 'feriyusgiantoro@gmail.com' },
  ];

  const education = [
    { school: 'Universitas Muhammadiyah Malang', periodId: '2023 — Sekarang', periodEn: '2023 — Present', noteId: 'S1 (sedang menempuh)', noteEn: 'Undergraduate (ongoing)' },
    { school: 'SMKN 4 Malang', periodId: '2020 — 2023', periodEn: '2020 — 2023', noteId: '', noteEn: '' },
    { school: 'SMPN 11 Malang', periodId: '2017 — 2020', periodEn: '2017 — 2020', noteId: '', noteEn: '' },
    { school: 'SDN Tunjungsekar 3 Malang', periodId: '2011 — 2017', periodEn: '2011 — 2017', noteId: '', noteEn: '' },
  ];

  const experience = [
    {
      roleId: 'Pengolah Data Pegawai (Magang)',
      roleEn: 'Employee Data Processor (Intern)',
      place: 'Sekretariat Wakil Presiden RI',
      periodId: '2022 — 2023',
      periodEn: '2022 — 2023',
      descId: 'Mengolah dan mengelola data pegawai selama masa magang.',
      descEn: 'Processed and managed employee data during the internship period.',
    },
    {
      roleId: 'Anggota Infokom',
      roleEn: 'Infokom Member',
      place: 'UKM E-Sport UMM',
      periodId: '2023 — Sekarang',
      periodEn: '2023 — Present',
      descId: 'Anggota divisi informasi dan komunikasi UKM E-Sport Universitas Muhammadiyah Malang.',
      descEn: 'Member of the information and communication division at UMM E-Sport student organization.',
    },
  ];

  const hobbies = [
    { id: 'Baca Buku', en: 'Reading' },
    { id: 'Gaming', en: 'Gaming' },
  ];

  return (
    <section id="cv" className="py-24 sm:py-28 border-t border-rule">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        <div className="max-w-2xl">
          <div className="eyebrow">06 — CV</div>
          <h2 className="mt-5 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight text-ink">
            Curriculum <em className="italic text-accent">Vitae.</em>
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
            {lang === 'id'
              ? 'Ringkasan data pribadi, pendidikan, pengalaman, dan minat.'
              : 'A summary of personal details, education, experience, and interests.'}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          <div className="lg:col-span-5 space-y-10">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted pb-3 border-b border-ink">
                {lang === 'id' ? 'Data Pribadi' : 'Personal Details'}
              </div>
              <dl className="divide-y divide-rule">
                {personal.map((item, idx) => (
                  <div key={idx} className="py-3 grid grid-cols-3 gap-4">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted col-span-1">
                      {lang === 'id' ? item.labelId : item.labelEn}
                    </dt>
                    <dd className="text-sm text-ink-soft col-span-2 break-words">
                      {item.value || (lang === 'id' ? item.valueId : item.valueEn)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted pb-3 border-b border-ink">
                {lang === 'id' ? 'Hobi' : 'Hobbies'}
              </div>
              <div className="pt-4 flex flex-wrap gap-2">
                {hobbies.map((h, idx) => (
                  <span key={idx} className="px-3 py-1.5 border border-rule text-sm text-ink-soft">
                    {lang === 'id' ? h.id : h.en}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted pb-3 border-b border-ink">
                {lang === 'id' ? 'Kontak' : 'Contact'}
              </div>
              <div className="pt-4 space-y-2 text-sm text-ink-soft">
                <p><span className="text-ink-muted font-mono text-[10px] uppercase tracking-[0.1em] mr-2">Tel</span>085157556860</p>
                <p><span className="text-ink-muted font-mono text-[10px] uppercase tracking-[0.1em] mr-2">Email</span>
                  <a href={`mailto:${profile.email}`} className="hover:text-accent transition-colors">{profile.email}</a>
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-10">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted pb-3 border-b border-ink">
                {lang === 'id' ? 'Pendidikan' : 'Education'}
              </div>
              <div className="divide-y divide-rule">
                {education.map((edu, idx) => (
                  <div key={idx} className="py-5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                    <div>
                      <h3 className="font-serif text-lg text-ink">{edu.school}</h3>
                      {(edu.noteId || edu.noteEn) && (
                        <p className="mt-1 text-[13px] text-ink-soft">{lang === 'id' ? edu.noteId : edu.noteEn}</p>
                      )}
                    </div>
                    <span className="font-mono text-[11px] text-ink-muted shrink-0">
                      {lang === 'id' ? edu.periodId : edu.periodEn}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted pb-3 border-b border-ink">
                {lang === 'id' ? 'Pengalaman' : 'Experience'}
              </div>
              <div className="divide-y divide-rule">
                {experience.map((exp, idx) => (
                  <div key={idx} className="py-5">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                      <div>
                        <h3 className="font-serif text-lg text-ink">{lang === 'id' ? exp.roleId : exp.roleEn}</h3>
                        <p className="mt-1 text-sm text-accent">{exp.place}</p>
                      </div>
                      <span className="font-mono text-[11px] text-ink-muted shrink-0">
                        {lang === 'id' ? exp.periodId : exp.periodEn}
                      </span>
                    </div>
                    <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">
                      {lang === 'id' ? exp.descId : exp.descEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
