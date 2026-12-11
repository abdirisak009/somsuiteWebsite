"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { ArrowDown, ArrowUp, ChevronDown, Plus, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { ImageUpload } from "@/components/dashboard/ImageUpload";
import { cn } from "@/lib/utils";

/*
 * Renders a form for any JSON content document, choosing inputs from the
 * shape of the page's defaults and from key names (see src/content/registry.ts):
 *   …image / …logo / …photo / …avatar / …src  → image upload
 *   …href / …url                                → link input
 *   long strings or …description / …text …      → textarea
 */

const IMAGE_KEY = /(image|logo|photo|avatar|src)$/i;
const LINK_KEY = /(href|url)$/i;
const LONG_KEY = /(description|body|text|paragraph|excerpt|subtitle|summary|quote|bio)$/i;

type Json = string | number | boolean | null | Json[] | { [k: string]: Json };

export function humanizeKey(key: string): string {
  const spaced = key
    .replace(/[-_]+/g, " ")
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .trim()
    .toLowerCase();
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

function isObject(v: unknown): v is Record<string, Json> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function itemTitle(item: Json, index: number): string {
  if (typeof item === "string") return item || `Item ${index + 1}`;
  if (isObject(item)) {
    for (const [k, v] of Object.entries(item)) {
      if (typeof v === "string" && v.trim() && !IMAGE_KEY.test(k) && !LINK_KEY.test(k)) {
        return v.length > 60 ? `${v.slice(0, 60)}…` : v;
      }
    }
  }
  return `Item ${index + 1}`;
}

/** The field to reveal, e.g. after clicking its text in the preview. `n` changes on every request. */
export type ContentFocus = { path: string; n: number } | null;
export const ContentFocusContext = createContext<ContentFocus>(null);

type FieldProps = {
  name: string;
  /** Where the value sits in the document, e.g. "hero.stats.0.label". */
  path: string;
  value: Json;
  template: Json;
  onChange: (v: Json) => void;
  depth?: number;
};

export function ContentField({ name, path, value, template, onChange, depth = 0 }: FieldProps) {
  const label = humanizeKey(name);

  if (typeof template === "string") {
    const str = typeof value === "string" ? value : "";
    if (IMAGE_KEY.test(name)) {
      return (
        <FieldShell label={label} path={path}>
          <ImageUpload value={str} onChange={onChange} height={140} contain={/logo|icon/i.test(name)} />
          <Input
            value={str}
            onChange={(e) => onChange(e.target.value)}
            placeholder="…or paste an image URL / path"
            className="mt-2 h-8 text-xs"
          />
        </FieldShell>
      );
    }
    const long = LONG_KEY.test(name) || template.length > 80 || str.length > 80;
    return (
      <FieldShell label={label} path={path}>
        {long ? (
          <Textarea value={str} onChange={(e) => onChange(e.target.value)} rows={3} />
        ) : (
          <Input
            value={str}
            onChange={(e) => onChange(e.target.value)}
            placeholder={LINK_KEY.test(name) ? "/page or https://…" : undefined}
          />
        )}
      </FieldShell>
    );
  }

  if (typeof template === "number") {
    return (
      <FieldShell label={label} path={path}>
        <Input
          type="number"
          value={typeof value === "number" ? value : 0}
          onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))}
        />
      </FieldShell>
    );
  }

  if (typeof template === "boolean") {
    return (
      <label className="flex items-center justify-between gap-3 py-1">
        <span className="text-sm font-medium">{label}</span>
        <Switch checked={value === true} onCheckedChange={(v) => onChange(v)} />
      </label>
    );
  }

  if (Array.isArray(template)) {
    return (
      <ArrayField
        label={label}
        path={path}
        value={Array.isArray(value) ? value : []}
        template={template}
        onChange={onChange}
        depth={depth}
      />
    );
  }

  if (isObject(template)) {
    const obj = isObject(value) ? value : {};
    return (
      <fieldset
        className={cn(
          "space-y-4 rounded-xl border border-border p-4 dark:border-white/10",
          depth > 0 && "bg-muted/20 dark:bg-white/[0.02]"
        )}
      >
        <legend className="px-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          {label}
        </legend>
        <ObjectFields path={path} value={obj} template={template} onChange={onChange} depth={depth + 1} />
      </fieldset>
    );
  }

  return null;
}

