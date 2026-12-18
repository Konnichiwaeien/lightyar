"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { FoundationIcon, PetsIcon, CampaignsIcon, VolunteersIcon, NewsIcon, ReportsIcon } from "@/components/icons/brand";
import { onIconEnter } from "@/components/icons/icon-button";
import { HelpAction } from "@/components/icons/help-action";
import { ArrowUpRightIcon as ArrowUpRight, HomeIcon } from "@/components/icons/ui";
import { BrandLogo } from "@/components/ui/brand-logo";
import { MenuButton } from "@/components/ui/menu-button";
import { useLenis } from "@/components/ui/smooth-scroll";
import "./site-header.css";

const MENU_ITEMS = [
  { label: "Главная", href: "/", Icon: HomeIcon },
  { label: "О фонде", href: "/about", Icon: FoundationIcon },
  { label: "Питомцы", href: "/pets", Icon: PetsIcon },
  { label: "Сборы", href: "/campaigns", Icon: CampaignsIcon },
  { label: "Волонтёры", href: "/#volunteer", Icon: VolunteersIcon },
  { label: "Новости", href: "/news", Icon: NewsIcon },
  { label: "Отчёты", href: "/reports", Icon: ReportsIcon },
];

export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const path = usePathname();
  const router = useRouter();
  const reduce = useReducedMotion();
  const [leaving, setLeaving] = useState(false);
  const destination = useRef<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDialogElement>(null);
  const { getLenis } = useLenis();

  useEffect(() => {
    const header = bar.current!;
    const strip = header.querySelector<HTMLElement>(".site-bar")!;
    const desktop = matchMedia("(min-width:1024px)");
    let lastY = window.scrollY;
    let travel = 0;
    let frame = 0;
    let mouseOver = false;
    const reveal = () => {
      travel = 0;
      header.classList.remove("is-hidden");
    };
    const update = () => {
      frame = 0;
      const limit = Math.max(0, document.documentElement.scrollHeight - innerHeight);
      const y = Math.max(0, Math.min(window.scrollY, limit));
      const delta = y - lastY;
      lastY = y;
      header.classList.toggle("is-scrolled", y > 24);
      if (y < 96 || panel.current?.open || (desktop.matches && mouseOver) || strip.querySelector(":focus-visible")) {
        reveal();
        return;
      }
      if (!delta) return;
      // Accumulate small trackpad deltas, restarting only on a change of direction.
      travel = travel * delta < 0 ? delta : travel + delta;
      if (travel > 10) header.classList.add("is-hidden");
      if (travel < -36) reveal();
    };
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const enter = (event: PointerEvent) => { mouseOver = event.pointerType === "mouse"; };
    const leave = () => { mouseOver = false; };
    const focus = (event: FocusEvent) => {
      if (event.target instanceof Element && event.target.matches(":focus-visible")) reveal();
    };

    // The donation section may arrive in a later streamed fragment.
    const near = new IntersectionObserver(([entry]) => {
      header.classList.toggle("is-help-near", entry.isIntersecting);
    });
    let form: Element | null = null;
    const observeForm = () => {
      const current = document.querySelector(".donation-experience, .fund-form");
      if (form === current) return;
      near.disconnect();
      form = current;
      if (form) near.observe(form);
      else header.classList.remove("is-help-near");
    };
    observeForm();
    update();
    window.addEventListener("scroll", scroll, { passive:true });
    window.addEventListener("resize", observeForm);
    strip.addEventListener("pointerenter", enter);
    strip.addEventListener("pointerleave", leave);
    header.addEventListener("focusin", focus);
    desktop.addEventListener("change", reveal);
    return () => {
      cancelAnimationFrame(frame);
      near.disconnect();
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", observeForm);
      strip.removeEventListener("pointerenter", enter);
      strip.removeEventListener("pointerleave", leave);
      header.removeEventListener("focusin", focus);
      desktop.removeEventListener("change", reveal);
    };
  }, [path]);

  useEffect(() => {
    if (!expanded) return;
    bar.current?.classList.remove("is-hidden");
    const dialog = panel.current!;
    const wide = window.matchMedia("(min-width: 1024px)");
    const close = () => dialog.close();
    const lenis = getLenis();
    const resume = lenis && !lenis.isStopped;
    if (resume) lenis.stop();
    dialog.showModal();
    dialog.querySelector<HTMLButtonElement>(".site-burger")?.focus({ preventScroll: true });
    wide.addEventListener("change", close);
    return () => {
      wide.removeEventListener("change", close);
      if (dialog.open) dialog.close();
      if (resume) lenis.start();
    };
  }, [expanded, getLenis]);

  const closeMenu = () => {
    if (panel.current?.open) setLeaving(true);
  };
  const scrollHome = (href: string) => {
    if (path !== "/" || !href.startsWith("/#")) return false;
    const target = document.getElementById(href.slice(2));
    if (!target) return false;
    if (location.hash !== href.slice(1)) history.pushState(null, "", href);
    const lenis = getLenis();
    if (lenis && !reduce) lenis.scrollTo(target, { force: true });
    else target.scrollIntoView({ behavior: reduce ? "instant" : "smooth" });
    return true;
  };
  const follow = (href: string) => (event: { preventDefault(): void }) => {
    if (!panel.current?.open) {
      // Next пропускает повторный переход к тому же hash после ручной прокрутки.
      if (!getLenis() && scrollHome(href)) event.preventDefault();
      return;
    }
    event.preventDefault();
    if (leaving) return;
    destination.current = href;
    closeMenu();
  };
  const closed = () => {
    setExpanded(false);
    setLeaving(false);
    const href = destination.current;
    destination.current = null;
    if (href) requestAnimationFrame(() => {
      if (!scrollHome(href)) router.push(href);
    });
  };
  const links = MENU_ITEMS.map(({ href, label, Icon }) => (
    <Link data-sv-action="" key={href} href={href} onNavigate={follow(href)}
      aria-current={path === href ? "page" : path.startsWith(href + "/") ? "location" : undefined}>
      <Icon size={22} />{label}
    </Link>
  ));
  const brand = <Link className="site-brand" href="/" onNavigate={follow("/")} aria-label="Светлый, на главную">
    <BrandLogo />
  </Link>;
  const help = <Link className="site-help" href="/#donate" onPointerEnter={onIconEnter} onNavigate={follow("/#donate")} data-sv-action="">
    <HelpAction />
  </Link>;

  return (
    <header ref={bar} className={overlay ? "site-head site-head-overlay" : "site-head"}>
      <div className="site-bar">
        {brand}
        <nav aria-label="Основное меню">{links}</nav>
        {help}
        <MenuButton expanded={expanded} onClick={() => setExpanded(true)} />
      </div>
      <dialog id="site-menu" ref={panel} aria-label="Меню сайта" data-lenis-prevent
        onClose={closed} onCancel={event => { event.preventDefault(); closeMenu(); }}
        onClick={event => { if (event.target === event.currentTarget) closeMenu(); }}>
        <div className="site-bar">
          {brand}{help}
          <MenuButton expanded onClick={closeMenu} />
        </div>
        {expanded && <motion.div className="site-sheet overflow-y-auto"
          data-closing={leaving || undefined}
          initial={reduce ? false : "hidden"}
          animate={leaving ? "hidden" : "visible"}
          variants={{ hidden: { y: -16, opacity: 0, scale: .98 }, visible: { y: 0, opacity: 1, scale: 1 } }}
          transition={{ duration: reduce ? 0 : leaving ? .21 : .38, ease: [.22, 1, .36, 1] }}
          onAnimationComplete={state => { if (state === "hidden") panel.current?.close(); }}>
          <nav className="min-h-full" aria-label="Меню сайта">{links}
            <a href="https://vk.com/im?sel=-228082117" target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
              Написать в приют <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </nav>
        </motion.div>}
      </dialog>
    </header>
  );
}

