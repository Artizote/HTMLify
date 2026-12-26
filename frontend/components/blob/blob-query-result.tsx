"use client";

import { useEffect, useState } from "react";
import { Download, FileBox, FileQuestion, } from "lucide-react";

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card";
import { CopyableUrl } from "@/components/ui/copyable-url";
import { formatBytes } from "@/lib/utils";
import { isValidBlobHash, getBlobMeta, BlobMeta } from "@/lib/modules/blob";


export function BlobQuerResult({ hash }: { hash: string }) {
  const [blob, setBlob] = useState<BlobMeta | null>(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!hash) {
      setBlob(null);
      return;
    }

    let cancelled = false;

    async function fetchBlob() {
      setLoading(true);
      setError(false);
      setBlob(null);

      try {
        const blobMeta = await getBlobMeta(hash);

        if (!cancelled) {
          setBlob(blobMeta);
        }
      } catch {
        if (!cancelled) {
          setError(true);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchBlob();

    return () => {
      cancelled = true;
    };
  }, [hash]);


  if (loading || !hash) return null;

  if (error) {
    return (
      <Card>
        <CardContent className="flex items-center gap-3 py-6">
          <FileQuestion className="h-8 w-8 text-destructive" />

          <div>
            <p className="font-medium">Something went wrong</p>
            <p className="text-sm text-muted-foreground">
              Unable to retrieve blob information. Please try again.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!blob) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-10 text-center">
          <FileQuestion className="mb-3 h-9 w-9 text-muted-foreground/50" />

          <p className="font-medium">Blob not found</p>

          <p className="mt-1 text-sm text-muted-foreground">
            {isValidBlobHash(hash)
              ? "No blob was found with the provided hash."
              : "Blob hash is invalid. It must be a 64-character hexadecimal string."
            }
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="space-y-5 p-5">
        <CopyableUrl url={blob.hash} />

        {/* Blob Info */}
        <div className="flex items-center gap-3 rounded-md border p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
            <FileBox className="h-5 w-5 text-muted-foreground" />
          </div>

          <div className="min-w-0 flex-1">
            <p className="break-all text-sm text-muted-foreground">{blob.hash}</p>
            <p className="font-semibold">{formatBytes(blob.size)}</p>
            <p className="text-xs text-muted-foreground">{blob.size.toLocaleString()} bytes</p>
          </div>
        </div>

        {/* Download Button */}
        <Button className="w-full" asChild>
          <a href={`/api/v1/blobs/${blob.hash}/content`}>
            <Download className="mr-2 h-4 w-4" />
            Download Blob
          </a>
        </Button>
      </CardContent>
    </Card>
  );
}
