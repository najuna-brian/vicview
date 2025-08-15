"use client";

import Link from "next/link";

export default function FloatingApplyButton() {
  return (
    <Link
      href="/admissions"
      className="fixed bottom-6 right-6 z-40 bg-[#7A0026] text-white px-6 py-3 rounded-full shadow-lg hover:bg-[#7A0026]/90 hover:scale-105 transition-all duration-300 font-semibold text-sm md:text-base"
    >
      Apply Now
    </Link>
  );
}
