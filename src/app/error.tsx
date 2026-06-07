"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 bg-[#25362c] px-4 text-center text-white">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="max-w-md text-sm text-white/60">
        The page could not load. Try again or return home.
      </p>
      <div className="flex gap-3">
        <Button type="button" onClick={() => reset()} className="rounded-full bg-[#78d655] text-[#25362c]">
          Try again
        </Button>
        <Button asChild variant="outline" className="rounded-full border-white/20 text-white">
          <Link href="/">Go home</Link>
        </Button>
      </div>
    </div>
  );
}
