"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

export function IntroSplash() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const skipBtnRef = useRef<HTMLButtonElement>(null);
  const finishedRef = useRef(false);
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [showSkip, setShowSkip] = useState(false);
  const { locale } = useLanguage();
  const isUr = locale === "ur";

  const finish = useCallback((fast = false) => {
    if (finishedRef.current) return;
    finishedRef.current = true;

    try {
      localStorage.setItem("ve_intro_seen_v1", String(Date.now()));
    } catch {
      // Storage unavailable
    }

    setLeaving(true);
    const delay = fast ? 320 : 520;
    setTimeout(() => {
      document.documentElement.removeAttribute("data-intro");
      document.querySelector("main")?.removeAttribute("inert");
      setVisible(false);
      document.getElementById("hero-title")?.focus({ preventScroll: true });
    }, delay);
  }, []);

  useEffect(() => {
    if (document.documentElement.getAttribute("data-intro") !== "pending") return;

    setVisible(true);
    document.querySelector("main")?.setAttribute("inert", "");

    const skipTimer = setTimeout(() => {
      setShowSkip(true);
      skipBtnRef.current?.focus({ preventScroll: true });
    }, 800);

    const failSafe = setTimeout(() => finish(true), 8500);
    const handoffTimer = setTimeout(() => finish(false), 6600);
    const startGuard = setTimeout(() => {
      const v = videoRef.current;
      if (!v || v.currentTime < 0.08) finish(true);
    }, 2500);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finish(true);
    };
    const onWheel = () => finish(true);

    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", onWheel, { passive: true });

    const v = videoRef.current;
    if (v) {
      const isNarrow = window.innerWidth < 768;
      v.src = isNarrow
        ? "/brand/intro/viewearn-intro-480.mp4"
        : "/brand/intro/viewearn-intro-720.mp4";
      v.play().catch(() => finish(true));
    }

    return () => {
      clearTimeout(skipTimer);
      clearTimeout(failSafe);
      clearTimeout(handoffTimer);
      clearTimeout(startGuard);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", onWheel);
      document.documentElement.removeAttribute("data-intro");
      document.querySelector("main")?.removeAttribute("inert");
    };
  }, [finish]);

  if (!visible) return null;

  return (
    <div
      id="intro-cover"
      role="dialog"
      aria-modal="true"
      aria-label="ViewEarn intro"
      className={leaving ? "is-leaving" : ""}
      onClick={() => finish(true)}
    >
      <video
        ref={videoRef}
        muted
        playsInline
        autoPlay
        preload="auto"
        disablePictureInPicture
        aria-hidden="true"
        poster="/brand/intro/viewearn-intro-poster.jpg"
        onEnded={() => finish(false)}
        onError={() => finish(true)}
      />

      {isUr && (
        <p className="absolute inset-x-0 bottom-20 text-center text-sm sm:text-base font-bold text-amber-200 px-4 pointer-events-none drop-shadow">
          سوشل میڈیا ویوز کو آمدنی میں بدلیں۔
        </p>
      )}

      <button
        ref={skipBtnRef}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          finish(true);
        }}
        className={`absolute bottom-6 end-6 min-w-[44px] min-h-[44px] px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-white/15 hover:bg-white/25 border border-white/35 backdrop-blur-md transition-opacity duration-300 cursor-pointer ${
          showSkip ? "opacity-100" : "opacity-0"
        }`}
      >
        {isUr ? "انٹرو چھوڑیں" : "Skip intro"}
      </button>
    </div>
  );
}
