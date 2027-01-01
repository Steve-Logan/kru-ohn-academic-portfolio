import {
  Award,
  ClipboardCheck,
  ExternalLink,
  FileCog,
  LayoutGrid,
  Sparkles,
} from "lucide-react";
import { portfolioData, type WebAppTool } from "@/data/portfolioData";

const iconMap = {
  certificate: Award,
  file: FileCog,
  exam: ClipboardCheck,
  sparkles: Sparkles,
};

const accentMap: Record<WebAppTool["icon"], string> = {
  certificate: "bg-amber-50 text-amber-800 border-amber-200",
  file: "bg-sky-50 text-sky-800 border-sky-200",
  exam: "bg-emerald-50 text-emerald-800 border-emerald-200",
  sparkles: "bg-indigo-50 text-indigo-800 border-indigo-200",
};

interface WebAppsSectionProps {
  compact?: boolean;
}

export function WebAppsSection({ compact = false }: WebAppsSectionProps) {
  const { webApps } = portfolioData;

  return (
    <section
      aria-labelledby="webapps-hub-heading"
      className={
        compact
          ? "rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white shadow-sm sm:p-7"
          : "border-y border-slate-200 bg-slate-900 py-12 text-white sm:py-14"
      }
    >
      <div className={compact ? "" : "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"}>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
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
              คลิกเพื่อเปิดใช้งานเครื่องมือออนไลน์สำหรับการจัดการเรียนรู้ เอกสาร และงานประเมินได้ทันที
            </p>
          </div>
          <span className="inline-flex w-fit items-center rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-xs font-bold text-sky-200">
            {webApps.length} เครื่องมือพร้อมใช้งาน
          </span>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {webApps.map((app) => {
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

                <h3 className="mt-4 text-base font-bold text-white transition-colors group-hover:text-sky-300 sm:text-lg">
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
