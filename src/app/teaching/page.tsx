"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  CalendarDays,
  Check,
  ClipboardList,
  Download,
  ExternalLink,
  FileText,
  FolderOpen,
  HardDriveUpload,
  Link2,
  PlayCircle,
  Plus,
  Search,
  Settings2,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import {
  portfolioData,
  type ExamPeriod,
  type TeachingResource,
  type TeachingResourceType,
} from "@/data/portfolioData";

const RESOURCE_TYPES: TeachingResourceType[] = [
  "ทั้งหมด",
  "แผนการสอน",
  "ใบความรู้/ใบงาน",
  "ข้อสอบ",
  "คลิปการสอน",
];

const EXAM_PERIODS: ("ทั้งหมด" | ExamPeriod)[] = [
  "ทั้งหมด",
  "กลางภาค",
  "ปลายภาค",
  "ทั่วไป",
];

const YEAR_OPTIONS = ["2570", "2569", "2568", "2567"];
const SEMESTER_OPTIONS = ["ภาคเรียนที่ 1", "ภาคเรียนที่ 2", "ตลอดปีการศึกษา"];
const GRADE_OPTIONS = ["ม.4", "ม.5", "ม.6", "ม.4–ม.6"];

const STORAGE_ITEMS_KEY = "kru-ohn-teaching-custom-resources-v1";
const STORAGE_DRIVE_KEY = "kru-ohn-teaching-drive-folder-v1";
const MAX_INLINE_FILE_BYTES = 1.5 * 1024 * 1024; // 1.5 MB for safe localStorage preview

