"use client";

import { useRef, useState } from "react";
import {
  Award,
  CalendarDays,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileCheck2,
  FileSpreadsheet,
  FolderCheck,
  FolderOpen,
  PlayCircle,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { portfolioData, type EvaluationDoc } from "@/data/portfolioData";
import { QrCodeCard } from "@/components/QrCodeCard";

function StatusBadge({ status }: { status: EvaluationDoc["status"] }) {
  if (status === "อนุมัติแล้ว") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
        {status}
      </span>
    );
  }
  if (status === "พร้อมตรวจสอบ") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-xs font-bold text-sky-800">
        <FolderCheck className="h-3.5 w-3.5" aria-hidden="true" />
        {status}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-amber-900">
      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
      {status}
    </span>
  );
}

function DocCard({ doc }: { doc: EvaluationDoc }) {
  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-sky-300 hover:shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-md bg-slate-900 px-2.5 py-1 text-xs font-bold text-white">
          {doc.code}
        </span>
        <StatusBadge status={doc.status} />
      </div>
      <h3 className="mt-3.5 text-base font-bold leading-snug text-slate-900">
        {doc.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-700">
        {doc.description}
      </p>
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
        <span className="text-xs font-semibold text-slate-600">
          อัปเดต: {doc.updatedAt}
        </span>
        <a
          href={doc.driveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-sky-700 px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
        >
          {doc.driveUrl.startsWith("/resources/")
            ? "เปิดเอกสาร / พิมพ์ PDF"
            : "เปิดเอกสาร"}
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export default function EvaluationPage() {
  const { evaluations, dpaSubmissionK2, profile } = portfolioData;
  const defaultYear =
    evaluations.find((ev) => ev.year === "2570")?.year ?? evaluations[0].year;
  const [selectedYear, setSelectedYear] = useState(defaultYear);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let nextIdx = idx;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % evaluations.length;
    else if (e.key === "ArrowLeft")
      nextIdx = (idx - 1 + evaluations.length) % evaluations.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = evaluations.length - 1;
    else return;

    e.preventDefault();
    const target = evaluations[nextIdx];
    setSelectedYear(target.year);
    tabRefs.current[nextIdx]?.focus();
    tabRefs.current[nextIdx]?.scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header */}
      <div className="rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white shadow-sm sm:p-10">
        <p className="text-xs font-bold tracking-widest text-sky-300 uppercase">
          Committee Evaluation Hub · e-PA / SAR
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          ศูนย์เอกสารประเมินผลการปฏิบัติงาน (วPA / SAR / เลื่อนเงินเดือน)
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
          จัดทำขึ้นสำหรับคณะกรรมการประเมินเพื่อความสะดวกในการตรวจสอบเอกสารหลักฐานของ{" "}
          <strong className="font-bold text-white">{profile.fullName}</strong>{" "}
          ({profile.academicRank}) แยกหมวดหมู่ตามปีงบประมาณอย่างชัดเจน
        </p>
      </div>

      {/* Year Tabs */}
      <div className="mt-8 border-b border-slate-200">
        <div
          role="tablist"
          aria-label="เลือกปีงบประมาณการประเมิน"
          className="no-scrollbar flex gap-2 overflow-x-auto"
        >
          {evaluations.map((ev, idx) => {
            const active = selectedYear === ev.year;
            return (
              <button
                key={ev.year}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`eval-tab-${ev.year}`}
                type="button"
                role="tab"
                aria-selected={active}
                tabIndex={active ? 0 : -1}
                onClick={() => setSelectedYear(ev.year)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`inline-flex shrink-0 items-center gap-2 px-5 py-3.5 text-sm font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-600 sm:text-base ${
                  active
                    ? "text-sky-800"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <CalendarDays className="h-4 w-4" aria-hidden="true" />
                ปีงบประมาณ {ev.year}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Panels */}
      {evaluations.map((ev) => {
        const active = selectedYear === ev.year;
        return (
          <div
            key={ev.year}
            role="tabpanel"
            aria-labelledby={`eval-tab-${ev.year}`}
            hidden={!active}
            tabIndex={active ? 0 : undefined}
          >
            {active && (
              <div className="mt-8 space-y-12">
                {/* Summary Banner */}
                <div className="rounded-xl border border-sky-200 bg-sky-50 p-5">
                  <p className="text-sm font-bold text-sky-900">
                    {ev.fiscalLabel}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-800">
                    {ev.summaryNote}
                  </p>
                </div>

                {/* Section 1: วPA */}
                <section aria-labelledby={`pa-heading-${ev.year}`}>
                  <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-white">
                      <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h2
                        id={`pa-heading-${ev.year}`}
                        className="text-xl font-bold text-slate-900 sm:text-2xl"
                      >
                        1. การประเมินผลการพัฒนางานตามข้อตกลง (วPA)
                      </h2>
                      <p className="text-xs font-medium text-slate-600 sm:text-sm">
                        เอกสารแบบ PA 1 (ข้อตกลง) · PA 2 (รายงานผลและร่องรอย) · PA 3 (สรุปผล)
                      </p>
                    </div>
                  </div>
                  <div className="mt-6 grid gap-5 md:grid-cols-3">
                    {ev.pa.map((doc) => (
                      <DocCard key={doc.id} doc={doc} />
                    ))}
                  </div>
                </section>

                {/* Section 2: SAR / IQA */}
                <section aria-labelledby={`sar-heading-${ev.year}`}>
                  <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-700 text-white">
                      <FileSpreadsheet className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h2
                        id={`sar-heading-${ev.year}`}
                        className="text-xl font-bold text-slate-900 sm:text-2xl"
                      >
                        2. รายงานการประเมินตนเองและการประกันคุณภาพ (SAR / IQA)
                      </h2>
                      <p className="text-xs font-medium text-slate-600 sm:text-sm">
                        เอกสารรายงานผลตามมาตรฐานการศึกษาและการประกันคุณภาพภายใน
                      </p>
                    </div>
                  </div>
                  <div className="mt-6 grid gap-5 md:grid-cols-2">
                    {ev.sar.map((doc) => (
                      <DocCard key={doc.id} doc={doc} />
                    ))}
                  </div>
                </section>

                {/* Section 3: Salary Evaluation */}
                <section aria-labelledby={`salary-heading-${ev.year}`}>
                  <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-700 text-white">
                      <TrendingUp className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h2
                        id={`salary-heading-${ev.year}`}
                        className="text-xl font-bold text-slate-900 sm:text-2xl"
                      >
                        3. รายงานผลการปฏิบัติงานเพื่อเลื่อนเงินเดือน (รอบ 1 & รอบ 2)
                      </h2>
                      <p className="text-xs font-medium text-slate-600 sm:text-sm">
                        แบ่งตามรอบการประเมินผลการปฏิบัติราชการประจำปีงบประมาณ {ev.year}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-8 lg:grid-cols-2">
                    {/* Round 1 */}
                    <div>
                      <h3 className="mb-3 inline-flex items-center gap-2 rounded-lg bg-slate-100 border border-slate-200 px-3 py-1.5 text-sm font-bold text-slate-900">
                        รอบที่ 1 (1 ต.ค. – 31 มี.ค.)
                      </h3>
                      <div className="space-y-4">
                        {ev.salary.round1.map((doc) => (
                          <DocCard key={doc.id} doc={doc} />
                        ))}
                      </div>
                    </div>

                    {/* Round 2 */}
                    <div>
                      <h3 className="mb-3 inline-flex items-center gap-2 rounded-lg bg-slate-100 border border-slate-200 px-3 py-1.5 text-sm font-bold text-slate-900">
                        รอบที่ 2 (1 เม.ย. – 30 ก.ย.)
                      </h3>
                      <div className="space-y-4">
                        {ev.salary.round2.map((doc) => (
                          <DocCard key={doc.id} doc={doc} />
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            )}
          </div>
        );
      })}

      {/* DPA K2 Historical Submission Database */}
      <section
        id="dpa-k2-archive"
        aria-labelledby="dpa-k2-heading"
        className="deferred-section scroll-reveal mt-16 scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
      >
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              ฐานข้อมูลยื่นวิทยฐานะ คศ. 2 · {dpaSubmissionK2.submittedDate}
            </div>
            <h2
              id="dpa-k2-heading"
              className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              {dpaSubmissionK2.title}
            </h2>
            <p className="mt-1.5 text-sm font-semibold text-sky-800">
              {dpaSubmissionK2.rankRequested}
            </p>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-700">
              {dpaSubmissionK2.subjectName} ({dpaSubmissionK2.subjectCode}) ·{" "}
              {dpaSubmissionK2.grade} · {dpaSubmissionK2.unitName} ·{" "}
              {dpaSubmissionK2.lessonTitle}
            </p>
          </div>
          <a
            href={dpaSubmissionK2.folderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-sky-700"
          >
            <FolderOpen className="h-4 w-4" aria-hidden="true" />
            เปิดโฟลเดอร์ DPA บน Drive
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Quantitative T-score Summary + Visual Comparison Bar Chart */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-bold text-slate-600">ก่อนเรียน (Average T-score)</p>
            <p className="mt-1 text-3xl font-bold text-slate-900">
              {dpaSubmissionK2.outcomeSummary.preTScore}
            </p>
          </div>
          <div className="rounded-xl border border-sky-200 bg-sky-50 p-4">
            <p className="text-xs font-bold text-sky-800">หลังเรียน (Average T-score)</p>
            <p className="mt-1 text-3xl font-bold text-sky-900">
              {dpaSubmissionK2.outcomeSummary.postTScore}
            </p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <p className="text-xs font-bold text-emerald-800">คะแนนทีเฉลี่ยเพิ่มขึ้น</p>
            <p className="mt-1 text-3xl font-bold text-emerald-900">
              {dpaSubmissionK2.outcomeSummary.diffTScore}
            </p>
          </div>
          <div className="rounded-xl border border-emerald-300 bg-emerald-700 p-4 text-white">
            <p className="text-xs font-bold text-emerald-100">ร้อยละการพัฒนาเพิ่มขึ้น</p>
            <p className="mt-1 text-3xl font-bold">
              {dpaSubmissionK2.outcomeSummary.percentGain}
            </p>
          </div>
        </div>

        {/* Visual Bar Chart */}
        <div
          role="img"
          aria-label={`กราฟเปรียบเทียบคะแนนเฉลี่ย T-score ก่อนเรียน ${dpaSubmissionK2.outcomeSummary.preTScore} และหลังเรียน ${dpaSubmissionK2.outcomeSummary.postTScore} เพิ่มขึ้น ${dpaSubmissionK2.outcomeSummary.percentGain}`}
          className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-700">
            <span>แผนภูมิเปรียบเทียบคะแนนเฉลี่ย T-score (เต็ม 70 สำหรับการแสดงสัดส่วน)</span>
            <span className="text-emerald-800">พัฒนาเพิ่มขึ้น {dpaSubmissionK2.outcomeSummary.diffTScore} ({dpaSubmissionK2.outcomeSummary.percentGain})</span>
          </div>
          <div className="mt-4 space-y-3">
            <div>
              <div className="mb-1 flex justify-between text-xs font-bold text-slate-700">
                <span>ก่อนเรียน (Pre-test)</span>
                <span>{dpaSubmissionK2.outcomeSummary.preTScore}</span>
              </div>
              <div className="h-5 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-slate-600 transition-all"
                  style={{ width: `${(Number(dpaSubmissionK2.outcomeSummary.preTScore) / 70) * 100}%` }}
                />
              </div>
            </div>
            <div>
              <div className="mb-1 flex justify-between text-xs font-bold text-sky-900">
                <span>หลังเรียน (Post-test)</span>
                <span>{dpaSubmissionK2.outcomeSummary.postTScore}</span>
              </div>
              <div className="h-5 w-full overflow-hidden rounded-full bg-sky-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-600 to-emerald-600 transition-all"
                  style={{ width: `${(Number(dpaSubmissionK2.outcomeSummary.postTScore) / 70) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <p className="mt-3 flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-700">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-sky-700"
            aria-hidden="true"
          />
          <span>
            {dpaSubmissionK2.outcomeSummary.note} · สงวนการเผยแพร่สำเนาบัตรประชาชน,
            ใบประกอบวิชาชีพ และ ก.พ. 7 บนหน้าเว็บไซต์สาธารณะ
          </span>
        </p>

        {/* Artifact Cards */}
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {dpaSubmissionK2.artifacts.map((art) => {
            const isVideo = art.category === "คลิปวิดีโอ";
            return (
              <article
                key={art.id}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-sky-300 hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md bg-slate-900 px-2.5 py-1 text-xs font-bold text-white">
                    {isVideo && (
                      <PlayCircle className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                    )}
                    {art.code}
                  </span>
                  <span className="text-xs font-bold text-sky-800">
                    {art.category}
                  </span>
                </div>
                <h3 className="mt-3.5 text-base font-bold leading-snug text-slate-900">
                  {art.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-700">
                  {art.description}
                </p>
                <div className="mt-4 border-t border-slate-100 pt-3.5">
                  <a
                    href={art.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-sky-700 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-slate-900"
                  >
                    {isVideo ? "เปิดรับชมบน Google Drive" : "เปิดเอกสารบน Google Drive"}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* QR Code Card for Binders & Presentations */}
      <div className="mt-10">
        <QrCodeCard
          url="https://kru-ohn-academic-portfolio.vercel.app/evaluation"
          title="QR Code หน้าประเมิน วPA / SAR (สำหรับคณะกรรมการ)"
          description="ดาวน์โหลดภาพ QR Code ไปแปะบนปกเล่ม PA 1/2/3 หรือสไลด์นำเสนอ เพื่อให้คณะกรรมการสแกนเข้าดูเอกสารหลักฐานได้ทันที"
        />
      </div>
    </div>
  );
}
