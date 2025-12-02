"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="space-y-2 ms-4 py-4">
          <h2 className="text-2xl font-bold text-purple-600">Next.js App</h2>
        </div>
        <div className="flex gap-4 pb-4">
          <Button
            asChild
            variant={pathname === "/" ? "default" : "outline"}
          >
            <Link href="/">Home</Link>
          </Button>
          <Button
            asChild
            variant={pathname === "/dashboard" ? "default" : "outline"}
          >
            <Link href="/dashboard">Dashboard</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}