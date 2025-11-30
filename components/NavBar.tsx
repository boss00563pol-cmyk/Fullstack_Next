"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface SessionUser {
  id: number;
  name: string;
  email: string;
}

export default function NavBar() {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/auth/me", {
          cache: "no-store",
          credentials: "include",
        });
        if (!res.ok) {
          setUser(null);
          return;
        }
        const data: SessionUser = await res.json();
        setUser(data);
      } finally {
        setChecking(false);
      }
    };
    load();
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
    setUser(null);
    window.location.href = "/";
  };

  return (
    <nav className="nav-links">
      <Link href="/tasks">Tasks</Link>
      <Link href="/tasks/view">View Tasks</Link>
      {checking ? null : user ? (
        <>
          <span className="nav-user">Hi, {user.name}</span>
          <button type="button" className="ghost nav-logout" onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <>
          <Link href="/register">Register</Link>
          <Link href="/login">Login</Link>
        </>
      )}
    </nav>
  );
}



