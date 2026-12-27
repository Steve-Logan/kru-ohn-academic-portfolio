import Link from "next/link";
import { FlaskConical, Github, Mail, MapPin, ShieldCheck } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export function Footer() {
  const { profile, navLinks, footer } = portfolioData;

  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-900 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* School & Teacher Info */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-600 text-white">
                <FlaskConical className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-base font-bold text-white">
                  {profile.fullName} ({profile.nickname})
                </p>
                <p className="text-sm text-sky-300">{profile.academicRank}</p>
              </div>
            </div>

            <div className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-200">
              <p className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                  aria-hidden="true"
                />
                <span>
                  {profile.schoolName}
                  <br />
                  <span className="text-slate-300">{profile.affiliation}</span>
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-sky-400"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="underline decoration-slate-500 underline-offset-4 transition-colors hover:text-sky-300 hover:decoration-sky-300"
                >
                  {profile.contact.email}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Github
                  className="h-4 w-4 shrink-0 text-sky-400"
                  aria-hidden="true"
                />
                <a
                  href={profile.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-slate-500 underline-offset-4 transition-colors hover:text-sky-300 hover:decoration-sky-300"
                >
                  GitHub Portfolio & Open Source Projects
                </a>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-bold tracking-wider text-white uppercase">
              เมนูเว็บไซต์
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-200 transition-colors hover:text-sky-300 hover:underline underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* PDPA Notice */}
          <div className="md:col-span-4">
            <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-5">
              <h2 className="flex items-center gap-2 text-sm font-bold text-white">
                <ShieldCheck
                  className="h-4 w-4 shrink-0 text-sky-400"
                  aria-hidden="true"
                />
                ประกาศคุ้มครองข้อมูลส่วนบุคคล (PDPA)
              </h2>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-200">
                {footer.pdpaNotice}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-6 text-xs text-slate-300 sm:flex-row">
          <p>
            © {footer.copyrightYear} {profile.fullName} ({profile.nickname}) ·
            สงวนลิขสิทธิ์เพื่อการศึกษา
          </p>
          <p>พัฒนาด้วย Next.js, TypeScript และ TailwindCSS</p>
        </div>
      </div>
    </footer>
  );
}
