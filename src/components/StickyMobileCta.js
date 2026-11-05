"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import TrackedLink from "@/components/TrackedLink";
import { firstTimeBonusTiers } from "@/data/site";

// スマホ幅でのみ表示する、画面下固定のCTA。フォームのページ・法的ページでは
// 常に非表示（下記HIDDEN_PATHSを参照）。それ以外のページでは、スクロール量・
// ヒーローCTAの可視性・フッターの可視性に応じて表示/非表示を切り替える。
const HIDDEN_PATHS = [
  "/application",
  "/shipping-confirm",
  "/recycle",
  "/tokuhou",
  "/terms-of-use",
  "/privacy-policy",
];

const SCROLL_THRESHOLD = 300;

export default function StickyMobileCta() {
  const pathname = usePathname();
  const hiddenPage = HIDDEN_PATHS.includes(pathname);

  const [scrolled, setScrolled] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    if (hiddenPage) return;

    function handleScroll() {
      setScrolled(window.scrollY > SCROLL_THRESHOLD);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const heroEl = document.querySelector("[data-hero-cta]");
    const footerEl = document.querySelector("footer");

    const heroObserver = heroEl
      ? new IntersectionObserver(
          ([entry]) => setHeroVisible(entry.isIntersecting),
          { threshold: 0 }
        )
      : null;
    heroObserver?.observe(heroEl);

    const footerObserver = footerEl
      ? new IntersectionObserver(
          ([entry]) => setFooterVisible(entry.isIntersecting),
          { threshold: 0 }
        )
      : null;
    footerObserver?.observe(footerEl);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      heroObserver?.disconnect();
      footerObserver?.disconnect();
      // ページ遷移時に、前のページのヒーロー/フッター可視状態を持ち越さない
      // ようリセットする（遷移先に対応する要素がなければfalseのままになる）。
      setHeroVisible(false);
      setFooterVisible(false);
    };
  }, [hiddenPage, pathname]);

  if (hiddenPage) return null;

  const visible = scrolled && !heroVisible && !footerVisible;

  return (
    <>
      <div
        aria-hidden={!visible}
        className={`md:hidden fixed inset-x-0 bottom-0 z-40 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] bg-white/95 backdrop-blur border-t border-[#ece6dc] shadow-[0_-8px_24px_rgba(0,0,0,0.08)] transition-transform duration-300 motion-reduce:transition-none ${
          visible ? "translate-y-0" : "translate-y-full pointer-events-none"
        }`}
      >
        <TrackedLink
          href="/application"
          cta_location="sticky_bottom"
          aria-label="無料で仮査定を申し込む"
          tabIndex={visible ? 0 : -1}
          className="flex flex-col items-center justify-center bg-[#b3242b] text-white rounded-full py-3 px-6 text-center hover:bg-[#8f1c22] transition-colors shadow-[0_8px_24px_rgba(179,36,43,0.35)]"
        >
          <span className="text-[15px] font-bold">無料で仮査定を申し込む</span>
          <span className="text-[11px] font-normal text-white/80">
            {firstTimeBonusTiers.tier1.minCount}本から特典あり・送料無料
          </span>
        </TrackedLink>
      </div>
      {/* 固定CTAの高さ分の余白。表示/非表示にかかわらず常に確保することで、
          表示が切り替わる際のレイアウトのずれ（CLS）を起こさない。 */}
      <div
        aria-hidden="true"
        className="md:hidden h-[calc(5.5rem+env(safe-area-inset-bottom))]"
      />
    </>
  );
}
