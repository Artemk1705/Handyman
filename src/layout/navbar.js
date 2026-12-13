"use client";

import React from "react";
import Link from "next/link";
import { RightNav } from "@/components/navbarContent/rightBar";
import Burger from "./burger";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { ContactButton } from "@/components/ui/contact-button";

function Navbar() {
  return (
    <>
      <div className="hidden min-[1400px]:block">
        <nav className="nav">
          <div className="flex flex-row items-start">
            <Link href="/">
              <Image
                className="pb-4 ml-4 object-contain"
                src="/images/main-power-washing-handyman-hritsev-bright-fix-drive-way-washing-logo.webp"
                alt="Hritsev Remodel logo"
                width={100}
                height={126}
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
                <Link href="/news">
                  <Button variant="bordersq">news</Button>
                </Link>
              </li>
              <li className="main_bar">
                <Link href="/contact">
                  <Button variant="bordersq">contact</Button>
                </Link>
              </li>
              <li className="main_bar">
                <ContactButton
                  type="estimate"
                  variant="schedule"
                  text="GET ESTIMATE"
                  href="/#estimate-form"
                />
              </li>
            </ul>
          </div>
        </nav>
      </div>
      <div className="min-[1400px]:hidden">
        <Burger />
      </div>
    </>
  );
}

export default Navbar;
