"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, Zap } from "lucide-react";
import { useFavoritesStore } from "@/lib/store/favorites";
import { Button } from "@/components/ui/button";
import type { Session } from "next-auth";

interface NavbarProps {
  session?: Session | null;
}

export function Navbar({ session }: NavbarProps) {
  const count = useFavoritesStore((s) => s.count);

  return (
    <nav className="sticky top-0 z-40 border-b border-border bg-card/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg shrink-0">
          <Zap className="h-5 w-5 text-yellow-400 fill-yellow-400" />
          <span className="hidden sm:block">Pokédex Lite</span>
        </Link>

        <div className="flex items-center gap-3">
          <Link href="/favorites">
            <Button variant="ghost" size="sm" className="gap-2 relative">
              <Heart className="h-4 w-4" />
              <span className="hidden sm:inline">Favorites</span>
              {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {count > 99 ? "99+" : count}
                </span>
              )}
            </Button>
          </Link>

          {session?.user ? (
            <div className="flex items-center gap-2">
              {session.user.image && (
                <Image
                  src={session.user.image}
                  alt={session.user.name ?? "User"}
                  width={32}
                  height={32}
                  className="rounded-full border border-border"
                />
              )}
              <span className="text-sm hidden md:block">{session.user.name}</span>
              <form action="/api/auth/signout" method="POST">
                <Button type="submit" variant="ghost" size="sm">
                  Sign out
                </Button>
              </form>
            </div>
          ) : (
            <form action="/api/auth/signin/github" method="POST">
              <Button type="submit" variant="outline" size="sm">
                Sign in
              </Button>
            </form>
          )}
        </div>
      </div>
    </nav>
  );
}
