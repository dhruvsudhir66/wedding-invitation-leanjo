"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
const links = [
  ["The couple", "#couple"],
  ["Our story", "#story"],
  ["The date", "#countdown"],
  ["The venue", "#venue"],
  ["RSVP", "#rsvp"],
];
export function Navigation({ monogram }: { monogram: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-nav">
      <a href="#home" className="nav-mark" aria-label="Back to top">
        {monogram}
      </a>
      <nav className={open ? "nav-links nav-open" : "nav-links"}>
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
      >
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>
    </header>
  );
}
