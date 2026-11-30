"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  IconClose,
  IconFacebook,
  IconInstagram,
  IconLinkedIn,
  IconMenu,
  IconPhone,
  IconTwitter,
  IconWhatsApp,
  IconYouTube,
} from "@/components/icons";
import { contact, navLinks, socialLinks } from "@/lib/config";
import { generalEnquiryMessage, whatsappUrl } from "@/lib/whatsapp";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathnameRef = useRef(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== pathnameRef.current) {
      pathnameRef.current = pathname;
      setOpen(false);
    }
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-30 border-b transition-colors ${
        scrolled ? "border-line bg-white/95 shadow-sm backdrop-blur" : "border-transparent bg-white"
      }`}
    >
      <div className="container-site relative flex items-center justify-between py-2 sm:gap-4 sm:py-3">
        <Link href="/" className="flex-1 min-w-0 flex items-center justify-center sm:flex-none sm:w-auto sm:max-w-none" aria-label="Four Square Properties & Finance Services - Home">
          <span className="relative block aspect-[982/398] max-h-[120px] w-full sm:aspect-auto sm:h-14 sm:w-40 md:h-16 md:w-44 lg:h-16 lg:w-44 xl:h-18 xl:w-48">
            <Image
              src="/logo.png"
              alt="Four Square Properties & Finance Services"
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 300px, (max-width: 1024px) 320px, (max-width: 1280px) 320px, 360px"
              className="object-contain object-center"
              priority
            />
          </span>
        </Link>
        <nav className="hidden items-center gap-4 xl:flex 2xl:gap-6" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium ${
                pathname === link.href ? "text-primary" : "text-navy hover:text-primary"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 xl:flex">
          <a
            className="btn btn-navy hidden 2xl:inline-flex"
            href={`tel:+${contact.phoneTel}`}
          >
            <IconPhone size={16} /> {contact.phoneDisplay}
          </a>
          <a
            className="btn btn-navy"
            href={whatsappUrl(generalEnquiryMessage())}
            target="_blank"
            rel="noopener noreferrer"
          >
            Enquire now
          </a>
</div>
        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-lg border-2 border-[#87CEEB] bg-transparent px-3 py-2 text-sm font-medium text-[#87CEEB] transition hover:bg-[#25D366] hover:text-white sm:translate-y-0 xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-haspopup="true"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <IconClose size={18} /> : <IconMenu size={18} />}
          {/* <span>{open ? "Close" : "Menu"}</span> */}
          <span className="sr-only">Toggle menu</span>
        </button>
      </div>
      {open ? (
        <div id="mobile-nav" className="max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain border-t border-line bg-white xl:hidden">
          <nav className="container-site flex flex-col gap-3 py-4" aria-label="Mobile">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="py-1 font-medium text-navy">
                {link.label}
              </Link>
            ))}
            <a
              className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-[#87CEEB] px-4 py-2.5 text-sm font-medium text-[#87CEEB] transition hover:bg-[#25D366] hover:text-white"
              href={`tel:+${contact.phoneTel}`}
            >
              <IconPhone size={16} /> Call {contact.phoneDisplay}
            </a>
            <a
              className="btn btn-primary"
              href={whatsappUrl(generalEnquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconWhatsApp size={18} /> Enquire on WhatsApp
            </a>
            <div className="pt-2 border-t border-line mt-1">
              <p className="text-xs font-semibold text-muted mb-2">Follow our channels:</p>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1877F2] text-white"
                  href={socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <IconFacebook size={16} />
                </a>
                <a
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white"
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <IconInstagram size={16} />
                </a>
                <a
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-black text-white"
                  href={socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter / X"
                >
                  <IconTwitter size={14} />
                </a>
                <a
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A66C2] text-white"
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <IconLinkedIn size={16} />
                </a>
                <a
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FF0000] text-white"
                  href={socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                >
                  <IconYouTube size={16} />
                </a>
              </div>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
