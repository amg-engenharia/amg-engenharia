"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import {
  getSession,
  subscribeToSession,
  getSessionServerSnapshot,
  type AuthUser,
} from "../lib/auth";

export default function AuthGuard({
  children,
}: {
  children: (user: AuthUser) => React.ReactNode;
}) {
  const router = useRouter();
  const session = useSyncExternalStore(
    subscribeToSession,
    getSession,
    getSessionServerSnapshot
  );

  useEffect(() => {
    if (!session) {
      router.replace("/login?redirect=/painel");
    }
  }, [session, router]);

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--slate-900)]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 rounded-full border-2 border-[var(--brand-primary)] border-t-transparent animate-spin" />
          <p className="text-[var(--slate-400)] text-sm">
            Verificando sessão...
          </p>
        </div>
      </div>
    );
  }

  return <>{children(session.user)}</>;
}
