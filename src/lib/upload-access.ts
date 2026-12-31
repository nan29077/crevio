import { linkedRequest } from "./custom-requests";
import { sampleShortId } from "./market-samples";
import type { Database, Profile } from "./schema";

/** 원본은 판매자와 구매자, 의뢰 첨부는 의뢰자와 선정된 크리에이터, 납품 파일은 의뢰자와 올린 크리에이터만 연다. */
export function canOpenUpload(db: Database, user: Profile, path: string, sampleSlug?: string): boolean {
  if (user.role === "admin") return true;
  const item = db.shorts_market_items?.find((i) => i.original_file === path);
  const request = db.custom_requests?.find((r) => r.attachments?.some((a) => a.url === path));
  if (request) return request.buyerId === user.id || linkedRequest(db, request.id)?.assigned_creator_id === user.id;
  const video = db.videos.find((v) => v.original_video_url === path);
  if (video) {
    return video.creator_id === user.id
      || db.video_purchases.some((p) => p.video_id === video.id && p.buyer_id === user.id && p.status === "completed");
  }
  // 예시 원본은 DB에 등록되지 않았거나 다른 숏폼이 경로를 참조하면 공개하지 않는다.
  if (sampleSlug && item?.id !== sampleShortId(sampleSlug)) return false;
  if (item) {
    return item.creator_id === user.id
      || !!db.shorts_market_purchases?.some((p) => p.item_id === item.id && p.buyer_id === user.id && p.status === "completed");
  }
  const deliveries = db.custom_video_deliveries.filter((d) => d.video_url === path);
  if (deliveries.length) {
    return deliveries.some((d) => d.creator_id === user.id
      || db.custom_video_requests.some((r) => r.id === d.request_id && r.buyer_id === user.id));
  }
  // 아직 어디에도 붙이지 않은 파일은 올린 본인만 연다. 올린 기록이 없는 예전 파일은 그대로 둔다.
  const upload = db.uploads?.find((u) => u.url === path);
  return !upload || upload.user_id === user.id;
}
