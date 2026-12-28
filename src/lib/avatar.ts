/** public/avatars/01.webp부터 이어지는 캐릭터 그림의 수. K라이브박스의 회원 50종과 셀러 30종을 그대로 쓴다. */
const CHARACTERS = 80;

/**
 * 회원의 프로필 캐릭터. 회원 번호가 무작위라 캐릭터도 무작위로 정해지고,
 * 같은 회원은 어느 화면에서나 늘 같은 캐릭터로 보인다.
 */
export function avatarOf(userId: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < userId.length; i++) hash = Math.imul(hash ^ userId.charCodeAt(i), 0x01000193);
  hash = Math.imul(hash ^ (hash >>> 16), 0x45d9f3b);
  return `/avatars/${String(((hash ^ (hash >>> 16)) >>> 0) % CHARACTERS + 1).padStart(2, "0")}.webp`;
}
