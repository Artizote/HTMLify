import { APICall } from "@/lib/fetch/api";
import { UserFullInfo } from "@/lib/modules/user/user.types";


const isServer = typeof window === "undefined";

export async function getMe(): Promise<UserFullInfo | null> {
  try {
    if (isServer) {
      const { headers } = await import("next/headers");
      const headersList = await headers();
      const cached = headersList.get("x-user-data");
      if (cached) {
        return JSON.parse(cached) as UserFullInfo;
      }
    }
  } catch {}

  const { response, error } = await APICall(`/v1/users/me`);
  if (error) return null;

  return response?.json() as Promise<UserFullInfo>;
}
