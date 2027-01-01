"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Cpu,
  ExternalLink,
  FlaskConical,
  Github,
  Lightbulb,
  Users,
} from "lucide-react";
import { portfolioData, type InnovationItem } from "@/data/portfolioData";
import { WebAppsSection } from "@/components/WebAppsSection";

type InnovationFilter = "ทั้งหมด" | InnovationItem["category"];

const FILTERS: { value: InnovationFilter; label: string }[] = [
  { value: "ทั้งหมด", label: "ทั้งหมด" },
  { value: "Web App / AI Tool", label: "Web App / AI Tool" },
  { value: "Classroom Action Research", label: "วิจัยในชั้นเรียน (CAR)" },
  { value: "Student Mentoring", label: "ที่ปรึกษาโครงงานนักเรียน" },
];

function getCategoryMeta(category: InnovationItem["category"]) {
  switch (category) {
    case "Web App / AI Tool":
      return {
        label: "Web App / AI Tool",
        icon: Cpu,
        badge: "bg-sky-50 text-sky-800 border-sky-200",
      };
    case "Classroom Action Research":
      return {
        label: "วิจัยในชั้นเรียน (CAR)",
        icon: FlaskConical,
        badge: "bg-emerald-50 text-emerald-800 border-emerald-200",
      };
    case "Student Mentoring":
      return {
        label: "ที่ปรึกษาโครงงานนักเรียน",
        icon: Users,
        badge: "bg-amber-50 text-amber-900 border-amber-200",
      };
  }
}

export default function InnovationsPage() {
  const [selected, setSelected] = useState<InnovationFilter>("ทั้งหมด");

  const items = useMemo(() => {
    if (selected === "ทั้งหมด") return portfolioData.innovations;
    return portfolioData.innovations.filter((i) => i.category === selected);
  }, [selected]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-8">
        <p className="text-xs font-bold tracking-widest text-sky-700 uppercase">
          Innovations & Research
        </p>
        <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          นวัตกรรมเทคโนโลยีการศึกษาและงานวิจัย
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-base">
          รวบรวมผลงานการพัฒนาเว็บแอปพลิเคชัน เครื่องมือปัญญาประดิษฐ์ (AI) สำหรับการสอนเคมี
          งานวิจัยปฏิบัติการในชั้นเรียน (CAR) และการเป็นที่ปรึกษาโครงงานวิทยาศาสตร์ของนักเรียน
        </p>
      </div>

      {/* Live Web App Tools Hub */}
      <div className="mt-8">
        <WebAppsSection compact />
      </div>

      {/* Category Filter */}
      <div
        role="group"
        aria-label="กรองประเภทนวัตกรรมและงานวิจัย"
        className="mt-8 flex flex-wrap gap-2"
      >
        {FILTERS.map((filter) => {
          const active = selected === filter.value;
          return (
            <button
              key={filter.value}
              type="button"
              onClick={() => setSelected(filter.value)}
              aria-pressed={active}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                active
                  ? "bg-slate-900 text-white"
                  : "border border-slate-200 bg-white text-slate-800 hover:bg-slate-100"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {/* Cards Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {items.map((item) => {
          const meta = getCategoryMeta(item.category);
          const Icon = meta.icon;
          const isInternal = item.linkUrl?.startsWith("/");

          return (
            <article
              key={item.id}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-sky-300 hover:shadow-md sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${meta.badge}`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {meta.label}
                </span>
                <span className="text-xs font-bold text-slate-600">
                  ปีการศึกษา {item.year}
                </span>
              </div>

              <h2 className="mt-4 text-xl font-bold leading-snug text-slate-900">
                {item.title}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                {item.summary}
              </p>

              {/* Impact Box */}
              <div className="mt-4 rounded-lg border border-sky-100 bg-sky-50/70 p-4">
                <p className="flex items-center gap-1.5 text-xs font-bold text-sky-900">
                  <Lightbulb className="h-4 w-4 text-sky-700" aria-hidden="true" />
                  ผลลัพธ์และผลกระทบต่อผู้เรียน
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-800">
                  {item.impact}
                </p>
              </div>

              {/* Tags */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-800"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Actions */}
              {(item.linkUrl || item.repoUrl) && (
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
                  {item.linkUrl &&
                    (isInternal ? (
                      <Link
                        href={item.linkUrl}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-sky-700"
                      >
                        {item.linkLabel ?? "ดูรายละเอียด"}
                      </Link>
                    ) : (
                      <a
                        href={item.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-sky-700"
                      >
                        {item.linkLabel ?? "เปิดดูผลงาน"}
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ))}

                  {item.repoUrl && (
                    <a
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-800 transition-colors hover:bg-slate-100"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      Source Code
                    </a>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
