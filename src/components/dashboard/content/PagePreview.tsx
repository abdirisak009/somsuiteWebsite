"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Monitor, Smartphone } from "lucide-react";
import type { PreviewMessage, PreviewPickMessage } from "@/lib/content-preview";
import type { SiteContentMap } from "@/lib/site-content";
import { cn } from "@/lib/utils";

const DEVICES = [
  { id: "desktop", label: "Computer", width: 1280, icon: Monitor },
  { id: "mobile", label: "Phone", width: 390, icon: Smartphone },
] as const;

/** The real page in a frame, showing unsaved edits as they are typed. */
export function PagePreview({
  path,
  content,
  scrollTo,
  onPick,
}: {
  path: string;
  content: SiteContentMap;
  scrollTo?: "bottom";
  onPick: (pick: PreviewPickMessage) => void;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [device, setDevice] = useState<(typeof DEVICES)[number]>(DEVICES[0]);
  const [size, setSize] = useState({ width: 0, height: 0 });

  const send = useCallback(
    (first: boolean) => {
      const message: PreviewMessage = {
        type: "somsuite:preview-content",
        content,
        scrollTo: first ? scrollTo : undefined,
      };
      frame.current?.contentWindow?.postMessage(message, window.location.origin);
    },
    [content, scrollTo]
  );

  useEffect(() => send(false), [send]);

  useEffect(() => {
    const onMessage = (e: MessageEvent<PreviewMessage>) => {
      if (e.origin !== window.location.origin || e.source !== frame.current?.contentWindow) return;
      if (e.data?.type === "somsuite:preview-ready") send(true);
      if (e.data?.type === "somsuite:preview-pick") onPick(e.data);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [send, onPick]);

  useEffect(() => {
    if (!box.current) return;
    const observer = new ResizeObserver(([entry]) => {
      setSize({ width: entry!.contentRect.width, height: entry!.contentRect.height });
    });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  const scale = Math.min(1, size.width / device.width);

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2">
        <p className="truncate text-sm text-muted-foreground">
          Click any text or image to edit it.
        </p>
        <div className="flex shrink-0 gap-1" role="group" aria-label="Preview size">
          {DEVICES.map((d) => (
            <button
              key={d.id}
              type="button"
              aria-label={d.label}
              title={d.label}
              aria-pressed={device.id === d.id}
              onClick={() => setDevice(d)}
              className={cn(
                "rounded-md p-2 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
                device.id === d.id ? "bg-[#25362c] text-white" : "text-muted-foreground hover:bg-muted"
              )}
            >
              <d.icon className="h-4 w-4" />
            </button>
          ))}
        </div>
      </div>
      <div ref={box} className="relative min-h-0 flex-1 overflow-hidden bg-muted">
        {size.width > 0 && (
          <iframe
            ref={frame}
            src={path}
            title="Page preview"
            className="absolute left-1/2 top-0 origin-top border-0 bg-white"
            style={{
              width: device.width,
              height: size.height / scale,
              transform: `translateX(-50%) scale(${scale})`,
            }}
          />
        )}
      </div>
    </div>
  );
}
