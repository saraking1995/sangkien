import { useState, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Moon, Sun, Search as SearchIcon } from "lucide-react";

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useSettings } from "@/lib/settings";
import { Toaster } from "@/components/ui/sonner";

function HeaderBar() {
  const { theme, setTheme } = useSettings();
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ to: "/search", search: { q } as never });
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b bg-card/95 px-2 backdrop-blur supports-[backdrop-filter]:bg-card/80 sm:px-4">
      <SidebarTrigger className="h-10 w-10" />
      <form onSubmit={submit} className="relative ml-auto w-full max-w-md">
        <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Tìm GSD, overlap, GCP…"
          className="h-10 pl-9"
          aria-label="Tìm kiếm"
        />
      </form>
      <Button
        variant="outline"
        size="icon"
        className="h-10 w-10 shrink-0"
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        aria-label="Đổi chế độ sáng/tối"
      >
        {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      </Button>
    </header>
  );
}

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <HeaderBar />
          <main className="flex-1">{children}</main>
          <footer className="border-t px-4 py-4 text-center text-xs text-muted-foreground">
            <p>
              Tài liệu tham khảo ·{" "}
              <Link to="/legal" className="underline underline-offset-2 hover:text-foreground">
                Miễn trừ trách nhiệm
              </Link>
            </p>
          </footer>
        </div>
      </div>
      <Toaster position="top-center" richColors />
    </SidebarProvider>
  );
}
