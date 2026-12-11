"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { RightNav } from "@/components/navbarContent/rightBar";
import Burger from "./burger";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { ContactButton } from "@/components/ui/contact-button";

function slugify(text) {
  return text.toLowerCase().replace(/\s+/g, "-");
}

function Navbar() {
  const [isMounted, setIsMounted] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    setIsMounted(true);

    const checkWidth = () => {
      setIsDesktop(window.innerWidth >= 1400);
    };

    checkWidth();
    window.addEventListener("resize", checkWidth);

    return () => window.removeEventListener("resize", checkWidth);
  }, []);

  if (!isMounted) return null;

  return isDesktop ? (
    <nav className="nav">
      <div className="flex flex-row items-start">
        <Link href="/">
          <Image
            className="pb-4 ml-4"
            src="/images/main-power-washing-handyman-hritsev-bright-fix-drive-way-washing-logo.webp"
            alt="logo"
            width={100}
            height={150}
          />
        </Link>

        <RightNav />
      </div>
      <div className="nav_bar w-screen">
        <ul className="nav_links_list">
          <li className="">
            <Link href="/">
              <Button variant="bordersq">main</Button>
            </Link>
          </li>
          <li className="main_bar">
            <Link href="/about">
              <Button variant="bordersq">about Us</Button>
            </Link>
          </li>
          <li className="main_bar">
            <Link href="/contact">
              <Button variant="bordersq">contact</Button>
            </Link>
          </li>
          <li className="main_bar">
            <ContactButton onClick={() => {
    window.oaiq?.("measure", "lead_created", {
      type: "customer_action"
    });
  }} type="sms" variant="schedule" text="GET ESTIMATE"  href="https://app.squareup.com/appointments/book/xspfaqlejgzfs4/L0D1R51S05BGE/start" />
          </li>
        </ul>
      </div>
    </nav>
  ) : (
    <Burger />
  );
}

export default Navbar;
