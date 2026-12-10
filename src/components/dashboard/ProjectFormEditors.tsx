"use client";

import { useState, type ReactNode } from "react";
import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ImageUpload } from "@/components/dashboard/ImageUpload";

const removeBtnClass =
  "h-9 w-9 shrink-0 rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive";

/** Titled group of fields inside the project form. */
export function FormSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-3 rounded-2xl border bg-card/40 p-4 dark:border-white/10">
      <div>
        <h3 className="text-sm font-semibold text-foreground dark:text-zinc-100">
          {title}
        </h3>
        {description && (
          <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
        )}
      </div>
      <div className="grid gap-3">{children}</div>
    </section>
  );
}

function replaceAt<T>(list: T[], index: number, value: T): T[] {
  return list.map((v, i) => (i === index ? value : v));
}

function removeAt<T>(list: T[], index: number): T[] {
  return list.filter((_, i) => i !== index);
}

/** Add / remove list of free-text strings (e.g. highlights). */
export function StringListEditor({
  value,
  onChange,
  placeholder,
  addLabel = "Add item",
}: {
  value: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
  addLabel?: string;
}) {
  return (
    <div className="grid gap-2">
      {value.map((item, i) => (
        <div key={i} className="flex items-center gap-2">
          <Input
            value={item}
            onChange={(e) => onChange(replaceAt(value, i, e.target.value))}
            placeholder={placeholder}
            className="rounded-xl"
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className={removeBtnClass}
            onClick={() => onChange(removeAt(value, i))}
            aria-label="Remove"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="w-fit rounded-xl"
        onClick={() => onChange([...value, ""])}
      >
        <Plus className="mr-1.5 h-4 w-4" />
        {addLabel}
      </Button>
    </div>
  );
}

export type DetailRow = { label: string; value: string };

/** Add / remove list of label + value rows (free-form project facts). */
export function DetailsEditor({
  value,
  onChange,
}: {
  value: DetailRow[];
  onChange: (next: DetailRow[]) => void;
}) {
  return (
    <div className="grid gap-2">
      {value.map((row, i) => (
        <div key={i} className="flex items-center gap-2">
          <Input
            value={row.label}
            onChange={(e) =>
              onChange(replaceAt(value, i, { ...row, label: e.target.value }))
            }
            placeholder="Label (e.g. Duration)"
            className="w-2/5 rounded-xl"
          />
          <Input
            value={row.value}
            onChange={(e) =>
              onChange(replaceAt(value, i, { ...row, value: e.target.value }))
            }
            placeholder="Value (e.g. 6 months)"
            className="flex-1 rounded-xl"
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className={removeBtnClass}
            onClick={() => onChange(removeAt(value, i))}
            aria-label="Remove detail"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="w-fit rounded-xl"
        onClick={() => onChange([...value, { label: "", value: "" }])}
      >
        <Plus className="mr-1.5 h-4 w-4" />
        Add detail
      </Button>
    </div>
  );
}

/** Gallery of uploadable images with add / remove. */
export function GalleryEditor({
  value,
  onChange,
}: {
  value: string[];
  onChange: (next: string[]) => void;
}) {
  return (
    <div className="grid gap-3">
      {value.map((url, i) => (
        <div key={i} className="flex items-start gap-2">
          <div className="grid flex-1 gap-2">
            <ImageUpload
              value={url}
              onChange={(next) => onChange(replaceAt(value, i, next))}
              height={120}
            />
            <Input
              value={url}
              onChange={(e) => onChange(replaceAt(value, i, e.target.value))}
              placeholder="…or paste an image URL"
              className="rounded-xl text-xs"
            />
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className={removeBtnClass}
            onClick={() => onChange(removeAt(value, i))}
            aria-label="Remove image"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="w-fit rounded-xl"
        onClick={() => onChange([...value, ""])}
      >
        <Plus className="mr-1.5 h-4 w-4" />
        Add gallery image
      </Button>
    </div>
  );
}

/** Tag chips with an input; Enter or comma adds a tag. */
export function TagInput({
  value,
  onChange,
  placeholder = "Type a tag and press Enter",
}: {
  value: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
}) {
  const [draft, setDraft] = useState("");

  const commit = (raw: string) => {
    const parts = raw
      .split(/[,;]+/)
      .map((t) => t.trim())
      .filter(Boolean);
    if (parts.length === 0) return;
    const next = [...value];
    for (const p of parts) {
      if (!next.some((t) => t.toLowerCase() === p.toLowerCase())) next.push(p);
    }
    onChange(next);
    setDraft("");
  };

  return (
    <div className="grid gap-2">
      {value.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {value.map((tag, i) => (
            <span
              key={`${tag}-${i}`}
              className="inline-flex items-center gap-1 rounded-full border bg-muted/60 py-0.5 pl-2.5 pr-1 text-xs font-medium dark:border-white/10"
            >
              {tag}
              <button
                type="button"
                className="rounded-full p-0.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                onClick={() => onChange(removeAt(value, i))}
                aria-label={`Remove tag ${tag}`}
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      )}
      <Input
        value={draft}
        onChange={(e) => {
          const v = e.target.value;
          if (/[,;]/.test(v)) commit(v);
          else setDraft(v);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            commit(draft);
          } else if (e.key === "Backspace" && !draft && value.length) {
            onChange(value.slice(0, -1));
          }
        }}
        onBlur={() => commit(draft)}
        placeholder={placeholder}
        className="rounded-xl"
      />
    </div>
  );
}
