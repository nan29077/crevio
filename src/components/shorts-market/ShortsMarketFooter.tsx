import { Brand } from "@/components/brand";
import { CompanyInfo } from "@/components/company-info";
import Link from "next/link";
import type { ShortsMarketFooterSettings } from "@/lib/schema";

// ── 소셜 플랫폼 아이콘 (lucide-react 라인형) ────────────────────────────────
function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  );
}
function YoutubeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-1.96C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.94 1.96C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
    </svg>
  );
}
function TwitterIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
    </svg>
  );
}
function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );
}
function LinkIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
    </svg>
  );
}

function SocialIcon({ platform }: { platform: string }) {
  switch (platform.toLowerCase()) {
    case "instagram": return <InstagramIcon />;
    case "youtube": return <YoutubeIcon />;
    case "twitter": case "x": return <TwitterIcon />;
    case "facebook": return <FacebookIcon />;
    default: return <LinkIcon />;
  }
}

interface Props {
  settings: ShortsMarketFooterSettings;
}

export function ShortsMarketFooter({ settings }: Props) {
  const { copyright, social_links } = settings;

  return (
    <footer className="border-t border-gray-200 bg-white py-6 sm:py-9">
      <div className="market-wrap">
        {/* 상단: 로고 + 소셜 링크 */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <Link href="/" className="text-xl">
            <Brand />
          </Link>
          {social_links.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {social_links.map((link, i) => (
                <a
                  key={i}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition hover:border-accent-400/40 hover:text-accent-700"
                >
                  <SocialIcon platform={link.platform} />
                </a>
              ))}
            </div>
          )}
        </div>

        {/* 회사 정보 */}
        <CompanyInfo company={settings} className="mb-3" />

        {/* 저작권 + 약관 */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          <p className="text-gray-500">{copyright}</p>
          <Link href="/terms" className="inline-flex min-h-11 items-center text-gray-500 transition hover:text-accent-700">서비스 이용약관</Link>
        </div>
      </div>
    </footer>
  );
}
