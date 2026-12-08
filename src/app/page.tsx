"use client";

import Navbar from "@/components/Navbar";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Home() {
  const router = useRouter();
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    // Next can preserve this page's state while navigating away. Reset the
    // exit animation when the page is hidden so returning shows the content.
    return () => setLeaving(false);
  }, []);

  function scheduleClass() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      router.push("/schedule");
      return;
    }
    setLeaving(true);
    window.setTimeout(() => router.push("/schedule"), 250);
  }

  return (
    <main className="min-h-screen bg-stone-50">
      <Navbar />
      <section className={`mx-auto max-w-5xl px-6 py-16 ${leaving ? "landing-slide-out" : ""}`}>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-800">Workshop operations</p>
        <h1 className="mt-3 max-w-xl text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl">
          Keep classes moving from schedule to export.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-600">
          Create a workshop session, then review the format that will be included in a CSV export.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={scheduleClass}
            disabled={leaving}
            className="bg-emerald-800 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            Schedule a class
          </button>
          <Link
            href="/export"
            className="rounded-md border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-800 transition hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            View export preview
          </Link>
        </div>
      </section>
    </main>
  );
}
