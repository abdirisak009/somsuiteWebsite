"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  CmsApiError,
  clearCmsSession,
  cmsGetMe,
  getCmsToken,
  setCmsSession,
} from "@/lib/cms-api";

type GateState = "loading" | "ready" | "unauthed" | "offline";

export function DashboardAuthGate({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [state, setState] = useState<GateState>("loading");
  const [offlineMessage, setOfflineMessage] = useState("");

  const verify = useCallback(async () => {
    setState("loading");
    const token = getCmsToken();
    if (!token) {
      setState("unauthed");
      return;
    }
    try {
      setCmsSession(token, await cmsGetMe());
      setState("ready");
    } catch (e) {
      // 401/403: the session is not valid here. Anything else is the server's
      // problem, so keep the session and let the user retry.
      if (e instanceof CmsApiError && (e.status === 401 || e.status === 403)) {
        clearCmsSession();
        setState("unauthed");
        return;
      }
      setOfflineMessage(e instanceof Error ? e.message : "Unexpected error");
      setState("offline");
    }
  }, []);

  useEffect(() => {
    void verify();
  }, [verify]);

  useEffect(() => {
    if (state === "unauthed") {
      router.replace("/dashboard/login");
    }
  }, [state, router]);

  if (state === "offline") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[hsl(var(--background))] px-4">
        <div role="alert" className="max-w-md space-y-4 text-center">
          <h1 className="text-xl font-bold text-foreground">Dashboard unavailable</h1>
          <p className="text-sm text-muted-foreground">{offlineMessage}</p>
          <Button type="button" onClick={() => void verify()}>
            Try again
          </Button>
        </div>
      </div>
    );
  }

  if (state === "loading" || state === "unauthed") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[hsl(var(--background))]">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-[hsl(var(--brand-accent))] border-t-transparent" />
          <p className="text-sm text-zinc-500">
            {state === "unauthed" ? "Redirecting to sign in…" : "Loading…"}
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
