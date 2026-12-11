"use client";

import * as React from "react";
import { ImagePlus, Loader2, X, Upload } from "lucide-react";
import { cmsUploadFile, CmsApiError } from "@/lib/cms-api";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type ImageUploadProps = {
  /** Current image URL (stored value). */
  value?: string;
  onChange: (url: string) => void;
  className?: string;
  /** Square-ish preview height in px (default 160). */
  height?: number;
  /** Logos and icons: show the whole image, on a tone where dark and white art both read. */
  contain?: boolean;
};

/**
 * Uploads an image to the backend (stored in MinIO on the server) and reports back its path.
 * Shows a live preview and a remove button.
 */
export function ImageUpload({ value, onChange, className, height = 160, contain }: ImageUploadProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [busy, setBusy] = React.useState(false);

  const pick = () => inputRef.current?.click();

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // allow re-selecting the same file
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file");
      return;
    }
    setBusy(true);
    try {
      const res = await cmsUploadFile(file);
      onChange(res.url);
      toast.success("Image uploaded");
    } catch (err) {
      toast.error(
        err instanceof CmsApiError ? err.message : "Upload failed"
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={cn("space-y-2", className)}>
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
        className="hidden"
        onChange={onFile}
      />

      {value ? (
        <div
          className="group relative overflow-hidden rounded-xl border border-border dark:border-white/10"
          style={{ height }}
        >
          <img
            src={value}
            alt="Uploaded preview"
            className={cn("h-full w-full", contain ? "bg-[#8fa398] object-contain p-4" : "object-cover")}
          />
          <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/55 opacity-0 transition-opacity group-hover:opacity-100">
            <button
              type="button"
              onClick={pick}
              disabled={busy}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white/25"
            >
              {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
              Replace
            </button>
            <button
              type="button"
              onClick={() => onChange("")}
              className="inline-flex items-center gap-1.5 rounded-lg bg-red-500/80 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-red-500"
            >
              <X className="h-3.5 w-3.5" />
              Remove
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={pick}
          disabled={busy}
          style={{ height }}
          className={cn(
            "flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed transition",
            "border-border bg-muted/30 text-muted-foreground hover:border-[hsl(var(--brand-accent)/0.5)] hover:text-foreground",
            "dark:border-white/12 dark:bg-white/[0.02] dark:hover:border-[#78d655]/40"
          )}
        >
          {busy ? (
            <>
              <Loader2 className="h-6 w-6 animate-spin text-[hsl(var(--brand-accent))]" />
              <span className="text-xs font-medium">Uploading…</span>
            </>
          ) : (
            <>
              <ImagePlus className="h-6 w-6" strokeWidth={1.75} />
              <span className="text-xs font-medium">Click to upload an image</span>
              <span className="text-[10px] opacity-70">PNG, JPG, WEBP · max 20MB</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}
