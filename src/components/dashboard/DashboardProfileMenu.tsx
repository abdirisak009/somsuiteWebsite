"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  clearCmsSession,
  cmsGetMe,
  getCmsUser,
  type CmsAuthUser,
} from "@/lib/cms-api";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, LogOut } from "lucide-react";

function initialsFromUser(user: CmsAuthUser | null): string {
  if (!user) return "?";
  const n = user.name?.trim();
  if (n) {
    const parts = n.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return n.slice(0, 2).toUpperCase();
  }
  const e = user.email?.trim();
  if (e) {
    return e.slice(0, 2).toUpperCase();
  }
  return "U";
}

export function DashboardProfileMenu() {
  const router = useRouter();
  const [user, setUser] = useState<CmsAuthUser | null>(null);

  useEffect(() => {
    setUser(getCmsUser());
    void cmsGetMe()
      .then(setUser)
      .catch(() => {
        /* server unreachable — keep the last known profile */
        setUser(getCmsUser());
      });
  }, []);

  const displayName = user?.name?.trim() || "User";
  const email = user?.email?.trim() || "—";
  const initials = initialsFromUser(user);

  const signOut = () => {
    clearCmsSession();
    router.replace("/dashboard/login");
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Open profile menu"
          className="flex items-center gap-2.5 rounded-lg p-1 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#25362c] text-xs font-semibold text-[#78d655]">
            {initials}
          </span>
          <span className="hidden text-sm font-medium sm:block">{displayName}</span>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" sideOffset={8} className="w-64 rounded-xl p-1.5">
        <div className="px-2.5 py-2">
          <p className="truncate text-sm font-semibold">{displayName}</p>
          <p className="truncate text-xs text-muted-foreground">{email}</p>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="cursor-pointer gap-2 rounded-lg px-2.5 py-2" onSelect={signOut}>
          <LogOut className="h-4 w-4" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
