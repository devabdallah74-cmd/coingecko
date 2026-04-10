"use client";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
// CodeRabbit for code review
export default function Header() {
  const pathName = usePathname();
  return (
    <header>
      <div className="main-container inner">
        <Link href={"/"}>
          <Image src="/assets/logo.svg" width="132" height={40} alt="logo" />
        </Link>
        <nav>
          <Link
            href={"/"}
            className={cn("nav-link", {
              "is-active": pathName === "/",
              "is-home": true,
            })}
          >
            Home
          </Link>
          <p>Search Model</p>
          <Link
            href={"/coins"}
            className={cn("nav-link", {
              "is-active": pathName === "/coins",
              "is-home": true,
            })}
          >
            All Coins
          </Link>
        </nav>
      </div>
    </header>
  );
}
