"use client";

import { type FormEvent, type ReactNode, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { MotionConfig, motion } from "framer-motion";
import { ArrowUp, Camera, ChevronLeft, ChevronRight, Menu, Send, Terminal, X } from "lucide-react";
import { navigation, photographs, profile } from "@/lib/portfolio";

export function Navigation() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 6;
      let current: string = atBottom ? "contact" : "home";
      if (!atBottom) {
        for (const [id] of navigation) {
          if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < window.innerHeight * 0.36) current = id;
        }
      }
      setActive(current);
      setPastHero(window.scrollY > 550);
    }
    function scroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
    };
  }, []);

  return (
    <>
      <header className="site-header" onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}>
        <div className="shell header-inner">
          <a href="#home" className="brand" aria-label="Alvin Thomas home" onClick={() => setOpen(false)}>
            <span><Terminal size={19} /></span> alvin<span className="brand-suffix">.dev</span>
          </a>
          <button type="button" ref={toggle} className="icon-button menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
          <nav id="primary-nav" aria-label="Main navigation" className={open ? "nav-links open" : "nav-links"}>
            {navigation.map(([id, label]) => <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined} onClick={() => setOpen(false)}>{label}</a>)}
          </nav>
          <a href="#contact" className="header-contact"><span aria-hidden="true" /> Let’s talk</a>
        </div>
      </header>
      {pastHero && <a className="back-to-top icon-button" href="#home" aria-label="Back to top"><ArrowUp size={19} /></a>}
    </>
  );
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div className={className} initial={{ y: 16 }} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.14 }} transition={{ duration: 0.55, delay, ease: [0.2, 0.65, 0.25, 1] }}>
        {children}
      </motion.div>
    </MotionConfig>
  );
}

export function Gallery() {
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const current = photographs[selected];
  function step(delta: number) {
    setSelected((index) => (index + delta + photographs.length) % photographs.length);
  }

  return (
    <>
      <div className="photo-grid">
        {photographs.map((photo, index) => (
          <button className="photo-tile" type="button" key={photo.src} onClick={(event) => {
            opener.current = event.currentTarget;
            setSelected(index);
            dialog.current?.showModal();
          }}>
            <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 680px) 100vw, (max-width: 1050px) 50vw, 580px" />
            <span>{photo.title}<Camera size={15} aria-hidden="true" /></span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="lightbox" aria-label="Photography viewer" onClose={() => opener.current?.focus()} onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }} onKeyDown={(event) => {
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      }}>
        <div className="lightbox-inner">
          <button className="icon-button lightbox-close" type="button" aria-label="Close viewer" autoFocus onClick={() => dialog.current?.close()}><X size={20} /></button>
          <div className="lightbox-photo"><Image src={current.src} alt={current.alt} fill sizes="90vw" /></div>
          <div className="lightbox-controls">
            <button className="icon-button" type="button" aria-label="Previous photo" onClick={() => step(-1)}><ChevronLeft size={20} /></button>
            <div className="lightbox-caption">
              <p aria-live="polite">{current.title}</p>
              <a href={current.source} target="_blank" rel="noreferrer">View on Instagram</a>
            </div>
            <button className="icon-button" type="button" aria-label="Next photo" onClick={() => step(1)}><ChevronRight size={20} /></button>
          </div>
        </div>
      </dialog>
    </>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState<{ kind: "error" | "success"; text: string }>();
  const [sending, setSending] = useState(false);
  const pending = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    pending.current = true;
    setSending(true);
    setStatus(undefined);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error);
      setStatus({ kind: "success", text: "Your message was sent." });
      form.reset();
    } catch (error) {
      setStatus({ kind: "error", text: error instanceof Error && error.message && !(error instanceof SyntaxError) && !(error instanceof TypeError) ? error.message : "Couldn’t send your message. Please try again or email me directly." });
    } finally {
      pending.current = false;
      setSending(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-row">
        <label>Name<input name="name" placeholder="Your name" autoComplete="name" required maxLength={100} /></label>
        <label>Email<input name="email" type="email" placeholder="you@example.com" autoComplete="email" required maxLength={254} /></label>
      </div>
      <label>Subject<input name="subject" placeholder="What’s on your mind?" required maxLength={140} /></label>
      <label>Message<textarea name="message" placeholder="Tell me about your idea…" required rows={5} maxLength={4000} /></label>
      <div hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <button className="button primary" type="submit" disabled={sending}><Send size={16} /> {sending ? "Sending…" : "Send message"}</button>
      <div role="status" aria-live="polite">
        {status && <p className={"form-status " + status.kind}>{status.text}{status.kind === "error" && <> <a href={"mailto:" + profile.email}>Email me directly</a>.</>}</p>}
      </div>
    </form>
  );
}
