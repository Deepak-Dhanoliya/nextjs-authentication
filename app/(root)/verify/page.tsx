"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";

export default function VerifyPage() {
  const router = useRouter();
  const params = useSearchParams();
  const email = params.get("email");

  const [otp, setOtp] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/auth/verify-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, otp }),
    });

    const data = await res.json();
    setLoading(false);

    if (res.ok) {
      setMsg("OTP Verified! Redirecting...");
      router.push("/login");
    } else {
      setMsg(data.error || "Invalid OTP");
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Verify Email</h1>

      <p className="text-sm mb-4">OTP sent to: {email}</p>

      <form onSubmit={handleVerify} className="space-y-4">
        <input
          className="border p-2 w-full"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />

        <button className="bg-green-600 text-white p-2 w-full">
          {loading ? "Verifying..." : "Verify OTP"}
        </button>
      </form>

      {msg && <p className="mt-4 text-center text-sm">{msg}</p>}
    </div>
  );
}
