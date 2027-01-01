"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Award,
  BookMarked,
  CalendarDays,
  Download,
  ExternalLink,
  Medal,
  Plus,
  Search,
  Sparkles,
  Star,
  Trash2,
  Trophy,
  Upload,
  Users,
  X,
} from "lucide-react";
import {
  portfolioData,
  type AwardCategory,
  type AwardItem,
} from "@/data/portfolioData";

const CATEGORIES: AwardCategory[] = [
  "ทั้งหมด",
  "รางวัล/ผลประเมิน",
  "เกียรติบัตรการอบรม",
  "ผลงานทางวิชาการ",
  "ที่ปรึกษา/โครงงาน",
];

const STORAGE_KEY = "kru-ohn-custom-awards-v1";

function getCategoryMeta(category: Exclude<AwardCategory, "ทั้งหมด">) {
  switch (category) {
    case "รางวัล/ผลประเมิน":
      return {
        icon: Trophy,
        badge: "border-amber-200 bg-amber-50 text-amber-900",
      };
    case "เกียรติบัตรการอบรม":
      return {
        icon: Award,
        badge: "border-sky-200 bg-sky-50 text-sky-800",
      };
    case "ผลงานทางวิชาการ":
      return {
        icon: BookMarked,
        badge: "border-emerald-200 bg-emerald-50 text-emerald-800",
      };
    case "ที่ปรึกษา/โครงงาน":
      return {
        icon: Users,
        badge: "border-indigo-200 bg-indigo-50 text-indigo-800",
      };
  }
}

