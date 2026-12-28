"use client";

import dynamic from "next/dynamic";
import { Fragment, useRef, useState } from "react";
import { Download } from "lucide-react";
import { COMPANY_NAME } from "@/lib/brand";
import { companyRows } from "@/components/company-info";
import { Dialog } from "@/components/ui/dialog";
import type { ShortsMarketFooterSettings } from "@/lib/schema";
import s from "./tower.module.css";

const TermsArticles = dynamic(() => import("./terms/articles"), {
  loading: () => <p role="status">약관을 불러오고 있어요.</p>,
});
const labels = ["이용약관", "개인정보처리방침", "사업자 정보"] as const;
type Panel = typeof labels[number];

function BusinessInfo({ company }: { company: ShortsMarketFooterSettings }) {
  return (
    <dl className={s.company}>
      {companyRows(company).map(({ label, value, href }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{href ? <a href={href}>{value}</a> : value}</dd>
        </div>
      ))}
    </dl>
  );
}

function PrivacyInfo() {
  return (
    <>
      <section>
        <h2>서비스별 개인정보 이용 안내</h2>
        <p className="mt-2">크레비오를 운영하는 {COMPANY_NAME}(이하 “회사”)는 서비스 제공을 위해 다음과 같이 개인정보를 이용합니다.</p>
        <dl className={s.privacy}>
          <dt>회원가입과 로그인</dt>
          <dd>이름과 이메일, 비밀번호를 입력해 계정을 만듭니다. 추천인 코드를 입력하면 추천 관계를 확인하는 데 사용합니다.</dd>
          <dt>상품 주문과 배송</dt>
          <dd>구매한 상품을 배송하기 위해 받는 분의 이름, 연락처, 우편번호와 주소, 배송 메모를 이용합니다.</dd>
          <dt>맞춤 영상 의뢰</dt>
          <dd>의뢰 내용을 확인하고 연락하기 위해 담당자 이름과 이메일, 선택한 경우 전화번호를 이용합니다.</dd>
        </dl>
      </section>
      <TermsArticles privacyOnly />
    </>
  );
}

export function HomeLinks({ business }: { business: ShortsMarketFooterSettings }) {
  const [panel, setPanel] = useState<Panel | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  function close() {
    setPanel(null);
    requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
  }

  return (
    <>
      <nav className={s.legalLinks} aria-label="서비스 정보">
        {labels.map((label, index) => (
          <Fragment key={label}>
            {index > 0 && <span aria-hidden="true">/</span>}
            <button type="button" aria-haspopup="dialog" onClick={event => {
              trigger.current = event.currentTarget;
              setPanel(label);
            }}>{label}</button>
          </Fragment>
        ))}
        <a className={s.brochure} href="/crevio-service-brochure.pdf" download="크레비오-서비스-소개서.pdf"
          type="application/pdf" aria-label="서비스 소개서 다운로드 (PDF)">
          <Download aria-hidden="true" size="1.12em" />
          서비스 소개서<span className={s.downloadText}>다운로드</span>
        </a>
      </nav>
      {panel && (
        <Dialog label={panel} onClose={close} className={s.policy}>
          {panel === "사업자 정보" ? <BusinessInfo company={business} /> : (
            <div className={s.articles}>
              {panel === "개인정보처리방침" ? <PrivacyInfo /> : <TermsArticles />}
            </div>
          )}
        </Dialog>
      )}
    </>
  );
}
