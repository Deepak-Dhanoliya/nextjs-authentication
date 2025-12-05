"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const handleSignup = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      let data = null;

      // SAFELY PARSE JSON ONLY IF AVAILABLE
      try {
        data = await res.json();
      } catch (err) {
        console.log("⚠ API returned no JSON body");
      }

      setLoading(false);

      if (res.ok) {
        setMsg("OTP sent to your email! Redirecting...");
        router.push(`/verify?email=${email}`);
      } else {
        setMsg(data?.error || "Something went wrong");
      }
    } catch (error) {
      console.error(error);
      setLoading(false);
      setMsg("Network error");
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Signup</h1>

      <form onSubmit={handleSignup} className="space-y-4">
        <input
          className="border p-2 w-full"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="border p-2 w-full"
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="border p-2 w-full"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          disabled={loading}
          className="bg-blue-600 text-white p-2 w-full cursor-pointer hover:bg-blue-800"
        >
          {loading ? "Processing..." : "Sign Up"}
        </button>
      </form>
      <div className="my-4">
        <p>Already have an account? <Link href={'/login'} className="text-blue-400 hover:text-blue-700">Login here</Link></p>
      </div>

      {msg && <p className="mt-4 text-center text-sm">{msg}</p>}
    </div>
  );
}
