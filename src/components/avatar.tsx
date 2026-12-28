import { cn } from "@/lib/cn";

/** 회원 프로필 캐릭터. 이름이 옆에 함께 나오므로 그림 설명은 비워 둔다. */
export function Avatar({ src, className }: { src: string; className?: string }) {
  return <img src={src} alt="" width={192} height={192} className={cn("shrink-0 rounded-full bg-accent-50 object-cover", className)} />;
}
