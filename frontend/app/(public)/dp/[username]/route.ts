import { NextRequest } from "next/server";

import { APICall } from "@/lib/fetch/api";


export async function GET(_: NextRequest, { params }: { params: Promise<{ username: string; }> }) {
  const { username } = await params;
  const { response } = await APICall(`/v1/users/${username}/dp`);

  if (!response) {
    return new Response("DP not found.", {
      status: 404,
    });
  }

  return new Response(response.body, {
    status: 200,
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

