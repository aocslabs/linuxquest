"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { baca } from "@/lib/simpan";
import { useUserStore } from "@/lib/store";

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  const setUser = useUserStore((s) => s.setUser);

  // Satu pemain per browser. Baru diisi setelah halaman hidup, karena server tidak punya localStorage.
  useEffect(() => setUser({ id: "petualang", avatar: baca<string | null>("avatar", null) }), [setUser]);

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
