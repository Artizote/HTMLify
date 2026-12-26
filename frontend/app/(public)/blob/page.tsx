import BlobQuery from "@/components/blob/blob-query";
import { PageShell } from "@/components/page-shell";


export default function BlobQueryPage() {
  return (
    <PageShell title="Blob Lookup" description="Lookup blobs by hash.">
      <BlobQuery />
    </PageShell>
  );
}

