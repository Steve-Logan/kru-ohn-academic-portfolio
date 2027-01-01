import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarDays,
  FileCheck2,
  FlaskConical,
  Sparkles,
  GraduationCap,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { SafeImage } from "@/components/SafeImage";
import { SectionHeader } from "@/components/SectionHeader";
import { WebAppsSection } from "@/components/WebAppsSection";

const iconMap = {
  book: BookOpen,
  flask: FlaskConical,
  calendar: CalendarDays,
  award: Award,
};

export default function HomePage() {
  const { profile, quickStats, innovations, gallery } = portfolioData;
  const featuredInnovations = innovations.slice(0, 3);
  const latestActivities = gallery.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Text */}
            <div className="order-2 lg:order-1 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1.5 text-xs font-bold text-sky-800 sm:text-sm">
                <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{profile.academicRank} · {profile.subjectSpecialty}</span>
              </div>

              <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">
                {profile.fullName}{" "}
                <span className="text-sky-700">({profile.nickname})</span>
              </h1>

              <p className="mt-4 text-base font-semibold leading-relaxed text-slate-800 sm:text-lg">
                {profile.schoolName}
              </p>

              <p className="mt-1 text-sm font-medium text-slate-600">
                {profile.department} · {profile.affiliation}
              </p>

              <blockquote className="mt-6 border-l-4 border-sky-600 bg-slate-50 px-5 py-4 text-sm leading-relaxed text-slate-700 sm:text-base rounded-r-lg">
                “{profile.teachingPhilosophy}”
              </blockquote>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/evaluation"
                  className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-bold text-white shadow-xs transition-all hover:bg-sky-700 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 sm:text-base"
                >
                  <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                  ดูเอกสารประเมิน วPA
                </Link>
                <Link
                  href="/teaching"
                  className="inline-flex items-center gap-2 rounded-lg border-2 border-slate-900 bg-white px-6 py-3 text-sm font-bold text-slate-900 transition-all hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 sm:text-base"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  คลังสื่อการสอน
                </Link>
              </div>
            </div>

            {/* Hero Profile Image */}
            <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
              <div className="relative w-full max-w-sm">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 -z-10 rounded-2xl border border-sky-200 bg-sky-50/70"
                />
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
                  <SafeImage
                    src={profile.profileImage}
                    alt={`ภาพถ่าย ${profile.fullName} (${profile.nickname})`}
                    variant="avatar"
                    fallbackLabel={profile.initials}
                    fallbackSublabel={`${profile.fullName} (${profile.nickname})`}
                    priority
                    className="aspect-[4/5] w-full object-[center_20%]"
                  />
                  <div className="border-t border-slate-200 bg-white px-5 py-3.5 text-center">
                    <p className="text-sm font-bold text-slate-900">
                      Academic Portfolio & e-PA
                    </p>
                    <p className="text-xs font-medium text-slate-600">
                      ครูผู้สอนเคมี · นักพัฒนานวัตกรรมการเรียนรู้
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats Row */}
      <section aria-label="สรุปข้อมูลสำคัญ" className="bg-slate-50 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {quickStats.map((stat) => {
              const Icon = iconMap[stat.icon];
              return (
                <div
                  key={stat.label}
                  className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-sky-300 hover:shadow-md"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-700 border border-sky-100">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-slate-600">
                      {stat.label}
                    </p>
                    <p className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-slate-600">
                      {stat.sublabel}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Web App Tools Hub Bar */}
      <WebAppsSection />

      {/* Featured Innovations Preview */}
      <section className="deferred-section py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Featured Innovations"
            title="นวัตกรรมและงานวิจัยเด่น"
            description="ตัวอย่างเครื่องมือดิจิทัล AI งานวิจัยในชั้นเรียน (CAR) และผลงานที่ปรึกษาโครงงานวิทยาศาสตร์"
            actionHref="/innovations"
            actionLabel="ดูนวัตกรรมทั้งหมด"
          />

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {featuredInnovations.map((item) => (
              <article
                key={item.id}
                className="scroll-reveal group flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
                    <Sparkles className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                    {item.category}
                  </span>
                  <span className="text-xs font-bold text-slate-600">
                    พ.ศ. {item.year}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold leading-snug text-slate-900 group-hover:text-sky-700 transition-colors">
                  {item.title}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-700">
                  {item.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-semibold text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Activities Preview */}
      <section className="deferred-section border-t border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Latest Activities"
            title="ภาพกิจกรรมและการจัดการเรียนรู้ล่าสุด"
            description="ร่องรอยการจัดการเรียนรู้เชิงรุก ปฏิบัติการเคมี และกิจกรรมพัฒนาผู้เรียน"
            actionHref="/gallery"
            actionLabel="เปิดแกลเลอรีทั้งหมด"
          />

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {latestActivities.map((photo) => (
              <Link
                key={photo.id}
                href="/gallery"
                className="scroll-reveal group overflow-hidden rounded-xl border border-slate-200 bg-slate-50 shadow-xs transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
              >
                <div className="aspect-[16/10] overflow-hidden border-b border-slate-200">
                  <SafeImage
                    src={photo.imageUrl}
                    alt={photo.title}
                    variant="gallery"
                    fallbackLabel={photo.category}
                    fallbackSublabel={photo.date}
                    className="h-full w-full transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 text-xs font-bold">
                    <span className="text-sky-700">{photo.category}</span>
                    <span className="text-slate-600">{photo.date}</span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                    {photo.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm text-slate-700">
                    {photo.description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-slate-900 group-hover:text-sky-700">
                    ดูรายละเอียด
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
