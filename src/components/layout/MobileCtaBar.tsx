"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PhoneIcon } from "@/components/ui/icons";

export function MobileCtaBar({ phoneHref }: { phoneHref: string }) {
  const pathname = usePathname();
  if (pathname.startsWith("/estimate")) return null;
  return (
    <div className="on-dark fixed inset-x-0 bottom-0 z-30 flex gap-2.5 border-t border-navy-line bg-navy-950 px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] md:hidden">
      <a href={phoneHref} className="btn-outline-light min-h-[52px] flex-1 text-[15px]"><PhoneIcon /> Call</a>
      <Link href="/estimate" className="btn-primary min-h-[52px] flex-[2] text-[15px]">Free Estimate</Link>
    </div>
  );
}
