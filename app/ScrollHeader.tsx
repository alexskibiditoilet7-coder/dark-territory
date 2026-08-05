"use client";

import { useEffect, useState } from "react";

export function ScrollHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add("is-revealed");
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6%" },
    );

    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header className={`glass-header${scrolled ? " is-scrolled" : ""}`}>
      <nav className="glass-header__nav glass-header__nav--left" aria-label="Основная навигация">
        <a href="#services">УСЛУГИ</a>
        <a href="#works">РАБОТЫ</a>
      </nav>

      <a className="glass-header__logo" href="#top" aria-label="Dark Territory — на главную">
        <img src="/dark-territory-logo.png" alt="Dark Territory" />
      </a>

      <nav className="glass-header__nav glass-header__nav--right" aria-label="Контакты">
        <a className="glass-header__phone" href="tel:+79628802320">+7 962 880-23-20</a>
        <a className="glass-header__cta" href="#contacts">СВЯЗАТЬСЯ</a>
      </nav>
    </header>
  );
}
