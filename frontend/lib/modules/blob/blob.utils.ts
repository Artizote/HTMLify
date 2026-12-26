import { APICall } from "lib/fetch/api"

import type { BlobMeta } from "./blob.types"


const VALID_HASH_CHARS = new Set("0123456789abcdef");


export function isValidBlobHash(hash: string): Boolean {
  if (hash.length != 64)
    return false;

  hash = hash.toLowerCase();

  for (let char of hash)
    if (!VALID_HASH_CHARS.has(char))
      return false;

  return true;
}

export async function getBlobMeta(hash: string): Promise<BlobMeta | null> {
  if (!isValidBlobHash(hash)) return null;
  const { response } = await APICall(`/v1/blobs/${hash}`);
  if (!response) return null;
  return response.json();
}

export async function getBlobContentByHash(hash: string): Promise<ReadableStream<Uint8Array> | null> {
  if (!isValidBlobHash(hash)) return null;
  const { response } = await APICall(`/v1/blobs/${hash}/content`);
  return response?.body ?? null;
}

export async function getBlobContent(blob: BlobMeta): Promise<ReadableStream<Uint8Array> | null> {
  return getBlobContentByHash(blob.hash);
}

