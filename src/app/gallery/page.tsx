"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  MapPin,
  X,
  ZoomIn,
} from "lucide-react";
import { portfolioData, type GalleryCategory } from "@/data/portfolioData";
import { SafeImage } from "@/components/SafeImage";

const CATEGORIES: GalleryCategory[] = [
  "ทั้งหมด",
  "การจัดการเรียนรู้",
  "ปฏิบัติการเคมี",
  "โครงงาน/นวัตกรรม",
  "อบรม/พัฒนาตนเอง",
  "กิจกรรมโรงเรียน",
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>("ทั้งหมด");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const filteredPhotos = useMemo(() => {
    if (selectedCategory === "ทั้งหมด") return portfolioData.gallery;
    return portfolioData.gallery.filter(
      (item) => item.category === selectedCategory
    );
  }, [selectedCategory]);

  const activePhoto =
    activeIndex !== null ? filteredPhotos[activeIndex] ?? null : null;

  // Open native modal dialog when activeIndex changes
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeIndex !== null && !dialog.open) {
      dialog.showModal();
    } else if (activeIndex === null && dialog.open) {
      dialog.close();
    }
  }, [activeIndex]);

  // Fallback for browsers without <dialog closedby="any"> (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const handleClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isInside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!isInside) dialog.close();
    };

    dialog.addEventListener("click", handleClick);
    return () => dialog.removeEventListener("click", handleClick);
  }, []);

  const showPrev = () => {
    if (activeIndex === null || filteredPhotos.length === 0) return;
    setActiveIndex(
      (activeIndex - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  };

  const showNext = () => {
    if (activeIndex === null || filteredPhotos.length === 0) return;
    setActiveIndex((activeIndex + 1) % filteredPhotos.length);
  };

  // Keyboard ArrowLeft / ArrowRight navigation inside open lightbox
  useEffect(() => {
    if (activeIndex === null || filteredPhotos.length <= 1) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setActiveIndex(
          (prev) =>
            prev === null
              ? null
              : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, filteredPhotos.length]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-8">
        <p className="text-xs font-bold tracking-widest text-sky-700 uppercase">
          Activity Gallery
        </p>
        <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          ภาพกิจกรรมการเรียนรู้และพัฒนาวิชาชีพ
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-base">
          รวบรวมภาพถ่ายการจัดการเรียนรู้เชิงรุก ปฏิบัติการเคมี การนิเทศโครงงานวิทยาศาสตร์
          และการเข้าร่วมอบรม/PLC สามารถคลิกที่ภาพเพื่อขยายดูรายละเอียดได้
        </p>
      </div>

      {/* Category Filters */}
      <div
        role="group"
        aria-label="กรองหมวดหมู่ภาพกิจกรรม"
        className="mt-8 flex flex-wrap gap-2"
      >
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => {
                setSelectedCategory(category);
                setActiveIndex(null);
              }}
              aria-pressed={active}
              className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                active
                  ? "bg-slate-900 text-white"
                  : "border border-slate-200 bg-white text-slate-800 hover:bg-slate-100"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Gallery Grid */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredPhotos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="scroll-reveal group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200">
              <SafeImage
                src={photo.imageUrl}
                alt={photo.title}
                variant="gallery"
                fallbackLabel={photo.category}
                fallbackSublabel={photo.date}
                className="h-full w-full transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900/80 text-white opacity-90 transition-opacity group-hover:bg-sky-700">
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between gap-2 text-xs font-bold">
                <span className="text-sky-700">{photo.category}</span>
                <span className="text-slate-600">{photo.date}</span>
              </div>
              <h2 className="mt-2 text-base font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                {photo.title}
              </h2>
              <p className="mt-1.5 line-clamp-2 text-sm text-slate-700">
                {photo.description}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Native Lightbox Modal (<dialog>) */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="lightbox-title"
        onClose={() => setActiveIndex(null)}
        className="m-auto w-[min(94vw,920px)] overflow-hidden rounded-2xl border border-slate-200 bg-white p-0 shadow-2xl"
      >
        {activePhoto && (
          <div>
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-slate-900 px-5 py-4 text-white">
              <div>
                <p className="text-xs font-bold text-sky-300">
                  {activePhoto.category}
                </p>
                <h1
                  id="lightbox-title"
                  className="mt-0.5 text-lg font-bold leading-snug"
                >
                  {activePhoto.title}
                </h1>
              </div>
              <form method="dialog">
                <button
                  type="submit"
                  aria-label="ปิดหน้าต่างรูปภาพ"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-white transition-colors hover:bg-sky-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </form>
            </div>

            {/* Modal Image */}
            <div className="relative bg-slate-100">
              <SafeImage
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                variant="gallery"
                fallbackLabel={activePhoto.title}
                fallbackSublabel={`วางไฟล์รูปภาพที่ public${activePhoto.imageUrl}`}
                className="aspect-[16/10] w-full"
              />

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="ภาพก่อนหน้า"
                    className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full border border-white/30 bg-slate-900/75 p-2.5 text-white transition-colors hover:bg-sky-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="ภาพถัดไป"
                    className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full border border-white/30 bg-slate-900/75 p-2.5 text-white transition-colors hover:bg-sky-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Modal Details */}
            <div className="space-y-3 bg-white px-5 py-5 sm:px-6">
              <p className="text-sm leading-relaxed text-slate-800 sm:text-base">
                {activePhoto.description}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 text-xs font-semibold text-slate-700">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays
                      className="h-4 w-4 text-sky-700"
                      aria-hidden="true"
                    />
                    {activePhoto.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin
                      className="h-4 w-4 text-sky-700"
                      aria-hidden="true"
                    />
                    {activePhoto.location}
                  </span>
                </div>
                {activeIndex !== null && (
                  <span className="text-slate-600">
                    {activeIndex + 1} / {filteredPhotos.length}
                  </span>
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
