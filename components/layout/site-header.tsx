"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { Mark } from "@/components/brand/logo";
import { mainNav, type NavItem } from "@/lib/navigation";

function active(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function itemActive(pathname: string, item: NavItem) {
  if (item.children?.some((child) => active(pathname, child.href))) return true;
  return active(pathname, item.href);
}

function Dropdown({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const current = itemActive(pathname, item);

  if (!item.children) {
    return (
      <Link
        href={item.href}
        aria-current={current ? "page" : undefined}
        className={`text-[13.5px] transition-colors ${current ? "text-white" : "text-white/70 hover:text-white"}`}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        className={`inline-flex items-center gap-1 text-[13.5px] transition-colors ${
          current ? "text-white" : "text-white/70 hover:text-white"
        }`}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") setOpen(false);
        }}
      >
        {item.label}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      <div
        id={panelId}
        className={`absolute top-[calc(100%+0.65rem)] left-0 z-50 w-[22rem] rounded-xl border border-line bg-white pt-1 shadow-[0_18px_50px_rgba(12,27,42,0.08)] ${open ? "block" : "hidden"}`}
      >
        <ul className="py-2">
          {item.children.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                aria-current={active(pathname, child.href) ? "page" : undefined}
                className="block px-4 py-2.5 hover:bg-sand"
                onClick={() => setOpen(false)}
              >
                <span className="block text-sm text-navy">{child.label}</span>
                {child.description ? (
                  <span className="mt-0.5 block text-[13px] leading-5 text-muted">{child.description}</span>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [section, setSection] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const menuId = useId();
  const open = openPath === pathname;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function toggleMenu() {
    setSection(null);
    setOpenPath(open ? null : pathname);
  }

  return (
    <div className="sticky top-0 z-40">
      <header className="relative z-40 border-b border-white/10 bg-[#071018]/95 text-white backdrop-blur-md">
        <div className="mx-auto flex h-[4.5rem] max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-8">
          <Link href="/" aria-label="OrionTrustLabs, home" className="flex items-center gap-2.5">
            <Mark className="h-12 w-12" />
            <span className="text-[15px] font-medium tracking-[-0.03em] text-white">OrionTrustLabs</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-5 nav:flex" key={pathname}>
            {mainNav.map((item) => (
              <Dropdown key={item.href + item.label} item={item} pathname={pathname} />
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="otl-btn otl-btn-inverse hidden rounded-lg px-4 py-2 text-[13.5px] nav:inline-flex"
            >
              Get in Touch
            </Link>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white nav:hidden"
              aria-expanded={open}
              aria-controls={menuId}
              onClick={toggleMenu}
            >
              {open ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            </button>
          </div>
        </div>
        <div className="h-px bg-gradient-to-r from-[#2f9dff] via-[#5b6bff] to-[#8d4dff]" aria-hidden="true" />

        <AnimatePresence>
          {open ? (
            <motion.div
              id={menuId}
              initial={reduce ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={reduce ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-white/10 bg-[#071018] nav:hidden"
            >
              <nav aria-label="Mobile" className="max-h-[calc(100vh-6.5rem)] overflow-y-auto px-5 py-4 sm:px-8">
                <ul className="divide-y divide-white/10">
                  {mainNav.map((item) => (
                    <li key={item.label} className="py-1">
                      {item.children ? (
                        <div>
                          <button
                            type="button"
                            className="flex w-full items-center justify-between py-3 text-left text-[15px] text-white"
                            aria-expanded={section === item.label}
                            onClick={() => setSection((value) => (value === item.label ? null : item.label))}
                          >
                            {item.label}
                            <ChevronDown
                              className={`h-4 w-4 transition-transform ${section === item.label ? "rotate-180" : ""}`}
                              aria-hidden="true"
                            />
                          </button>
                          {section === item.label ? (
                            <ul className="pb-3">
                              {item.children.map((child) => (
                                <li key={child.href}>
                                  <Link href={child.href} className="block py-2 text-sm text-white/70">
                                    {child.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          ) : null}
                        </div>
                      ) : (
                        <Link
                          href={item.href}
                          aria-current={active(pathname, item.href) ? "page" : undefined}
                          className="block py-3 text-[15px] text-white"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="otl-btn otl-btn-inverse mt-4 inline-flex rounded-lg px-4 py-2.5 text-[13px]">
                  Get in Touch
                </Link>
              </nav>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>
    </div>
  );
}
