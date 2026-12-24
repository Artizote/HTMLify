import { NextRequest, NextResponse } from "next/server";
import { getShortLinkByShort, hitShortLink } from "lib/modules/shortlink/shortlink.api";
import { env } from "@/lib/env";


export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  // in future `short` would be renamed to `id`
  const { id } = await params;
  const searchParams = request.nextUrl.searchParams;
  const shortlink = await getShortLinkByShort(id);
  if (!shortlink) {
    return NextResponse.redirect(new URL("/r", env.NEXT_PUBLIC_SITE_URL));
  }
  const url = new URL(shortlink.href, env.NEXT_PUBLIC_SITE_URL + "/r/");
  if (searchParams.size) {
    searchParams.forEach((value, key) => url.searchParams.append(key, value));
  }
  hitShortLink(shortlink.id);
  return NextResponse.redirect(url);
}
