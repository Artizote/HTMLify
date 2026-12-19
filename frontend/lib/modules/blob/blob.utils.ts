import { APICall } from "lib/fetch/api"

import type { BlobMeta } from "./blob.types"


export async function getBlobMeta(hash: string): Promise<BlobMeta | null> {
  const { response } = await APICall(`/v1/blobs/${hash}`);
  if (!response) return null;
  return response.json();
}

export async function getBlobContentByHash(hash: string): Promise<ReadableStream<Uint8Array> | null> {
  const { response } = await APICall(`/v1/blobs/${hash}/content`);
  return response?.body ?? null;
}

export async function getBlobContent(blob: BlobMeta): Promise<ReadableStream<Uint8Array> | null> {
  return getBlobContentByHash(blob.hash);
}

