"use client";

import Link from "next/link";

const Hello = () => {
  console.log("Hello Deepak, I am client side component");
  return (
    <div>
      <h1>I am a client side component</h1>
      <Link href={"/login"}>
        <button className="m-4 p-4 border border-black rounded-lg bg-green-200 cursor-pointer">
          Login
        </button>
      </Link>
      <Link href={"/signup"}>
        <button className="m-4 p-4 border border-black rounded-lg bg-red-200 cursor-pointer">
          signup
        </button>
      </Link>
      <Link href={"/dashboard"}>
        <button className="m-4 p-4 border border-black rounded-lg bg-red-200 cursor-pointer">
          Go to Dashboard
        </button>
      </Link>
      <Link href={"/dashboard/analytic"}>
        <button className="m-4 p-4 border border-black rounded-lg bg-red-200 cursor-pointer">
          Go to Dashboard Analytics
        </button>
      </Link>
    </div>
  );
};

export default Hello;