export default function AwardsPage() {
  const [customAwards, setCustomAwards] = useState<AwardItem[]>([]);
  const [selectedCategory, setSelectedCategory] =
    useState<AwardCategory>("ทั้งหมด");
  const [selectedYear, setSelectedYear] = useState("ทุกปี");
  const [query, setQuery] = useState("");

  // Add form state
  const [showAddForm, setShowAddForm] = useState(false);
  const [formTitle, setFormTitle] = useState("");
  const [formCategory, setFormCategory] =
    useState<Exclude<AwardCategory, "ทั้งหมด">>("เกียรติบัตรการอบรม");
  const [formIssuer, setFormIssuer] = useState("");
  const [formYear, setFormYear] = useState("2570");
  const [formDateLabel, setFormDateLabel] = useState("");
  const [formLevel, setFormLevel] = useState("ระดับเขตพื้นที่ฯ");
  const [formDescription, setFormDescription] = useState("");
  const [formDriveUrl, setFormDriveUrl] = useState("");
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");
  const importInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCustomAwards(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persistCustom = (next: AwardItem[]) => {
    setCustomAwards(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  };

  const allAwards = useMemo<AwardItem[]>(
    () => [...customAwards, ...portfolioData.awards],
    [customAwards]
  );

  const availableYears = useMemo(() => {
    const set = new Set<string>();
    allAwards.forEach((a) => set.add(a.year));
    return Array.from(set).sort((a, b) => Number(b) - Number(a));
  }, [allAwards]);

  const filteredAwards = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allAwards.filter((item) => {
      const matchCat =
        selectedCategory === "ทั้งหมด" || item.category === selectedCategory;
      const matchYear =
        selectedYear === "ทุกปี" || item.year === selectedYear;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.issuer.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        (item.level ?? "").toLowerCase().includes(q);
      return matchCat && matchYear && matchQuery;
    });
  }, [allAwards, selectedCategory, selectedYear, query]);

  const handleAddAward = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    setFormSuccess("");

    if (!formTitle.trim() || !formIssuer.trim()) {
      setFormError("กรุณากรอกชื่อเกียรติบัตร/รางวัล และหน่วยงานผู้ออกเอกสาร");
      return;
    }
    if (formDriveUrl.trim() && !/^https?:\/\//i.test(formDriveUrl.trim())) {
      setFormError("ลิงก์เอกสารต้องขึ้นต้นด้วย https:// (เช่น ลิงก์แชร์ Google Drive)");
      return;
    }

    const newItem: AwardItem = {
      id: `custom-awd-${Date.now()}`,
      title: formTitle.trim(),
      category: formCategory,
      issuer: formIssuer.trim(),
      year: formYear.trim() || "2570",
      dateLabel: formDateLabel.trim() || `พ.ศ. ${formYear.trim() || "2570"}`,
      level: formLevel.trim() || undefined,
      description:
        formDescription.trim() ||
        `ได้รับ${formCategory} จาก ${formIssuer.trim()} (${formLevel})`,
      driveUrl: formDriveUrl.trim() || undefined,
      isCustom: true,
    };

    persistCustom([newItem, ...customAwards]);
    setFormTitle("");
    setFormIssuer("");
    setFormDateLabel("");
    setFormDescription("");
    setFormDriveUrl("");
    setFormSuccess("บันทึกเกียรติบัตร/รางวัลเข้าคลังเรียบร้อยแล้ว");
    setTimeout(() => setFormSuccess(""), 3500);
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(customAwards, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kru-ohn-awards-${new Date().getFullYear() + 543}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (Array.isArray(parsed)) {
          persistCustom(parsed);
          setFormSuccess(`นำเข้าข้อมูลสำเร็จ ${parsed.length} รายการ`);
          setTimeout(() => setFormSuccess(""), 3500);
        }
      } catch {
        setFormError("ไฟล์ JSON ไม่ถูกต้อง");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header Banner */}
      <div className="rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white shadow-sm sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-amber-300 uppercase">
              <Medal className="h-4 w-4" aria-hidden="true" />
              Certificates, Awards & Achievements
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              เกียรติบัตร รางวัล และผลงาน
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
              รวบรวมประกาศผลการประเมินระดับดีเด่น เกียรติบัตรการอบรมพัฒนาตนเอง
              ผลงานทางวิชาการ และการเป็นที่ปรึกษาโครงงานของ{" "}
              <strong className="font-bold text-white">
                {portfolioData.profile.fullName}
              </strong>
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-amber-300"
          >
            {showAddForm ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Plus className="h-4 w-4" aria-hidden="true" />
            )}
            {showAddForm ? "ซ่อนแบบฟอร์ม" : "เพิ่มเกียรติบัตร / รางวัล"}
          </button>
        </div>

        {/* Summary Stats */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-white/15 bg-white/10 p-4">
            <p className="text-xs font-semibold text-slate-300">
              รายการเกียรติบัตร / รางวัลทั้งหมด
            </p>
            <p className="mt-1 text-3xl font-bold text-white">
              {allAwards.length}
            </p>
          </div>
          <div className="rounded-xl border border-amber-400/30 bg-amber-400/15 p-4">
            <p className="text-xs font-semibold text-amber-200">
              ผลประเมินการปฏิบัติงาน “ระดับดีเด่น”
            </p>
            <p className="mt-1 text-3xl font-bold text-amber-300">
              4 รอบติดต่อกัน
            </p>
          </div>
          <div className="rounded-xl border border-sky-400/30 bg-sky-400/15 p-4">
            <p className="text-xs font-semibold text-sky-200">
              ผลงานระดับนานาชาติ / เครือข่าย
            </p>
            <p className="mt-1 text-3xl font-bold text-sky-300">
              ASERA · SMTE
            </p>
          </div>
        </div>
      </div>

      {/* Collapsible Add Form */}
      {showAddForm && (
        <section
          aria-labelledby="add-award-title"
          className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7"
        >
          <h2 id="add-award-title" className="text-xl font-bold text-slate-900">
            เพิ่มเกียรติบัตร รางวัล หรือผลงานใหม่
          </h2>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
            วางลิงก์ไฟล์เกียรติบัตรจาก Google Drive เพื่อเก็บเป็นฐานข้อมูลส่วนตัวในเบราว์เซอร์ (กด “สำรอง JSON” เพื่อเก็บไฟล์สำรองได้)
          </p>

          <form onSubmit={handleAddAward} className="mt-5 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="sm:col-span-2">
                <label
                  htmlFor="awd-title"
                  className="mb-1.5 block text-xs font-bold text-slate-800"
                >
                  ชื่อเกียรติบัตร / รางวัล / ผลงาน *
                </label>
                <input
                  id="awd-title"
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="เช่น รางวัลครูผู้สอนดีเด่น สาขาวิชาเคมี"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                />
              </div>
              <div>
                <label
                  htmlFor="awd-cat"
                  className="mb-1.5 block text-xs font-bold text-slate-800"
                >
                  หมวดหมู่
                </label>
                <select
                  id="awd-cat"
                  value={formCategory}
                  onChange={(e) =>
                    setFormCategory(
                      e.target.value as Exclude<AwardCategory, "ทั้งหมด">
                    )
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
                >
                  {CATEGORIES.filter((c) => c !== "ทั้งหมด").map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="awd-year"
                  className="mb-1.5 block text-xs font-bold text-slate-800"
                >
                  ปี พ.ศ.
                </label>
                <input
                  id="awd-year"
                  type="text"
                  value={formYear}
                  onChange={(e) => setFormYear(e.target.value)}
                  placeholder="2570"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label
                  htmlFor="awd-issuer"
                  className="mb-1.5 block text-xs font-bold text-slate-800"
                >
                  หน่วยงานที่มอบ / จัด *
                </label>
                <input
                  id="awd-issuer"
                  type="text"
                  value={formIssuer}
                  onChange={(e) => setFormIssuer(e.target.value)}
                  placeholder="เช่น สพม.สกลนคร / สสวท."
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="awd-level"
                  className="mb-1.5 block text-xs font-bold text-slate-800"
                >
                  ระดับรางวัล / กิจกรรม
                </label>
                <input
                  id="awd-level"
                  type="text"
                  value={formLevel}
                  onChange={(e) => setFormLevel(e.target.value)}
                  placeholder="เช่น ระดับชาติ / ระดับเขตพื้นที่ฯ"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="awd-date"
                  className="mb-1.5 block text-xs font-bold text-slate-800"
                >
                  วันที่ได้รับ (แสดงบนการ์ด)
                </label>
                <input
                  id="awd-date"
                  type="text"
                  value={formDateLabel}
                  onChange={(e) => setFormDateLabel(e.target.value)}
                  placeholder="เช่น 15 ธ.ค. 2569"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <div>
                <label
                  htmlFor="awd-desc"
                  className="mb-1.5 block text-xs font-bold text-slate-800"
                >
                  รายละเอียดเพิ่มเติม
                </label>
                <input
                  id="awd-desc"
                  type="text"
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="รายละเอียดผลงานหรือหัวข้อการอบรม"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="awd-url"
                  className="mb-1.5 block text-xs font-bold text-slate-800"
                >
                  ลิงก์เกียรติบัตร / เอกสาร (Google Drive)
                </label>
                <input
                  id="awd-url"
                  type="url"
                  value={formDriveUrl}
                  onChange={(e) => setFormDriveUrl(e.target.value)}
                  placeholder="https://drive.google.com/file/d/..."
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
                />
              </div>
            </div>

            {formError && (
              <p
                role="alert"
                className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-800"
              >
                {formError}
              </p>
            )}
            {formSuccess && (
              <p
                role="status"
                className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800"
              >
                {formSuccess}
              </p>
            )}

            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
              >
                ยกเลิก
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-5 py-2 text-sm font-bold text-white hover:bg-sky-700"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                บันทึกเกียรติบัตร
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Filter Bar */}
      <div className="mt-8 space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="กรองหมวดหมู่เกียรติบัตรและรางวัล"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                    active
                      ? "bg-slate-900 text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <label htmlFor="awards-search" className="sr-only">
              ค้นหาเกียรติบัตรหรือรางวัล
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500"
              aria-hidden="true"
            />
            <input
              id="awards-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ค้นหาชื่อรางวัล หน่วยงาน..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pr-9 pl-9 text-sm text-slate-900 placeholder:text-slate-500 focus:border-sky-600 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-sky-700" aria-hidden="true" />
            <select
              aria-label="กรองตามปี พ.ศ."
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 focus:border-sky-600 focus:outline-none"
            >
              <option value="ทุกปี">ทุกปี พ.ศ.</option>
              {availableYears.map((y) => (
                <option key={y} value={y}>
                  พ.ศ. {y}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <input
              ref={importInputRef}
              type="file"
              accept=".json"
              onChange={handleImport}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              นำเข้า JSON
            </button>
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              สำรอง JSON
            </button>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <p className="mt-5 text-sm font-semibold text-slate-700">
        แสดง {filteredAwards.length} รายการ
      </p>

      {/* Awards Grid */}
      {filteredAwards.length > 0 ? (
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredAwards.map((item) => {
            const meta = getCategoryMeta(item.category);
            const Icon = meta.icon;
            return (
              <article
                key={item.id}
                className="scroll-reveal group flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${meta.badge}`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.category}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {item.highlight && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-amber-900">
                        <Star
                          className="h-3 w-3 fill-amber-500 text-amber-500"
                          aria-hidden="true"
                        />
                        เด่น
                      </span>
                    )}
                    {item.isCustom && (
                      <button
                        type="button"
                        onClick={() =>
                          persistCustom(
                            customAwards.filter((a) => a.id !== item.id)
                          )
                        }
                        aria-label={`ลบ ${item.title}`}
                        className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-700"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                <h2 className="mt-4 text-lg font-bold leading-snug text-slate-900 group-hover:text-sky-800 transition-colors">
                  {item.title}
                </h2>

                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <Sparkles className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                    {item.dateLabel}
                  </span>
                  {item.level && (
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-700">
                      {item.level}
                    </span>
                  )}
                </div>

                <p className="mt-2 text-xs font-bold text-sky-800">
                  หน่วยงาน: {item.issuer}
                </p>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-700">
                  {item.description}
                </p>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  {item.driveUrl ? (
                    <a
                      href={item.driveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-sky-700"
                    >
                      เปิดเกียรติบัตร / หลักฐาน
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-flex w-full items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-600">
                      ยังไม่ได้แนบลิงก์เอกสาร
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="mt-10 rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <p className="text-base font-bold text-slate-900">
            ไม่พบเกียรติบัตรหรือรางวัลที่ตรงกับเงื่อนไข
          </p>
        </div>
      )}
    </div>
  );
}
