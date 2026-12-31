"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Check, Copy, Download, QrCode } from "lucide-react";

interface QrCodeCardProps {
  url?: string;
  title?: string;
  description?: string;
}

export function QrCodeCard({
  url = "https://kru-ohn-academic-portfolio.vercel.app",
  title = "QR Code ประจำเว็บไซต์ Portfolio & e-PA",
  description = "สแกนเพื่อเข้าสู่เว็บไซต์ได้ทันที หรือดาวน์โหลดเป็นภาพ PNG สำหรับแปะบนปกเล่ม วPA เอกสารเลื่อนเงินเดือน และสไลด์นำเสนอ",
}: QrCodeCardProps) {
  const [dataUrl, setDataUrl] = useState<string>("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(url, {
      width: 512,
      margin: 2,
      color: {
        dark: "#0f172a",
        light: "#ffffff",
      },
      errorCorrectionLevel: "M",
    })
      .then((res) => {
        if (active) setDataUrl(res);
      })
      .catch(() => {
        // Ignore generation failure
      });
    return () => {
      active = false;
    };
  }, [url]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <section
      aria-label="QR Code ประจำเว็บไซต์"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7"
    >
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
        <div className="flex h-40 w-40 shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 border-slate-900 bg-white p-2 shadow-xs">
          {dataUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={dataUrl}
              alt={`QR Code สำหรับ ${url}`}
              className="h-full w-full object-contain"
            />
          ) : (
            <QrCode className="h-12 w-12 text-slate-400" aria-hidden="true" />
          )}
        </div>

        <div className="flex-1 text-center sm:text-left">
          <p className="text-xs font-bold tracking-widest text-sky-700 uppercase">
            Share & Print Ready
          </p>
          <h2 className="mt-1 text-xl font-bold text-slate-900">{title}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-700">
            {description}
          </p>
          <p className="mt-2 break-all font-mono text-xs font-semibold text-slate-600">
            {url}
          </p>

          <div className="mt-4 flex flex-wrap justify-center gap-2.5 sm:justify-start">
            {dataUrl && (
              <a
                href={dataUrl}
                download="qr-kru-ohn-portfolio.png"
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-sky-700 sm:text-sm"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                ดาวน์โหลด QR Code (PNG)
              </a>
            )}
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-900 transition-colors hover:bg-slate-100 sm:text-sm"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  คัดลอกลิงก์แล้ว
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  คัดลอกลิงก์เว็บไซต์
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
