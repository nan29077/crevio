import type { ShortsMarketFooterSettings } from "@/lib/schema";

export function companyRows(company: ShortsMarketFooterSettings) {
  const { contact, email } = company;
  return [
    { label: "사업자", value: company.company_name },
    { label: "사업자등록", value: company.business_number },
    { label: "사업장", value: company.address },
    { label: "대표자", value: company.representative },
    { label: "메일", value: email, href: email && `mailto:${email}` },
    { label: "고객센터", value: contact, href: contact && `tel:${contact.replace(/[^0-9+]/g, "")}` },
  ];
}

/** 하단 사업자 정보. 아직 받지 못한 항목도 이름을 남겨 자리를 비워 둔다. */
export function CompanyInfo({ company, className = "" }: { company: ShortsMarketFooterSettings; className?: string }) {
  return (
    <dl className={`flex flex-col gap-x-5 gap-y-1.5 text-[13px] font-normal leading-relaxed text-gray-600 sm:flex-row sm:flex-wrap ${className}`}>
      {companyRows(company).map(({ label, value, href }) => (
        <div key={label} className="flex gap-1.5">
          <dt className="shrink-0 text-gray-500">{label} :</dt>
          <dd className="min-w-0">{href ? <a href={href} className="transition hover:text-accent-700">{value}</a> : value}</dd>
        </div>
      ))}
    </dl>
  );
}
