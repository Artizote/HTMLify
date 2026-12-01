import { cookies } from "next/headers";

import { setCookie } from "@/app/api/auth/utils";
import { env } from "@/lib/env";

export async function POST(request: Request) {
  const formData = await request.formData();

  try {
    const response = await fetch(
      `${env.NEXT_PUBLIC_BACKEND_API_URL}/v1/auth/token`,
      {
        method: "POST",
        body: formData,
      },
    );

    if (!response.ok) {
      return response;
    }

    const data: { access_token?: string; refresh_token?: string } = await response.json();

    if (!data.access_token || !data.refresh_token) {
      return Response.json(
        { detail: "Invalid authentication response" },
        { status: 502 },
      );
    }

    const cookieStore = await cookies();

    await setCookie(cookieStore, data.access_token, "access_token");
    await setCookie(cookieStore, data.refresh_token, "refresh_token");

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Token route error:", error);
    return new Response(JSON.stringify({ detail: "Internal Server Error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
