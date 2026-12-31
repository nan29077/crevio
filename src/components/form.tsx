"use client";

import * as React from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui";

// 서버 액션 표준 반환 타입
export type ActionState = {
  ok: boolean;
  message?: string;
  fieldErrors?: Record<string, string>;
};

/**
 * 폼의 ref로 넘긴다. React는 액션이 끝나면 오류가 나도 폼을 비우므로 입력한 내용이 남도록 막는다.
 * 이때는 React의 onReset이 실행되지 않아 브라우저 이벤트에 직접 연결한다.
 */
export function keepInput(form: HTMLFormElement) {
  const keep = (event: Event) => event.preventDefault();
  form.addEventListener("reset", keep);
  return () => form.removeEventListener("reset", keep);
}

export const initialActionState: ActionState = { ok: false };

/** 폼 제출 버튼 - pending 시 로딩 표시 */
export function SubmitButton({
  children,
  variant = "primary",
  size = "md",
  className,
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" variant={variant} size={size} className={className} disabled={pending}>
      {pending ? "처리 중..." : children}
    </Button>
  );
}

/** 결과 문구가 따로 없는 설정 폼에 쓴다. 저장이 끝나면 잠시 "저장했습니다"를 보여 준다. */
export function SaveButton({ children = "저장", size }: { children?: React.ReactNode; size?: "sm" | "md" | "lg" }) {
  const { pending } = useFormStatus();
  const sent = React.useRef(false);
  const [saved, setSaved] = React.useState(false);
  React.useEffect(() => {
    if (pending) {
      sent.current = true;
      setSaved(false);
      return;
    }
    if (!sent.current) return;
    sent.current = false;
    setSaved(true);
    const timer = setTimeout(() => setSaved(false), 4000);
    return () => clearTimeout(timer);
  }, [pending]);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <SubmitButton size={size}>{children}</SubmitButton>
      <span role="status" className="text-sm font-semibold text-green-700">{saved && "저장했습니다."}</span>
    </div>
  );
}

/** 액션 결과 메시지 (성공/실패) */
export function FormMessage({ state }: { state: ActionState }) {
  if (!state.message) return null;
  return (
    <div
      className={
        state.ok
          ? "rounded-xl bg-green-50 px-3 py-2 text-sm text-green-700"
          : "rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700"
      }
    >
      {state.message}
    </div>
  );
}

/** 필드별 에러 표시 */
export function FieldError({
  state,
  name,
}: {
  state: ActionState;
  name: string;
}) {
  const err = state.fieldErrors?.[name];
  if (!err) return null;
  return <p className="mt-1 text-xs text-red-600">{err}</p>;
}