export function ObjectFields({
  path,
  value,
  template,
  onChange,
  depth = 0,
}: {
  path: string;
  value: Record<string, Json>;
  template: Record<string, Json>;
  onChange: (v: Record<string, Json>) => void;
  depth?: number;
}) {
  return (
    <div className="space-y-4">
      {Object.keys(template).map((key) => (
        <ContentField
          key={key}
          name={key}
          path={path ? `${path}.${key}` : key}
          value={value[key] ?? template[key]}
          template={template[key]}
          onChange={(v) => onChange({ ...value, [key]: v })}
          depth={depth}
        />
      ))}
    </div>
  );
}

function ArrayField({
  label,
  path,
  value,
  template,
  onChange,
  depth,
}: {
  label: string;
  path: string;
  value: Json[];
  template: Json[];
  onChange: (v: Json) => void;
  depth: number;
}) {
  const itemTemplate: Json = template[0] ?? "";
  const [open, setOpen] = useState<number | null>(null);
  const focus = useContext(ContentFocusContext);

  useEffect(() => {
    if (focus?.path.startsWith(`${path}.`)) {
      setOpen(Number(focus.path.slice(path.length + 1).split(".")[0]));
    }
  }, [focus, path]);

  const move = (from: number, to: number) => {
    if (to < 0 || to >= value.length) return;
    const next = [...value];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    onChange(next);
    setOpen(to);
  };
  const remove = (i: number) => {
    onChange(value.filter((_, idx) => idx !== i));
    setOpen(null);
  };
  const add = () => {
    onChange([...value, structuredClone(itemTemplate)]);
    setOpen(value.length);
  };

  const simple = typeof itemTemplate !== "object" || itemTemplate === null;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">
          {label} <span className="text-xs font-normal text-muted-foreground">({value.length})</span>
        </span>
        <Button type="button" variant="outline" size="sm" onClick={add} className="h-7 gap-1 text-xs">
          <Plus className="h-3.5 w-3.5" /> Add
        </Button>
      </div>

      <div className="space-y-2">
        {value.map((item, i) => {
          const controls = (
            <div className="flex shrink-0 items-center gap-0.5">
              <IconBtn label="Move up" onClick={() => move(i, i - 1)} disabled={i === 0}>
                <ArrowUp className="h-3.5 w-3.5" />
              </IconBtn>
              <IconBtn label="Move down" onClick={() => move(i, i + 1)} disabled={i === value.length - 1}>
                <ArrowDown className="h-3.5 w-3.5" />
              </IconBtn>
              <IconBtn label="Remove" onClick={() => remove(i)} danger>
                <Trash2 className="h-3.5 w-3.5" />
              </IconBtn>
            </div>
          );

          if (simple) {
            return (
              <div key={i} className="flex items-start gap-2">
                <div className="min-w-0 flex-1">
                  <ContentField
                    name={label.toLowerCase().endsWith("images") ? "image" : "text"}
                    path={`${path}.${i}`}
                    value={item}
                    template={itemTemplate}
                    onChange={(v) => onChange(value.map((x, idx) => (idx === i ? v : x)))}
                    depth={depth + 1}
                  />
                </div>
                {controls}
              </div>
            );
          }

          const expanded = open === i;
          return (
            <div key={i} className="rounded-xl border border-border dark:border-white/10">
              <div className="flex items-center gap-2 px-3 py-2">
                <button
                  type="button"
                  onClick={() => setOpen(expanded ? null : i)}
                  className="flex min-w-0 flex-1 items-center gap-2 text-left text-sm font-medium"
                >
                  <ChevronDown
                    className={cn("h-4 w-4 shrink-0 transition-transform", !expanded && "-rotate-90")}
                  />
                  <span className="truncate">{itemTitle(item, i)}</span>
                </button>
                {controls}
              </div>
              {expanded && (
                <div className="border-t border-border p-3 dark:border-white/10">
                  <ObjectFields
                    path={`${path}.${i}`}
                    value={isObject(item) ? item : {}}
                    template={itemTemplate as Record<string, Json>}
                    onChange={(v) => onChange(value.map((x, idx) => (idx === i ? v : x)))}
                    depth={depth + 1}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function FieldShell({
  label,
  path,
  children,
}: {
  label: string;
  path: string;
  children: React.ReactNode;
}) {
  return (
    <div className="scroll-mt-24 space-y-1.5 rounded-md" data-field={path}>
      <span className="block text-sm font-medium">{label}</span>
      {children}
    </div>
  );
}

function IconBtn({
  label,
  onClick,
  disabled,
  danger,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "rounded-md p-1.5 text-muted-foreground transition hover:bg-muted disabled:opacity-30 dark:hover:bg-white/10",
        danger && "hover:text-red-500"
      )}
    >
      {children}
    </button>
  );
}

export type { Json };
