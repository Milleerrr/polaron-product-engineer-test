"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="space-y-2 ms-4 py-4">
          <h2 className="text-2xl font-bold text-purple-600">Next.js App</h2>
        </div>
        <div className="flex gap-4 pb-4">
          <Link
            href="/"
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              pathname === "/"
                ? "text-purple-600 bg-purple-50"
                : "text-gray-600 hover:text-purple-600 hover:bg-purple-50"
            }`}
          >
            Home
          </Link>
          <Link
            href="/dashboard"
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              pathname === "/dashboard"
                ? "text-purple-600 bg-purple-50"
                : "text-gray-600 hover:text-purple-600 hover:bg-purple-50"
            }`}
          >
            Dashboard
          </Link>
        </div>
      </div>
    </nav>
  );
}