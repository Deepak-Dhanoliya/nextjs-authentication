"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  // Check token in cookies
  useEffect(() => {
    const loadUser = async () => {
      const res = await fetch("/api/auth/me");
      if (res.status === 401) {
        router.push("/login");
        return;
      }
      const data = await res.json();
      setUser(data.user);
    };
    loadUser();
  }, []);

  const logout = async () => {
    await fetch("/api/auth/logout");
    router.push("/login");
  };

  if (!user) return <p className="p-6">Loading dashboard...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Welcome, {user.email}</h1>

      <p className="mt-4">This is a protected page visible only to logged-in users.</p>

      <button
        onClick={logout}
        className="mt-6 bg-red-600 text-white p-2"
      >
        Logout
      </button>
    </div>
  );
}

