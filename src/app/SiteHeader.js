"use client";

import { useEffect, useState } from "react";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a href="/" className="brand-link">
          <img src="/favicon.svg" alt="" className="brand-mark" width="40" height="40" />
          <span className="brand-text">
            <span className="brand-name">Sound of Ibiza</span>
            <span className="brand-tagline">Audio Systems &amp; Logistics</span>
          </span>
        </a>
        <button
          type="button"
          className={`nav-toggle${open ? " is-open" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="nav-toggle-bar" />
          <span className="nav-toggle-bar" />
          <span className="nav-toggle-bar" />
        </button>
        <div className={`nav-backdrop${open ? " is-open" : ""}`} onClick={close} aria-hidden="true" />
        <nav id="site-nav" className={`header-nav${open ? " is-open" : ""}`}>
          <a href="/wedding-sound-system-rental" className="header-link" onClick={close}>Weddings</a>
          <a href="/speaker-and-microphone-rental" className="header-link" onClick={close}>Speaker Rentals</a>
          <a href="/how-to-use-our-subwoofer" className="header-link" onClick={close}>Subwoofer Guide</a>
          <a href="/#rental-form" className="header-cta" onClick={close}>Get a Quote</a>
        </nav>
      </div>
    </header>
  );
}
