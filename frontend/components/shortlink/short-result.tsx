import React from "react";

import { QRCode } from "@/components/qr-code";
import { ShortLink } from "@/lib/modules/shortlink/shortlink.types";
import { cn } from "@/lib/utils";
import { CopyableUrl } from "@/components/ui/copyable-url";


interface ShortResultProps extends React.HTMLAttributes<HTMLDivElement> {
  shortLink: ShortLink;
}

export const ShortResult = ({
  shortLink,
  className,
  ...props
}: ShortResultProps) => {
  return (
    <div
      {...props}
      className={cn(
        "w-full rounded-xl border border-border/20 bg-card p-6 shadow-sm",
        className,
      )}
    >
      <div className="flex flex-col gap-6 md:flex-row md:gap-6 md:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-5">
          <div className="min-w-0">
            <p className="text-[11px] font-medium tracking-widest text-foreground/70 mb-2">
              ShortLink - {shortLink.short} | {shortLink.hits} Hits
            </p>

            <CopyableUrl url={shortLink.url} showShare showOpen/>
          </div>

          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-widest text-foreground/70 mb-2">
              Original Link
            </p>

            <CopyableUrl
              url={shortLink.href}
              showOpen
            />
          </div>
        </div>

        <div className="hidden md:block w-px self-stretch bg-border/40" />

        <div className="block md:hidden h-px w-full bg-border/40" />

        <QRCode
          url={shortLink.url}
          fgColor="#000000"
          bgColor="#ffffff"
        />
      </div>
    </div>
  );
};

