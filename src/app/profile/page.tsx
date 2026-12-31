import Link from "next/link";
import {
  Award,
  BookOpen,
  Building2,
  ExternalLink,
  FileCheck2,
  Github,
  GraduationCap,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Target,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { SafeImage } from "@/components/SafeImage";
import { SectionHeader } from "@/components/SectionHeader";
import { QrCodeCard } from "@/components/QrCodeCard";

export default function ProfilePage() {
  const {
    profile,
    educationTimeline,
    evaluationHonors,
    dpaSubmissionK2,
    coursesTaught,
  } = portfolioData;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Page Header */}
      <div className="grid gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-3 flex justify-center lg:justify-start">
          <div className="h-48 w-40 overflow-hidden rounded-xl border border-slate-200 shadow-sm sm:h-56 sm:w-48">
            <SafeImage
              src={profile.profileImage}
              alt={profile.fullName}
              variant="avatar"
              fallbackLabel={profile.initials}
              fallbackSublabel={profile.nickname}
              priority
              className="h-full w-full object-[center_20%]"
            />
          </div>
        </div>
        <div className="lg:col-span-9">
          <p className="text-xs font-bold tracking-widest text-sky-700 uppercase">
            Profile & Academic Background
          </p>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {profile.fullName}{" "}
            <span className="text-sky-700">({profile.nickname})</span>
          </h1>
          <p className="mt-2 text-base font-bold text-slate-800">
            {profile.academicRank} · {profile.subjectSpecialty}
          </p>
          <p className="mt-1 text-sm font-medium text-slate-700">
            {profile.department} — {profile.schoolName}
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-base">
            {profile.tagline}
          </p>
        </div>
      </div>

      {/* Teaching Philosophy */}
      <section className="mt-14">
        <SectionHeader
          eyebrow="Teaching Philosophy"
          title="ปรัชญาและแนวทางการจัดการเรียนรู้"
          description={profile.teachingPhilosophy}
        />

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {profile.philosophyPillars.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-sky-300 hover:shadow-md"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-sm font-bold text-white">
                0{idx + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold text-slate-900">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Education Timeline */}
      <section className="mt-14">
        <SectionHeader
          eyebrow="Education & Career"
          title="ประวัติการศึกษาและการรับราชการ"
          description="ข้อมูลอ้างอิงจากเอกสารทางการศึกษาและประวัติการรับราชการ (ไม่แสดงข้อมูลส่วนบุคคลอ่อนไหวตาม PDPA)"
        />

        <ol className="mt-8 space-y-6 border-l-2 border-slate-300 pl-6 sm:pl-8">
          {educationTimeline.map((item) => (
            <li key={item.degree} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[33px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-sky-600 bg-white sm:-left-[41px]"
              />
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200 px-3 py-0.5 text-xs font-bold text-sky-800">
                    <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.period}
                  </span>
                  {item.gpax && (
                    <span className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200 px-3 py-0.5 text-xs font-bold text-emerald-800">
                      {item.gpax}
                    </span>
                  )}
                </div>
                <h3 className="mt-3 text-lg font-bold text-slate-900">
                  {item.degree}
                </h3>
                <p className="mt-1 text-sm font-semibold text-sky-800">
                  {item.major}
                </p>
                <p className="mt-1 flex items-start gap-2 text-sm text-slate-700">
                  <Building2
                    className="mt-0.5 h-4 w-4 shrink-0 text-slate-500"
                    aria-hidden="true"
                  />
                  <span>{item.institution}</span>
                </p>
                {item.thesis && (
                  <p className="mt-3 flex items-start gap-2 rounded-lg border border-sky-100 bg-sky-50/70 px-3.5 py-2.5 text-xs leading-relaxed font-medium text-slate-800">
                    <BookOpen
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-700"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-bold text-sky-900">
                        วิทยานิพนธ์ / โครงงานวิจัย:{" "}
                      </strong>
                      {item.thesis}
                    </span>
                  </p>
                )}
                {item.honors && (
                  <p className="mt-2.5 flex items-start gap-2 rounded-lg bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-700 border border-slate-200">
                    <Target
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-700"
                      aria-hidden="true"
                    />
                    <span>{item.honors}</span>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Evaluation Honors (4 consecutive outstanding rounds) */}
      <section className="mt-14">
        <SectionHeader
          eyebrow="Performance Honors"
          title="ผลการประเมินการปฏิบัติงาน “ระดับดีเด่น” 4 รอบติดต่อกัน"
          description="อ้างอิงประกาศโรงเรียนเฉลิมพระเกียรติพระบาทสมเด็จพระเจ้าอยู่หัวภูมิพลอดุลยเดชฯ ทรงครองสิริราชสมบัติครบ ๕๐ ปี จังหวัดสกลนคร"
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {evaluationHonors.map((honor) => (
            <div
              key={honor.round}
              className="flex flex-col rounded-xl border border-amber-200 bg-amber-50/50 p-5 shadow-xs transition-all hover:border-amber-300 hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 border border-amber-300 px-2.5 py-0.5 text-xs font-bold text-amber-900">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  {honor.rating}
                </span>
              </div>
              <h3 className="mt-3 text-base font-bold text-slate-900">
                {honor.round}
              </h3>
              <p className="mt-1 text-xs font-medium text-slate-700">
                {honor.period}
              </p>
              <p className="mt-0.5 flex-1 text-xs text-slate-600">
                {honor.announcedDate}
              </p>
              {honor.driveUrl && (
                <a
                  href={honor.driveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-sky-800 hover:text-sky-950 hover:underline underline-offset-4"
                >
                  ดูประกาศโรงเรียน
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Link to DPA K2 Archive */}
        <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-slate-900 p-6 text-white sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold tracking-wider text-sky-300 uppercase">
              DPA Archive · คศ. 2
            </p>
            <h3 className="mt-1 text-lg font-bold">
              {dpaSubmissionK2.title} ({dpaSubmissionK2.submittedDate})
            </h3>
            <p className="mt-1 text-sm text-slate-200">
              {dpaSubmissionK2.subjectName} ({dpaSubmissionK2.subjectCode}) · ผลคะแนน T-score เฉลี่ยเพิ่มขึ้น{" "}
              <strong className="text-emerald-300">
                {dpaSubmissionK2.outcomeSummary.percentGain}
              </strong>
            </p>
          </div>
          <Link
            href="/evaluation#dpa-k2-archive"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-sky-400"
          >
            <FileCheck2 className="h-4 w-4" aria-hidden="true" />
            ดูฐานข้อมูลผลงาน คศ. 2
          </Link>
        </div>
      </section>

      {/* Courses Taught Table / Grid */}
      <section className="mt-14">
        <SectionHeader
          eyebrow="Courses Taught"
          title="รายวิชาที่รับผิดชอบสอน"
          description="โครงสร้างรายวิชาวิทยาศาสตร์และเคมี ระดับมัธยมศึกษาตอนปลาย"
        />

        {/* Desktop Table */}
        <div className="mt-8 hidden overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-slate-900 text-white">
              <tr>
                <th className="px-5 py-3.5 font-bold">รหัสวิชา</th>
                <th className="px-5 py-3.5 font-bold">ชื่อรายวิชา / คำอธิบาย</th>
                <th className="px-5 py-3.5 font-bold">ระดับชั้น</th>
                <th className="px-5 py-3.5 font-bold">ภาคเรียน</th>
                <th className="px-5 py-3.5 font-bold">หน่วยกิต / เวลา</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {coursesTaught.map((course) => (
                <tr key={course.code} className="hover:bg-slate-50 transition-colors">
                  <td className="whitespace-nowrap px-5 py-4 align-top font-bold text-sky-800">
                    {course.code}
                  </td>
                  <td className="px-5 py-4 align-top">
                    <p className="font-bold text-slate-900">{course.name}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700">
                      {course.description}
                    </p>
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 align-top font-medium text-slate-800">
                    {course.grade}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 align-top text-slate-700">
                    {course.semester}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 align-top text-slate-700">
                    <span className="font-semibold text-slate-900">
                      {course.credits}
                    </span>
                    <br />
                    <span className="text-xs text-slate-600">
                      {course.hoursPerWeek}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="mt-6 grid gap-4 md:hidden">
          {coursesTaught.map((course) => (
            <div
              key={course.code}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-md bg-slate-900 px-2.5 py-1 text-xs font-bold text-white">
                  <BookOpen className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                  {course.code}
                </span>
                <span className="text-xs font-bold text-sky-800">
                  {course.grade}
                </span>
              </div>
              <h3 className="mt-3 text-base font-bold text-slate-900">
                {course.name}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {course.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-3 border-t border-slate-100 pt-3 text-xs font-semibold text-slate-700">
                <span>{course.semester}</span>
                <span>·</span>
                <span>{course.credits}</span>
                <span>·</span>
                <span>{course.hoursPerWeek}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Info */}
      <section className="mt-14">
        <SectionHeader
          eyebrow="Contact"
          title="ช่องทางการติดต่อ"
          description="สำหรับนักเรียน ผู้ปกครอง เพื่อนครู และคณะกรรมการประเมิน"
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
            <Mail className="h-5 w-5 text-sky-700" aria-hidden="true" />
            <p className="mt-3 text-xs font-bold text-slate-600">อีเมล</p>
            <a
              href={`mailto:${profile.contact.email}`}
              className="mt-1 block break-all text-sm font-bold text-slate-900 hover:text-sky-700 hover:underline underline-offset-4"
            >
              {profile.contact.email}
            </a>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
            <Phone className="h-5 w-5 text-sky-700" aria-hidden="true" />
            <p className="mt-3 text-xs font-bold text-slate-600">โทรศัพท์</p>
            <p className="mt-1 text-sm font-bold text-slate-900">
              {profile.contact.phone}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
            <MessageSquare className="h-5 w-5 text-sky-700" aria-hidden="true" />
            <p className="mt-3 text-xs font-bold text-slate-600">LINE ID</p>
            <p className="mt-1 text-sm font-bold text-slate-900">
              {profile.contact.lineId}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
            <Github className="h-5 w-5 text-sky-700" aria-hidden="true" />
            <p className="mt-3 text-xs font-bold text-slate-600">GitHub</p>
            <a
              href={profile.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 block text-sm font-bold text-slate-900 hover:text-sky-700 hover:underline underline-offset-4"
            >
              เยี่ยมชม GitHub
            </a>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sky-700" aria-hidden="true" />
          <div className="text-sm text-slate-700">
            <p className="font-bold text-slate-900">{profile.contact.office}</p>
            <p className="mt-0.5">{profile.contact.address}</p>
          </div>
        </div>
      </section>

      {/* QR Code Share Card */}
      <section className="mt-12">
        <QrCodeCard />
      </section>
    </div>
  );
}
