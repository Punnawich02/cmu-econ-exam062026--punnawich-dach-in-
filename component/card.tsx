"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";

export default function Card() {
  const router = useRouter();
  const pathname = usePathname();
  //   const searchParams = useSearchParams()

  return (
    <div className="flex flex-col gap-4 items-center">
      <div className="flex flex-row gap-4 items-center">
        <h1>Academic Title</h1>
        <h3>Service Year</h3>
      </div>
      <div>
        <h1>Academic Description</h1>
      </div>
      <div>
        <h3>Create At / Update At</h3>
      </div>
    </div>
  );
}
