declare const userIdBrand: unique symbol;

export type UserId = string & { readonly [userIdBrand]: true };

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isUserId(value: unknown): value is UserId {
  return typeof value === "string" && UUID_PATTERN.test(value);
}

export interface UserProfile {
  id: UserId;
  role: string;
  active: boolean;
}

export function getUserProfile(id: UserId): UserProfile {
  return {
    id,
    role: "student",
    active: true,
  };
}

function inspectCandidate(candidate: unknown): void {
  if (isUserId(candidate)) {
    console.log("Корректный UserId, профиль:", getUserProfile(candidate));
  } else {
    console.warn("Отклонено значение (не соответствует UserId):", candidate);
  }
}

console.log("Задача 3: UserId и сторож isUserId");
inspectCandidate("550e8400-e29b-41d4-a716-446655440000");
inspectCandidate("not-a-valid-uuid");
inspectCandidate(12345);