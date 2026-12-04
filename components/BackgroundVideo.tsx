"use client";

import {
  CSSProperties,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

interface BackgroundVideoProps {
  src: string;
  /** Smaller file served under 768px wide. */
  mobileSrc?: string;
  poster?: string;
  className?: string;
  style?: CSSProperties;
}

// Browsers only allow autoplay when the video is muted at load time, and React
// sets `muted` as a property after mount without writing the DOM attribute.
// That is too late for Safari and for Chrome's stricter heuristics. So mute
// through a ref callback the instant the element exists, then retry play() on
// media readiness and on first user interaction.
//
// Event-day additions: pick a lighter file on phones, and skip the video
// entirely (poster only) for reduced-motion and data-saver users.
export default function BackgroundVideo({
  src,
  mobileSrc,
  poster,
  className,
  style,
}: BackgroundVideoProps) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [activeSrc, setActiveSrc] = useState<string | undefined>(undefined);
  const [skip, setSkip] = useState(false);

  const setVideoRef = useCallback((el: HTMLVideoElement | null) => {
    ref.current = el;
    if (el) {
      el.muted = true;
      el.defaultMuted = true;
      el.setAttribute("muted", "");
    }
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection;
    if (reduced || conn?.saveData) {
      setSkip(true);
      return;
    }
    const small = window.matchMedia("(max-width: 767px)").matches;
    setActiveSrc(small && mobileSrc ? mobileSrc : src);
  }, [src, mobileSrc]);

  useEffect(() => {
    const video = ref.current;
    if (!video || !activeSrc) return;

    const tryPlay = () => {
      if (video.paused) video.play().catch(() => {});
    };

    tryPlay();
    video.addEventListener("loadeddata", tryPlay);
    video.addEventListener("canplay", tryPlay);

    const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
    const onFirstInteraction = () => {
      tryPlay();
      remove();
    };
    const remove = () =>
      events.forEach((e) => window.removeEventListener(e, onFirstInteraction));
    events.forEach((e) =>
      window.addEventListener(e, onFirstInteraction, { passive: true })
    );

    return () => {
      video.removeEventListener("loadeddata", tryPlay);
      video.removeEventListener("canplay", tryPlay);
      remove();
    };
  }, [activeSrc]);

  if (skip) {
    return poster ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={poster} alt="" className={className} style={style} />
    ) : null;
  }

  return (
    <video
      ref={setVideoRef}
      src={activeSrc}
      poster={poster}
      className={className}
      style={style}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      aria-hidden="true"
    />
  );
}
