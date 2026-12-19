import { getBlobContentByHash } from "lib/modules/blob"


export async function GET(_: Request, { params }: { params: Promise<{ hash: string }> }) {
  const { hash } = await params;
  const content = await getBlobContentByHash(hash);
  if (content == null) {
    return new Response("Blob not found", { status: 404 });
  }
  return new Response(content, {
    status: 200,
    headers: {
      "Content-Type": "application/octet-stream",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
