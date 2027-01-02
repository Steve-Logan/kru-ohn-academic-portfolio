"use client";

import { useMemo, useState } from "react";
import {
  Award,
  BookOpenCheck,
  Building2,
  CalendarClock,
  ClipboardCheck,
  ExternalLink,
  FileCog,
  FileUp,
  FlaskConical,
  Gamepad2,
  GraduationCap,
  Landmark,
  LayoutGrid,
  ListChecks,
  Sparkles,
} from "lucide-react";
import {
  portfolioData,
  type WebAppCategory,
  type WebAppTool,
} from "@/data/portfolioData";

const iconMap: Record<WebAppTool["icon"], typeof Award> = {
  certificate: Award,
  file: FileCog,
  exam: ClipboardCheck,
  chemistry: FlaskConical,
  timetable: CalendarClock,
  survey: ListChecks,
  iqa: FileUp,
  smte: GraduationCap,
  school: Landmark,
  curriculum: BookOpenCheck,
  academic: Building2,
  gamepad: Gamepad2,
  sparkles: Sparkles,
};

const accentMap: Record<WebAppTool["icon"], string> = {
  certificate: "bg-amber-50 text-amber-800 border-amber-200",
  file: "bg-sky-50 text-sky-800 border-sky-200",
  exam: "bg-emerald-50 text-emerald-800 border-emerald-200",
  chemistry: "bg-cyan-50 text-cyan-800 border-cyan-200",
  timetable: "bg-violet-50 text-violet-800 border-violet-200",
  survey: "bg-teal-50 text-teal-800 border-teal-200",
  iqa: "bg-orange-50 text-orange-800 border-orange-200",
  smte: "bg-blue-50 text-blue-800 border-blue-200",
  school: "bg-rose-50 text-rose-800 border-rose-200",
  curriculum: "bg-lime-50 text-lime-800 border-lime-200",
  academic: "bg-indigo-50 text-indigo-800 border-indigo-200",
  gamepad: "bg-fuchsia-50 text-fuchsia-800 border-fuchsia-200",
  sparkles: "bg-slate-100 text-slate-800 border-slate-200",
};

const CATEGORIES: ("ทั้งหมด" | WebAppCategory)[] = [
  "ทั้งหมด",
  "การสอน/ข้อสอบ",
  "งานวิชาการ/หลักสูตร",
  "เครื่องมือครู",
];

interface WebAppsSectionProps {
  compact?: boolean;
}

export function WebAppsSection({ compact = false }: WebAppsSectionProps) {
  const { webApps } = portfolioData;
  const [selected, setSelected] = useState<"ทั้งหมด" | WebAppCategory>(
    "ทั้งหมด"
  );

  const filteredApps = useMemo(() => {
    if (selected === "ทั้งหมด") return webApps;
    return webApps.filter((app) => app.category === selected);
  }, [webApps, selected]);

  return (
    <section
      aria-labelledby="webapps-hub-heading"
      className={
        compact
          ? "rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white shadow-sm sm:p-7"
          : "deferred-section border-y border-slate-200 bg-slate-900 py-12 text-white sm:py-14"
      }
    >
      <div className={compact ? "" : "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-sky-300 uppercase">
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              Web Apps &amp; Teacher Tools
            </p>
            <h2
              id="webapps-hub-heading"
              className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              แถบรวบรวมเครื่องมือ Web App ที่พัฒนาขึ้น
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-300">
              คลิกเพื่อเปิดใช้งานเครื่องมือออนไลน์สำหรับการจัดการเรียนรู้ งานวิชาการ หลักสูตร และงานประเมินได้ทันที
            </p>
          </div>
          <span className="inline-flex w-fit items-center rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-xs font-bold text-sky-200">
            {webApps.length} เครื่องมือพร้อมใช้งาน
          </span>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="กรองหมวดหมู่เครื่องมือ Web App"
          className="mt-5 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                aria-pressed={active}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:text-sm ${
                  active
                    ? "bg-sky-500 text-slate-950"
                    : "border border-slate-700 bg-slate-800 text-slate-200 hover:border-sky-400/60 hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredApps.map((app) => {
            const Icon = iconMap[app.icon];
            const badgeStyle = accentMap[app.icon];
            return (
              <a
                key={app.id}
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-xl border border-slate-700 bg-slate-800/90 p-5 transition-all hover:-translate-y-0.5 hover:border-sky-400 hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border ${badgeStyle}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-slate-600 bg-slate-900/70 px-2.5 py-0.5 text-xs font-semibold text-slate-200">
                    {app.shortTag}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold text-white transition-colors group-hover:text-sky-300">
                  {app.name}
                </h3>

                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {app.description}
                </p>

                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-sky-300 transition-colors group-hover:text-white">
                  เปิดใช้งาน Web App
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