function getTypeStyle(type: Exclude<TeachingResourceType, "ทั้งหมด">) {
  switch (type) {
    case "แผนการสอน":
      return {
        icon: BookOpen,
        badge: "bg-sky-50 text-sky-800 border-sky-200",
      };
    case "ใบความรู้/ใบงาน":
      return {
        icon: FileText,
        badge: "bg-emerald-50 text-emerald-800 border-emerald-200",
      };
    case "ข้อสอบ":
      return {
        icon: ClipboardList,
        badge: "bg-amber-50 text-amber-900 border-amber-200",
      };
    case "คลิปการสอน":
      return {
        icon: PlayCircle,
        badge: "bg-indigo-50 text-indigo-800 border-indigo-200",
      };
  }
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getThaiShortDate() {
  const months = [
    "ม.ค.",
    "ก.พ.",
    "มี.ค.",
    "เม.ย.",
    "พ.ค.",
    "มิ.ย.",
    "ก.ค.",
    "ส.ค.",
    "ก.ย.",
    "ต.ค.",
    "พ.ย.",
    "ธ.ค.",
  ];
  const now = new Date();
  return `${months[now.getMonth()]} ${now.getFullYear() + 543}`;
}

export default function TeachingPage() {
  // Persisted custom items & Google Drive master folder
  const [customItems, setCustomItems] = useState<TeachingResource[]>([]);
  const [driveFolderUrl, setDriveFolderUrl] = useState(
    portfolioData.teachingDriveFolderUrl
  );
  const [editingDrive, setEditingDrive] = useState(false);
  const [driveInput, setDriveInput] = useState(
    portfolioData.teachingDriveFolderUrl
  );
  const [driveSavedToast, setDriveSavedToast] = useState(false);

  // Filters
  const [selectedType, setSelectedType] =
    useState<TeachingResourceType>("ทั้งหมด");
  const [selectedYear, setSelectedYear] = useState<string>("ทุกปีการศึกษา");
  const [selectedSubject, setSelectedSubject] = useState<string>("ทุกรายวิชา");
  const [selectedExamPeriod, setSelectedExamPeriod] = useState<
    "ทั้งหมด" | ExamPeriod
  >("ทั้งหมด");
  const [query, setQuery] = useState("");

  // Add / Upload panel state
  const [showAddForm, setShowAddForm] = useState(false);
  const [formTitle, setFormTitle] = useState("");
  const [formType, setFormType] =
    useState<Exclude<TeachingResourceType, "ทั้งหมด">>("แผนการสอน");
  const [formExamPeriod, setFormExamPeriod] = useState<ExamPeriod>("กลางภาค");
  const [formYear, setFormYear] = useState("2569");
  const [formSemester, setFormSemester] = useState("ภาคเรียนที่ 1");
  const [formSubject, setFormSubject] = useState(
    portfolioData.coursesTaught[0]
      ? `${portfolioData.coursesTaught[0].name.split(" (")[0]} (${portfolioData.coursesTaught[0].code})`
      : "เคมี 1 (ว30221)"
  );
  const [formCustomSubject, setFormCustomSubject] = useState("");
  const [formGrade, setFormGrade] = useState("ม.4");
  const [formDescription, setFormDescription] = useState("");
  const [formDriveUrl, setFormDriveUrl] = useState("");
  const [formFileData, setFormFileData] = useState<{
    name: string;
    size: string;
    dataUrl?: string;
    tooLarge?: boolean;
  } | null>(null);
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const importInputRef = useRef<HTMLInputElement | null>(null);

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_ITEMS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCustomItems(parsed);
      }
      const savedDrive = window.localStorage.getItem(STORAGE_DRIVE_KEY);
      if (savedDrive) {
        setDriveFolderUrl(savedDrive);
        setDriveInput(savedDrive);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persistCustomItems = (next: TeachingResource[]) => {
    setCustomItems(next);
    try {
      window.localStorage.setItem(STORAGE_ITEMS_KEY, JSON.stringify(next));
    } catch {
      setFormError(
        "พื้นที่จัดเก็บในเบราว์เซอร์เต็ม แนะนำให้อัปโหลดไฟล์ใหญ่ขึ้น Google Drive แล้ววางเฉพาะลิงก์แทน"
      );
    }
  };

  const allResources = useMemo<TeachingResource[]>(
    () => [...customItems, ...portfolioData.teachingResources],
    [customItems]
  );

  const availableYears = useMemo(() => {
    const set = new Set<string>(YEAR_OPTIONS);
    allResources.forEach((item) => {
      if (item.academicYear) set.add(item.academicYear);
    });
    return Array.from(set).sort((a, b) => Number(b) - Number(a));
  }, [allResources]);

  const availableSubjects = useMemo(() => {
    const set = new Set<string>();
    portfolioData.coursesTaught.forEach((c) => {
      set.add(`${c.name.split(" (")[0]} (${c.code})`);
    });
    allResources.forEach((item) => set.add(item.subject));
    return Array.from(set);
  }, [allResources]);

  const filteredResources = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allResources.filter((item) => {
      const matchType = selectedType === "ทั้งหมด" || item.type === selectedType;
      const matchYear =
        selectedYear === "ทุกปีการศึกษา" || item.academicYear === selectedYear;
      const matchSubject =
        selectedSubject === "ทุกรายวิชา" || item.subject === selectedSubject;
      const matchExam =
        selectedType !== "ข้อสอบ" ||
        selectedExamPeriod === "ทั้งหมด" ||
        item.examPeriod === selectedExamPeriod;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q) ||
        item.grade.toLowerCase().includes(q) ||
        (item.academicYear ?? "").includes(q) ||
        (item.examPeriod ?? "").toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchType && matchYear && matchSubject && matchExam && matchQuery;
    });
  }, [
    allResources,
    selectedType,
    selectedYear,
    selectedSubject,
    selectedExamPeriod,
    query,
  ]);

  const handleSaveDriveFolder = () => {
    const trimmed = driveInput.trim();
    if (!trimmed || !/^https?:\/\//i.test(trimmed)) {
      return;
    }
    setDriveFolderUrl(trimmed);
    try {
      window.localStorage.setItem(STORAGE_DRIVE_KEY, trimmed);
    } catch {
      // Ignore
    }
    setEditingDrive(false);
    setDriveSavedToast(true);
    setTimeout(() => setDriveSavedToast(false), 2500);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setFormError("");
    if (!file) {
      setFormFileData(null);
      return;
    }
    if (!formTitle.trim()) {
      setFormTitle(file.name.replace(/\.[^.]+$/, ""));
    }
    const sizeLabel = formatBytes(file.size);
    if (file.size > MAX_INLINE_FILE_BYTES) {
      setFormFileData({
        name: file.name,
        size: sizeLabel,
        tooLarge: true,
      });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setFormFileData({
        name: file.name,
        size: sizeLabel,
        dataUrl: typeof reader.result === "string" ? reader.result : undefined,
        tooLarge: false,
      });
    };
    reader.readAsDataURL(file);
  };

  const handleAddResource = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    setFormSuccess("");

    const finalTitle = formTitle.trim();
    const finalSubject =
      formSubject === "__custom__" ? formCustomSubject.trim() : formSubject;
    const trimmedUrl = formDriveUrl.trim();

    if (!finalTitle) {
      setFormError("กรุณากรอกชื่อเรื่องแผนการสอน / ใบงาน / ข้อสอบ");
      return;
    }
    if (!finalSubject) {
      setFormError("กรุณาระบุชื่อรายวิชา");
      return;
    }
    if (trimmedUrl && !/^(https?:\/\/|\/)/i.test(trimmedUrl)) {
      setFormError("ลิงก์ต้องขึ้นต้นด้วย https:// (เช่น ลิงก์แชร์ Google Drive)");
      return;
    }
    if (!trimmedUrl && !formFileData?.dataUrl) {
      setFormError(
        "กรุณาวางลิงก์ Google Drive หรือแนบไฟล์ขนาดไม่เกิน 1.5 MB จากเครื่อง"
      );
      return;
    }

    const newItem: TeachingResource = {
      id: `custom-${Date.now()}`,
      title: finalTitle,
      type: formType,
      subject: finalSubject,
      grade: formGrade,
      academicYear: formYear,
      semester: formSemester,
      examPeriod: formType === "ข้อสอบ" ? formExamPeriod : undefined,
      updatedAt: getThaiShortDate(),
      description:
        formDescription.trim() ||
        `${formType}${formType === "ข้อสอบ" ? ` (${formExamPeriod})` : ""} · รายวิชา ${finalSubject} · ปีการศึกษา ${formYear} ${formSemester}`,
      driveUrl: trimmedUrl || formFileData?.dataUrl || driveFolderUrl,
      isCustom: true,
      localFileName: formFileData?.name,
      localFileSize: formFileData?.size,
    };

    persistCustomItems([newItem, ...customItems]);
    setFormTitle("");
    setFormDescription("");
    setFormDriveUrl("");
    setFormCustomSubject("");
    setFormFileData(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    setFormSuccess("บันทึกเอกสารเข้าคลังเรียบร้อยแล้ว (จัดเก็บในเบราว์เซอร์นี้)");
    setTimeout(() => setFormSuccess(""), 4000);
  };

  const handleDeleteCustom = (id: string) => {
    const next = customItems.filter((item) => item.id !== id);
    persistCustomItems(next);
  };

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      driveFolderUrl,
      customResources: customItems,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kru-ohn-teaching-resources-${new Date().getFullYear() + 543}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed.driveFolderUrl && typeof parsed.driveFolderUrl === "string") {
          setDriveFolderUrl(parsed.driveFolderUrl);
          setDriveInput(parsed.driveFolderUrl);
          window.localStorage.setItem(STORAGE_DRIVE_KEY, parsed.driveFolderUrl);
        }
        if (Array.isArray(parsed.customResources)) {
          persistCustomItems(parsed.customResources);
          setFormSuccess(
            `นำเข้าข้อมูลสำเร็จ ${parsed.customResources.length} รายการ`
          );
          setTimeout(() => setFormSuccess(""), 3500);
        }
      } catch {
        setFormError("ไฟล์ JSON ไม่ถูกต้อง กรุณาเลือกไฟล์ที่ส่งออกจากระบบนี้");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-8">
        <p className="text-xs font-bold tracking-widest text-sky-700 uppercase">
          Teaching Resources & Google Drive Hub
        </p>
        <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          คลังสื่อและแผนการจัดการเรียนรู้
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-base">
          จัดเก็บแผนการสอน ใบความรู้ ใบงาน ข้อสอบกลางภาค/ปลายภาค และคลิปการสอน แยกตามปีการศึกษาและรายวิชา
          เชื่อมต่อโดยตรงกับ <strong>Google Drive</strong> เพื่อฝากไฟล์และนำลิงก์มาจัดระเบียบไว้ในที่เดียว
        </p>
      </div>

      {/* Google Drive Cloud Hub Bar */}
      <section
        aria-label="ศูนย์เชื่อมต่อ Google Drive"
        className="mt-8 rounded-2xl border border-sky-200 bg-gradient-to-r from-slate-900 to-sky-950 p-5 text-white shadow-sm sm:p-6"
      >
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-sky-300">
              <HardDriveUpload className="h-5 w-5" aria-hidden="true" />
              <span className="text-xs font-bold tracking-wider uppercase">
                Google Drive Storage Connector
              </span>
            </div>
            <h2 className="text-lg font-bold sm:text-xl">
              โฟลเดอร์ Google Drive กลางสำหรับฝากไฟล์
            </h2>
            <p className="max-w-2xl text-xs leading-relaxed text-slate-200 sm:text-sm">
              อัปโหลดไฟล์ PDF / DOCX / PPTX / ข้อสอบขึ้น Google Drive แล้วตั้งสิทธิ์เป็น{" "}
              <span className="font-semibold text-white">“ทุกคนที่มีลิงก์ดูได้”</span>{" "}
              จากนั้นนำลิงก์มากรอกในปุ่ม “เพิ่มลิงก์ / อัปโหลดไฟล์” ด้านขวา
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={driveFolderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-sky-400"
            >
              <FolderOpen className="h-4 w-4" aria-hidden="true" />
              เปิดโฟลเดอร์ Google Drive
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setEditingDrive((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3.5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              <Settings2 className="h-4 w-4" aria-hidden="true" />
              {driveSavedToast ? (
                <span className="inline-flex items-center gap-1 text-emerald-300">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  บันทึกลิงก์แล้ว
                </span>
              ) : (
                "ตั้งค่าลิงก์โฟลเดอร์"
              )}
            </button>
            <button
              type="button"
              onClick={() => setShowAddForm((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-100"
            >
              {showAddForm ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Plus className="h-4 w-4" aria-hidden="true" />
              )}
              {showAddForm ? "ซ่อนแบบฟอร์ม" : "เพิ่มลิงก์ / อัปโหลดไฟล์"}
            </button>
          </div>
        </div>

        {/* Editable Drive Folder URL */}
        {editingDrive && (
          <div className="mt-4 flex flex-col gap-2.5 border-t border-white/15 pt-4 sm:flex-row">
            <label htmlFor="drive-folder-input" className="sr-only">
              ลิงก์โฟลเดอร์ Google Drive กลาง
            </label>
            <input
              id="drive-folder-input"
              type="url"
              value={driveInput}
              onChange={(e) => setDriveInput(e.target.value)}
              placeholder="วางลิงก์โฟลเดอร์ Google Drive เช่น https://drive.google.com/drive/folders/..."
              className="flex-1 rounded-lg border border-white/25 bg-slate-900/80 px-3.5 py-2 text-sm text-white placeholder:text-slate-400 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/30"
            />
            <button
              type="button"
              onClick={handleSaveDriveFolder}
              className="rounded-lg bg-emerald-500 px-5 py-2 text-sm font-bold text-slate-950 hover:bg-emerald-400"
            >
              บันทึกลิงก์ Drive
            </button>
          </div>
        )}
      </section>

      {/* Collapsible Add / Upload Form */}
      {showAddForm && (
        <section
          aria-labelledby="add-resource-heading"
          className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
            <div>
              <h2
                id="add-resource-heading"
                className="text-xl font-bold text-slate-900"
              >
                เพิ่มลิงก์ Google Drive หรืออัปโหลดเอกสารใหม่
              </h2>
              <p className="mt-0.5 text-xs text-slate-600 sm:text-sm">
                รายการที่เพิ่มจะแสดงทันทีและบันทึกในเบราว์เซอร์ของคุณ สามารถกด “ส่งออก JSON” เพื่อสำรองข้อมูลไว้ได้
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              aria-label="ปิดแบบฟอร์ม"
              className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <form onSubmit={handleAddResource} className="mt-6 space-y-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {/* Academic Year */}
              <div>
                <label
                  htmlFor="res-year"
                  className="mb-1.5 block text-xs font-bold text-slate-800"
                >
                  ปีการศึกษา
                </label>
                <select
                  id="res-year"
                  value={formYear}
                  onChange={(e) => setFormYear(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                >
                  {YEAR_OPTIONS.map((y) => (
                    <option key={y} value={y}>
                      ปีการศึกษา {y}
                    </option>
                  ))}
                </select>
              </div>

              {/* Semester */}
              <div>
                <label
                  htmlFor="res-semester"
                  className="mb-1.5 block text-xs font-bold text-slate-800"
                >
                  ภาคเรียน
                </label>
                <select
                  id="res-semester"
                  value={formSemester}
                  onChange={(e) => setFormSemester(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                >
                  {SEMESTER_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Type */}
              <div>
                <label
                  htmlFor="res-type"
                  className="mb-1.5 block text-xs font-bold text-slate-800"
                >
                  ประเภทเอกสาร
                </label>
                <select
                  id="res-type"
                  value={formType}
                  onChange={(e) =>
                    setFormType(
                      e.target.value as Exclude<TeachingResourceType, "ทั้งหมด">
                    )
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                >
                  {RESOURCE_TYPES.filter((t) => t !== "ทั้งหมด").map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              {/* Grade */}
              <div>
                <label
                  htmlFor="res-grade"
                  className="mb-1.5 block text-xs font-bold text-slate-800"
                >
                  ระดับชั้น
                </label>
                <select
                  id="res-grade"
                  value={formGrade}
                  onChange={(e) => setFormGrade(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                >
                  {GRADE_OPTIONS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Subject & Exam Period */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className={formType === "ข้อสอบ" ? "lg:col-span-2" : "lg:col-span-3"}>
                <label
                  htmlFor="res-subject"
                  className="mb-1.5 block text-xs font-bold text-slate-800"
                >
                  รายวิชา
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <select
                    id="res-subject"
                    value={formSubject}
                    onChange={(e) => setFormSubject(e.target.value)}
                    className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                  >
                    {availableSubjects.map((sub) => (
                      <option key={sub} value={sub}>
                        {sub}
                      </option>
                    ))}
                    <option value="__custom__">+ ระบุชื่อรายวิชาใหม่เอง...</option>
                  </select>
                  {formSubject === "__custom__" && (
                    <input
                      type="text"
                      value={formCustomSubject}
                      onChange={(e) => setFormCustomSubject(e.target.value)}
                      placeholder="เช่น เคมีเพิ่มเติม ม.6 (ว30226)"
                      className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                    />
                  )}
                </div>
              </div>

              {formType === "ข้อสอบ" && (
                <div>
                  <label
                    htmlFor="res-exam-period"
                    className="mb-1.5 block text-xs font-bold text-slate-800"
                  >
                    ประเภทข้อสอบ
                  </label>
                  <select
                    id="res-exam-period"
                    value={formExamPeriod}
                    onChange={(e) =>
                      setFormExamPeriod(e.target.value as ExamPeriod)
                    }
                    className="w-full rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                  >
                    <option value="กลางภาค">ข้อสอบกลางภาค</option>
                    <option value="ปลายภาค">ข้อสอบปลายภาค</option>
                    <option value="ทั่วไป">ข้อสอบทั่วไป / ฝึกทักษะ</option>
                  </select>
                </div>
              )}
            </div>

            {/* Title & Description */}
            <div className="grid gap-4 lg:grid-cols-2">
              <div>
                <label
                  htmlFor="res-title"
                  className="mb-1.5 block text-xs font-bold text-slate-800"
                >
                  ชื่อเรื่อง / ชื่อไฟล์เอกสาร <span className="text-rose-600">*</span>
                </label>
                <input
                  id="res-title"
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="เช่น ข้อสอบกลางภาค เคมี 3 ปีการศึกษา 2569"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                />
              </div>
              <div>
                <label
                  htmlFor="res-desc"
                  className="mb-1.5 block text-xs font-bold text-slate-800"
                >
                  รายละเอียดเพิ่มเติม (ไม่บังคับ)
                </label>
                <input
                  id="res-desc"
                  type="text"
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="เช่น ฉบับสมบูรณ์พร้อมเฉลยและตารางวิเคราะห์ข้อสอบ"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                />
              </div>
            </div>

            {/* Google Drive Link OR Local File Upload */}
            <div className="grid gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 lg:grid-cols-2">
              <div>
                <label
                  htmlFor="res-drive-url"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-slate-800"
                >
                  <Link2 className="h-4 w-4 text-sky-700" aria-hidden="true" />
                  ลิงก์ Google Drive (แนะนำสำหรับไฟล์ทุกขนาด)
                </label>
                <input
                  id="res-drive-url"
                  type="url"
                  value={formDriveUrl}
                  onChange={(e) => setFormDriveUrl(e.target.value)}
                  placeholder="https://drive.google.com/file/d/..."
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
                />
                <p className="mt-1.5 text-xs text-slate-600">
                  ฝากไฟล์ไว้ที่{" "}
                  <a
                    href={driveFolderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-sky-700 underline underline-offset-2 hover:text-sky-900"
                  >
                    Google Drive ของคุณ
                  </a>{" "}
                  แล้วคัดลอกลิงก์มาวางที่นี่
                </p>
              </div>

              <div>
                <label
                  htmlFor="res-file-upload"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-slate-800"
                >
                  <Upload className="h-4 w-4 text-sky-700" aria-hidden="true" />
                  หรือเลือกไฟล์จากเครื่อง (≤ 1.5 MB เพื่อดูทันที)
                </label>
                <input
                  ref={fileInputRef}
                  id="res-file-upload"
                  type="file"
                  accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.html,.txt,.png,.jpg,.jpeg"
                  onChange={handleFileChange}
                  className="block w-full cursor-pointer rounded-lg border border-dashed border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-700 file:mr-3 file:rounded-md file:border-0 file:bg-slate-900 file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-white hover:file:bg-sky-700"
                />
                {formFileData && (
                  <p
                    className={`mt-1.5 text-xs font-semibold ${
                      formFileData.tooLarge ? "text-amber-800" : "text-emerald-800"
                    }`}
                  >
                    {formFileData.tooLarge
                      ? `ไฟล์ ${formFileData.name} (${formFileData.size}) มีขนาดใหญ่เกิน 1.5 MB กรุณาอัปโหลดขึ้น Google Drive แล้ววางลิงก์ด้านซ้าย`
                      : `แนบไฟล์พร้อมบันทึกแล้ว: ${formFileData.name} (${formFileData.size})`}
                  </p>
                )}
              </div>
            </div>

            {formError && (
              <p
                role="alert"
                className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-800"
              >
                {formError}
              </p>
            )}
            {formSuccess && (
              <p
                role="status"
                className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800"
              >
                {formSuccess}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100"
              >
                ยกเลิก
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-sky-700"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                บันทึกเข้าคลังสื่อ
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Filter & Search Bar */}
      <div className="mt-8 space-y-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Filter Buttons */}
          <div
            role="group"
            aria-label="กรองตามประเภทสื่อการสอน"
            className="flex flex-wrap gap-2"
          >
            {RESOURCE_TYPES.map((type) => {
              const active = selectedType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => {
                    setSelectedType(type);
                    if (type !== "ข้อสอบ") setSelectedExamPeriod("ทั้งหมด");
                  }}
                  aria-pressed={active}
                  className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                    active
                      ? "bg-slate-900 text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100"
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <label htmlFor="teaching-search" className="sr-only">
              ค้นหาสื่อการสอน
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500"
              aria-hidden="true"
            />
            <input
              id="teaching-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ค้นหาชื่อเรื่อง รายวิชา ปีการศึกษา..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pr-9 pl-9 text-sm text-slate-900 placeholder:text-slate-500 focus:border-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-600/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="ล้างคำค้นหา"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-slate-500 hover:text-slate-900"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Year / Subject / Exam Sub-filters */}
        <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-3">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-sky-700" aria-hidden="true" />
            <label htmlFor="filter-year" className="sr-only">
              กรองตามปีการศึกษา
            </label>
            <select
              id="filter-year"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 focus:border-sky-600 focus:outline-none"
            >
              <option value="ทุกปีการศึกษา">ทุกปีการศึกษา</option>
              {availableYears.map((y) => (
                <option key={y} value={y}>
                  ปีการศึกษา {y}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-sky-700" aria-hidden="true" />
            <label htmlFor="filter-subject" className="sr-only">
              กรองตามรายวิชา
            </label>
            <select
              id="filter-subject"
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="max-w-[260px] rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 focus:border-sky-600 focus:outline-none"
            >
              <option value="ทุกรายวิชา">ทุกรายวิชา</option>
              {availableSubjects.map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          </div>

          {selectedType === "ข้อสอบ" && (
            <div className="flex items-center gap-1.5">
              {EXAM_PERIODS.map((period) => (
                <button
                  key={period}
                  type="button"
                  onClick={() => setSelectedExamPeriod(period)}
                  className={`rounded-md px-2.5 py-1 text-xs font-bold transition-colors ${
                    selectedExamPeriod === period
                      ? "bg-amber-600 text-white"
                      : "border border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100"
                  }`}
                >
                  {period === "ทั้งหมด" ? "ทุกช่วงสอบ" : `ข้อสอบ${period}`}
                </button>
              ))}
            </div>
          )}

          {/* Backup / Restore custom items */}
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <input
              ref={importInputRef}
              type="file"
              accept=".json"
              onChange={handleImportJson}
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
              onClick={handleExportJson}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              สำรอง JSON
            </button>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-sm font-semibold text-slate-700">
        <p>
          พบ {filteredResources.length} รายการ
          {selectedType !== "ทั้งหมด" ? ` ในหมวด "${selectedType}"` : ""}
          {selectedYear !== "ทุกปีการศึกษา" ? ` · ปีการศึกษา ${selectedYear}` : ""}
        </p>
        {customItems.length > 0 && (
          <span className="rounded-full bg-sky-50 border border-sky-200 px-3 py-0.5 text-xs font-bold text-sky-800">
            รายการที่คุณเพิ่มเอง: {customItems.length} รายการ
          </span>
        )}
      </div>

      {/* Resource Cards */}
      {filteredResources.length > 0 ? (
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredResources.map((item) => {
            const { icon: Icon, badge } = getTypeStyle(item.type);
            const isLocalResource = item.driveUrl.startsWith("/resources/");
            const isDataUrl = item.driveUrl.startsWith("data:");

            return (
              <article
                key={item.id}
                className="group flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${badge}`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.type}
                    </span>
                    {item.examPeriod && (
                      <span className="rounded-full border border-amber-300 bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900">
                        {item.examPeriod}
                      </span>
                    )}
                    {item.isCustom && (
                      <span className="rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-xs font-bold text-sky-800">
                        เพิ่มใหม่
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    {item.highlight && (
                      <span
                        title="สื่อแนะนำ"
                        className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-xs font-bold text-amber-900"
                      >
                        <Star
                          className="h-3 w-3 fill-amber-500 text-amber-500"
                          aria-hidden="true"
                        />
                        แนะนำ
                      </span>
                    )}
                    {item.isCustom && (
                      <button
                        type="button"
                        onClick={() => handleDeleteCustom(item.id)}
                        aria-label={`ลบรายการ ${item.title}`}
                        title="ลบรายการนี้"
                        className="rounded-md p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-700"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                <h2 className="mt-4 text-lg font-bold leading-snug text-slate-900 group-hover:text-sky-700 transition-colors">
                  {item.title}
                </h2>

                <p className="mt-1.5 text-xs font-bold text-slate-600">
                  {item.subject} · {item.grade}
                  {item.academicYear ? ` · ปี ${item.academicYear}` : ""}
                  {item.semester ? ` (${item.semester})` : ""}
                </p>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-700">
                  {item.description}
                </p>

                {item.localFileName && (
                  <p className="mt-2 rounded-md bg-slate-50 border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700">
                    ไฟล์แนบ: {item.localFileName}
                    {item.localFileSize ? ` (${item.localFileSize})` : ""}
                  </p>
                )}

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <a
                    href={item.driveUrl}
                    target={isDataUrl ? undefined : "_blank"}
                    rel={isDataUrl ? undefined : "noopener noreferrer"}
                    download={isDataUrl ? item.localFileName || "document" : undefined}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-sky-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                  >
                    {isDataUrl
                      ? "ดาวน์โหลดไฟล์ที่แนบ"
                      : isLocalResource
                      ? "เปิดดูเอกสาร / พิมพ์ PDF"
                      : "เปิดเอกสาร (Google Drive)"}
                    {isDataUrl ? (
                      <Download className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    )}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="mt-10 rounded-xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <p className="text-base font-bold text-slate-900">
            ไม่พบสื่อการสอนที่ตรงกับเงื่อนไขการค้นหา
          </p>
          <p className="mt-1 text-sm text-slate-600">
            ลองเปลี่ยนตัวกรอง หรือกดปุ่ม “เพิ่มลิงก์ / อัปโหลดไฟล์” ด้านบนเพื่อเพิ่มเอกสารใหม่
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedType("ทั้งหมด");
              setSelectedYear("ทุกปีการศึกษา");
              setSelectedSubject("ทุกรายวิชา");
              setSelectedExamPeriod("ทั้งหมด");
              setQuery("");
            }}
            className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-bold text-white hover:bg-sky-700"
          >
            แสดงสื่อทั้งหมด
          </button>
        </div>
      )}
    </div>
  );
}
