import { NextResponse } from "next/server";
import { buildPenHtml } from "@/lib/modules/pen/pen.utils";
import { getPenById, hitPen } from "@/lib/modules/pen/pen.api"


export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const { data, error } = await getPenById(id);
  if (error || !data) {
    // TODO: fix
    return;
  }

  const html = buildPenHtml(
    data.title,
    data.body_content,
    data.head_content,
    data.css_content,
    data.js_content,
  );

  void hitPen(id);

  return new NextResponse(html, {
    headers: {
      "Content-Type": "text/html",
    },
  });
}
