import Link from "next/link";
import React from "react";

const user = async () => {
  await new Promise((r) => setTimeout(r, 1500));
  return (
    <main className="text-5xl">
        <div><h1>Dashboard users</h1></div>
      <ul className="m-4 list-none flex">
        <li className="m-4">
          <Link
            href={"/dashboard/user/1"}
            className="m-2 p-2 border border-black rounded-lg bg-green-200"
          >
            User 1
          </Link>
        </li>
        <li className="m-4">
          <Link
            href={"/dashboard/user/2"}
            className="m-2 p-2 border border-black rounded-lg bg-green-200"
          >
            User 2
          </Link>
        </li>
        <li className="m-4">
          <Link
            href={"/dashboard/user/3"}
            className="m-2 p-2 border border-black rounded-lg bg-green-200"
          >
            User 3
          </Link>
        </li>
        <li className="m-4">
          <Link
            href={"/dashboard/user/4"}
            className="m-2 p-2 border border-black rounded-lg bg-green-200"
          >
            User 4
          </Link>
        </li>
      </ul>
    </main>
  );
};

export default user;
