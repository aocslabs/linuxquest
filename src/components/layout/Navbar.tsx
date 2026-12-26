"use client";

import Link from "next/link";
import { useUserStore } from "@/lib/store";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export function Navbar() {
  const user = useUserStore((s) => s.user);

  return (
    <header className="border-b-2 border-black bg-[#38bdf8]">
      <nav className="flex items-center justify-between gap-4 px-4 py-3">
        <Link href="/dashboard" className="font-head text-xl font-bold uppercase tracking-wide text-black">
          LinuxQuest
        </Link>
        <div className="flex items-center gap-2">
          <Link href="/profile" aria-label="Profil">
            <Avatar className="size-8 border-2 border-black">
              {user?.avatar && <AvatarImage src={user.avatar} alt="Foto profil" />}
              <AvatarFallback>P</AvatarFallback>
            </Avatar>
          </Link>
        </div>
      </nav>
    </header>
  );
}
