"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, RotateCw, X } from "lucide-react";
import type { CSSProperties, SyntheticEvent } from "react";
import type { VideoItem } from "./types";

type VideoStatus = "loading" | "ready" | "playing" | "blocked" | "error";
type StartedMedia = { element: HTMLVideoElement; source: string };

export function VideoModal({
  videos,
  selectedIndex,
  onClose,
  onNavigate,
}: {
  videos: VideoItem[];
  selectedIndex: number;
  onClose: () => void;
  onNavigate: (direction: number) => void;
}) {
  const dialog = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const started = useRef<StartedMedia | null>(null);
  const activeSource = useRef("");
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const lifecycle = useRef(0);
  const [mediaState, setMediaState] = useState<{ source: string; status: VideoStatus }>({
    source: "",
    status: "loading",
  });
  const item = videos[selectedIndex];
  const source = item.videoUrl;
  const status = mediaState.source === source ? mediaState.status : "loading";
  const orientation = item.orientation === "portrait" ? "portrait" : "landscape";
  const playerStyle = { "--player-ratio": item.width / item.height } as CSSProperties;

  const setSourceStatus = useCallback((mediaSource: string, next: VideoStatus) => {
    if (activeSource.current === mediaSource) {
      setMediaState({ source: mediaSource, status: next });
    }
  }, []);

  const handlePlayRejection = useCallback((reason: unknown, mediaSource: string) => {
    if (activeSource.current !== mediaSource) return;
    const rejection = typeof reason === "object" && reason !== null ? reason as { name?: unknown; message?: unknown } : {};
    const name = typeof rejection.name === "string" ? rejection.name : "Error";
    const message = typeof rejection.message === "string" ? rejection.message : String(reason);
    if (process.env.NODE_ENV !== "production") {
      console.error(`[VideoModal] play() rejected for ${mediaSource}: ${name}: ${message}`, reason);
    }
    if (timeout.current) clearTimeout(timeout.current);
    setSourceStatus(mediaSource, name === "NotAllowedError" ? "blocked" : "error");
  }, [setSourceStatus]);

  const startPlayback = useCallback((player: HTMLVideoElement, mediaSource: string, retry = false) => {
    activeSource.current = mediaSource;
    if (timeout.current) clearTimeout(timeout.current);
    setSourceStatus(mediaSource, "loading");

    // The source prop is committed before the layout effect runs. Only reload a
    // failed element on an explicit retry; load() here would abort first play.
    if (retry && (player.error || player.networkState === HTMLMediaElement.NETWORK_NO_SOURCE)) {
      player.load();
    }

    timeout.current = setTimeout(() => setSourceStatus(mediaSource, "error"), 10_000);
    let playRequest: Promise<void>;
    try {
      playRequest = player.play();
    } catch (error) {
      handlePlayRejection(error, mediaSource);
      return;
    }
    void playRequest.then(() => {
      if (activeSource.current !== mediaSource) return;
      if (timeout.current) clearTimeout(timeout.current);
      setSourceStatus(mediaSource, "playing");
    }).catch((error: unknown) => handlePlayRejection(error, mediaSource));
  }, [handlePlayRejection, setSourceStatus]);

  useLayoutEffect(() => {
    const player = videoRef.current;
    if (!player) return;
    if (started.current?.element === player && started.current.source === source) return;

    // useLayoutEffect runs in the click's commit. The guard survives Strict
    // Mode's setup/cleanup/setup replay, so the source is played exactly once.
    started.current = { element: player, source };
    startPlayback(player, source);
  }, [source, startPlayback]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
      if (event.target instanceof HTMLVideoElement) return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onNavigate(-1);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        onNavigate(1);
      }
      if (event.key === "Tab" && dialog.current) {
        const focusables = [...dialog.current.querySelectorAll<HTMLElement>('button:not([disabled]), video[controls]')];
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [onClose, onNavigate]);

  useEffect(() => {
    // Strict Mode replays effects. Defer teardown one microtask and cancel it
    // when the second setup runs; only a real modal unmount unloads media.
    lifecycle.current += 1;
    const player = videoRef.current;
    return () => {
      const teardown = ++lifecycle.current;
      queueMicrotask(() => {
        if (lifecycle.current !== teardown || !player) return;
        if (timeout.current) clearTimeout(timeout.current);
        player.pause();
        player.removeAttribute("src");
        player.load();
        started.current = null;
      });
    };
  }, []);

  const isCurrentEvent = (event: SyntheticEvent<HTMLVideoElement>) => {
    const player = event.currentTarget;
    const expected = new URL(source, document.baseURI).href;
    return activeSource.current === source && (player.currentSrc ? player.currentSrc === expected : player.src === expected);
  };

  const ready = (event: SyntheticEvent<HTMLVideoElement>) => {
    if (!isCurrentEvent(event) || status === "playing") return;
    if (timeout.current) clearTimeout(timeout.current);
    setSourceStatus(source, "ready");
  };

  const playing = (event: SyntheticEvent<HTMLVideoElement>) => {
    if (!isCurrentEvent(event)) return;
    if (timeout.current) clearTimeout(timeout.current);
    setSourceStatus(source, "playing");
  };

  const waiting = (event: SyntheticEvent<HTMLVideoElement>) => {
    if (!isCurrentEvent(event) || status === "ready" || status === "blocked" || status === "error") return;
    setSourceStatus(source, "loading");
    if (timeout.current) clearTimeout(timeout.current);
    timeout.current = setTimeout(() => setSourceStatus(source, "error"), 10_000);
  };

  const retry = () => {
    const player = videoRef.current;
    if (!player) return;
    startPlayback(player, source, true);
  };

  return (
    <div
      className="video-modal"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className={`video-modal__dialog video-modal__dialog--${orientation}`}
        style={playerStyle}
        role="dialog"
        aria-modal="true"
        aria-label={item.title || `Video ${selectedIndex + 1}`}
        aria-busy={status === "loading"}
        tabIndex={-1}
        ref={dialog}
      >
        <button className="video-modal__close" onClick={onClose} type="button" aria-label="Close video">
          <X />
        </button>
        {videos.length > 1 && (
          <button className="video-modal__nav video-modal__nav--prev" onClick={() => onNavigate(-1)} type="button" aria-label="Previous video">
            <ChevronLeft />
          </button>
        )}
        <div className="video-modal__screen">
          {status === "loading" && <span className="video-modal__loading" role="status">Loading video…</span>}
          {status === "ready" && (
            <button type="button" className="video-modal__start" onClick={retry} aria-label="Play video">
              <Play fill="currentColor" size={23} /> Play video
            </button>
          )}
          {(status === "blocked" || status === "error") && (
            <div className="video-modal__error" role="alert">
              <p>{status === "blocked" ? "Tap to start this video." : "This video could not start."}</p>
              <button type="button" className="video-modal__retry" onClick={retry}>
                {status === "blocked" ? <Play fill="currentColor" size={17} /> : <RotateCw size={17} />}
                {status === "blocked" ? "Play video" : "Retry video"}
              </button>
            </div>
          )}
          <video
            ref={videoRef}
            src={source}
            controls
            playsInline
            preload="auto"
            poster={item.thumbnailUrl}
            onLoadedData={ready}
            onCanPlay={ready}
            onPlaying={playing}
            onWaiting={waiting}
            onStalled={waiting}
            onError={(event) => {
              if (!isCurrentEvent(event)) return;
              if (timeout.current) clearTimeout(timeout.current);
              const mediaError = event.currentTarget.error;
              if (process.env.NODE_ENV !== "production") {
                console.error(`[VideoModal] media error for ${source}: code ${mediaError?.code ?? "unknown"}`, mediaError?.message);
              }
              setSourceStatus(source, "error");
            }}
          />
        </div>
        {videos.length > 1 && (
          <button className="video-modal__nav video-modal__nav--next" onClick={() => onNavigate(1)} type="button" aria-label="Next video">
            <ChevronRight />
          </button>
        )}
      </div>
    </div>
  );
}
