import { ExternalLink, Folder, RotateCw, Trash2 } from "lucide-react";

import { FileIcon } from "@/components/dashboard/file-icon";
import { Button } from "@/components/ui/button";
import { formatBytes } from "@/lib/utils/format";

interface FileListItemProps {
  name: string;
  size: number;
  progress: number;
  subtitle?: string;
  error?: string;
  onFolder?: (e: React.MouseEvent) => void;
  onOpen?: (e: React.MouseEvent) => void;
  onRetry?: (e: React.MouseEvent) => void;
  onRemove?: (e: React.MouseEvent) => void;
}

export function FileListItem({
  name,
  size,
  progress,
  subtitle,
  error,
  onFolder,
  onOpen,
  onRetry,
  onRemove,
}: FileListItemProps) {
  const done = progress >= 100;

  return (
    <div className="flex items-center gap-3 p-2 relative border-b border-border/40 hover:bg-foreground/5 overflow-hidden">
      {!done && (
        <div
          style={{ width: `${progress}%` }}
          className="absolute inset-y-0 left-0 bg-primary/15 transition-all duration-200 pointer-events-none"
        />
      )}

      <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10">
        <FileIcon path={name} />
      </div>

      <div className="relative z-10 min-w-0 flex-1 text-left">
        <p className="truncate text-sm font-medium">{name}</p>

        {subtitle && (
          <p className="truncate text-[11px] text-muted-foreground font-mono">
            {subtitle}
          </p>
        )}

        {error && (
          <p className="truncate text-xs text-destructive">{error}</p>
        )}

        <p className="text-xs text-muted-foreground">{formatBytes(size)}</p>
      </div>

      {!done && (
        <span className="relative z-10 shrink-0 text-xs text-muted-foreground">
          {progress}%
        </span>
      )}
      {onRetry && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          title="Retry"
          className="h-8 w-8 shrink-0 text-muted-foreground hover:bg-background hover:text-foreground"
          onClick={onRetry}
        >
          <RotateCw className="h-4 w-4" />
        </Button>
      )}
      {onFolder && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          title="Open in folder"
          className="h-8 w-8 shrink-0 text-muted-foreground hover:bg-background hover:text-foreground"
          onClick={onFolder}
        >
          <Folder className="h-4 w-4" />
        </Button>
      )}
      {onOpen && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          title="Open"
          className="h-8 w-8 shrink-0 text-muted-foreground hover:bg-background hover:text-foreground"
          onClick={onOpen}
        >
          <ExternalLink className="h-4 w-4" />
        </Button>
      )}
      {onRemove && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          title="Remove"
          className="h-8 w-8 shrink-0 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
          onClick={onRemove}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
}
