"use client";

import { useState } from "react";

import { ShortResult } from "@/components/shortlink/short-result";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { createShortLink } from "@/lib/modules/shortlink/shortlink.api";
import { ShortLink as ShortLinkType } from "@/lib/modules/shortlink/shortlink.types";


export function Shortlink() {
  const [url, setUrl] = useState("");
  const [urlError, setUrlError] = useState("");
  const [shortLinkResult, setShortLinkResult] =
    useState<ShortLinkType | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [isPending, setIsPending] = useState(false);

  const handleSubmit = async () => {
    setUrlError("");
    setIsPending(true);

    try {
      const { data, error } = await createShortLink(url.trim(), isNew);

      if (error) {
        setUrlError(error);
        return;
      }

      setShortLinkResult(data);
      setUrl("");
    } catch {
      setUrlError("Something went wrong. Please try again.");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label
            htmlFor="shortlink-url"
            className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground"
          >
            Enter URL
          </Label>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Input
              id="shortlink-url"
              type="url"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                if (urlError) setUrlError("");
              }}
              placeholder="https://example.com/your-long-url"
              className="min-w-0 flex-1"
            />

            <Button
              onClick={handleSubmit}
              className="w-full sm:w-auto"
              disabled={isPending || !url.trim()}
            >
              {isPending ? "Shorting..." : "Short URL"}
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Switch
            id="new-link-toggle"
            checked={isNew}
            onCheckedChange={setIsNew}
          />

          <div className="space-y-0.5">
            <Label
              htmlFor="new-link-toggle"
              className="text-sm font-medium cursor-pointer"
            >
              Create new link
            </Label>

            <p className="text-xs text-muted-foreground">
              Generate a new shortlink instead of retrieving an existing one.
            </p>
          </div>
        </div>
      </div>

      {urlError && (
        <p className="text-destructive text-sm bg-destructive/10 p-2 w-fit rounded-md">
          {urlError}
        </p>
      )}

      {shortLinkResult && (
        <ShortResult shortLink={shortLinkResult} className="mt-8" />
      )}
    </div>
  );
};

