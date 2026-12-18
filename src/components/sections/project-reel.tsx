"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";

export function ProjectReel({ locale, project = "mariem" }: { locale: Locale; project?: "mariem" | "cheikh" }) {
  const ref = useRef<HTMLVideoElement>(null);
  const manual = useRef<boolean | null>(null);
  const [playing, setPlaying] = useState(false);
  const [play, pause] = {
    en: ["Play portfolio preview", "Pause portfolio preview"],
    fr: ["Lire la vidéo du portfolio", "Mettre la vidéo en pause"],
    ar: ["تشغيل عرض المشروع", "إيقاف العرض مؤقتًا"],
  }[locale];

  useEffect(() => {
    const video = ref.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const data = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let visible = false;
    function sync() {
      const requested = manual.current ?? !(motion.matches || data?.saveData);
      if (visible && !document.hidden && requested) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.35;
      sync();
    }, { threshold: [0, 0.35] });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
      video.pause();
    };
  }, []);

  return (
    <div className="relative aspect-[3/2] w-full min-w-0 overflow-hidden rounded-lg border border-border-subtle bg-surface-base">
      <video
        ref={ref}
        className="h-full w-full object-cover"
        muted loop playsInline preload="none"
        poster={`/showreel/${project}.jpg?v=2`}
        src={`/showreel/${project}.mp4?v=2`}
        aria-hidden="true"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className="absolute inset-0 flex cursor-pointer items-end justify-end p-2 outline-offset-[-4px] focus-visible:outline-2 focus-visible:outline-accent-premium"
        aria-label={playing ? pause : play}
        onClick={() => {
          const video = ref.current!;
          manual.current = video.paused;
          if (video.paused) video.play().catch(() => {});
          else video.pause();
        }}
      >
        <span className="grid size-11 place-items-center rounded-full border border-white/30 bg-black/80 text-accent-premium">
          {playing ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
        </span>
      </button>
    </div>
  );
}
