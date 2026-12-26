"use client";

import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { Input } from "components/ui/input";
import { BlobQuerResult } from "./blob-query-result";


const DEBOUNCE_MS = 345;


export default function BlobQuery() {
  const [hash, setHash] = useState("");
  const [debouncedHash, setDebouncedHash] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedHash(hash.trim());
    }, DEBOUNCE_MS);

    return () => clearTimeout(timeout);
  }, [hash]);

  return (
      <div className="mx-auto w-full max-w-5xl space-y-8">

        {/* Search */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              value={hash}
              onChange={(event) => setHash(event.target.value)}
              placeholder="Enter blob hash..."
              className="h-12 pl-10 font-mono text-sm"
              autoComplete="off"
              spellCheck={false}
              autoFocus
            />
          </div>
        </div>

        {/* Results */}
        {debouncedHash && (
          <div className="border-t pt-6">
            <BlobQuerResult hash={debouncedHash} />
          </div>
        )}
      </div>
  );
}

