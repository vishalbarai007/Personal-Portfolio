"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Disc3, Loader2, Pause, Play } from "lucide-react";
import type { MusicCornerData, MusicTrackItem } from "@/types";
import { cn } from "@/lib/utils";

interface MusicCornerProps {
  music: MusicCornerData;
}

type PlaybackStatus =
  | "idle"
  | "loading"
  | "playing"
  | "paused"
  | "ended"
  | "error";

/**
 * Compact Music Feature — "ON REPEAT."
 * Preserves the editorial two-column turntable + playlist composition while
 * adding a single-instance local HTML Audio player synchronized with the
 * rotating analog vinyl disc.
 */
export function MusicCorner({ music }: MusicCornerProps) {
  const defaultTrack =
    music.tracks.find((track) => track.id === music.defaultTrackId) ??
    music.tracks[0];

  const [activeTrackId, setActiveTrackId] = useState<string>(
    defaultTrack?.id ?? "",
  );
  const [playbackStatus, setPlaybackStatus] = useState<PlaybackStatus>("idle");
  const [errorTrackId, setErrorTrackId] = useState<string | null>(null);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);
  const [isInViewport, setIsInViewport] = useState(false);
  const [keepSpinOnSwitch, setKeepSpinOnSwitch] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const activeTrackIdRef = useRef<string>(defaultTrack?.id ?? "");
  const isSwitchingRef = useRef(false);

  const activeTrack =
    music.tracks.find((track) => track.id === activeTrackId) ?? defaultTrack;

  // Observe viewport entry for subtle introductory vinyl rotation before user plays
  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsInViewport(entry.isIntersecting);
      },
      { threshold: 0.25 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, []);

  // Single managed HTMLAudioElement instance with full listener & resource cleanup
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const audio = new Audio();
    audio.preload = "none";
    audioRef.current = audio;

    const handlePlaying = () => {
      isSwitchingRef.current = false;
      setKeepSpinOnSwitch(false);
      setErrorTrackId(null);
      setPlaybackStatus("playing");
    };

    const handlePause = () => {
      if (isSwitchingRef.current) {
        return;
      }
      if (audio.ended) {
        return;
      }
      setKeepSpinOnSwitch(false);
      setPlaybackStatus((prev) =>
        prev === "error" || prev === "ended" ? prev : "paused",
      );
    };

    const handleEnded = () => {
      isSwitchingRef.current = false;
      setKeepSpinOnSwitch(false);
      setPlaybackStatus("ended");
    };

    const handleWaiting = () => {
      setPlaybackStatus((prev) =>
        prev === "playing" || prev === "loading" ? "loading" : prev,
      );
    };

    const handleError = () => {
      // Ignore empty-src resets during unmount cleanup
      if (!audio.getAttribute("src")) {
        return;
      }
      isSwitchingRef.current = false;
      setKeepSpinOnSwitch(false);
      setErrorTrackId(activeTrackIdRef.current);
      setPlaybackStatus("error");
    };

    audio.addEventListener("playing", handlePlaying);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("waiting", handleWaiting);
    audio.addEventListener("error", handleError);

    return () => {
      isSwitchingRef.current = true;
      audio.removeEventListener("playing", handlePlaying);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("waiting", handleWaiting);
      audio.removeEventListener("error", handleError);
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      audioRef.current = null;
    };
  }, []);

  const handleToggleTrack = useCallback(
    (track: MusicTrackItem) => {
      const audio = audioRef.current;
      if (!audio) {
        return;
      }

      setHasUserInteracted(true);

      const isSameTrack = activeTrackIdRef.current === track.id;

      // Pause active track if currently playing or loading
      if (
        isSameTrack &&
        (playbackStatus === "playing" || playbackStatus === "loading")
      ) {
        isSwitchingRef.current = false;
        setKeepSpinOnSwitch(false);
        audio.pause();
        setPlaybackStatus("paused");
        return;
      }

      // Resume paused track from its preserved position
      if (
        isSameTrack &&
        playbackStatus === "paused" &&
        audio.getAttribute("src") === track.audioSrc
      ) {
        setErrorTrackId(null);
        const resumePromise = audio.play();
        if (resumePromise !== undefined) {
          resumePromise.catch((err: unknown) => {
            if (err instanceof DOMException && err.name === "AbortError") {
              return;
            }
            if (activeTrackIdRef.current !== track.id) {
              return;
            }
            setErrorTrackId(track.id);
            setPlaybackStatus("error");
          });
        }
        return;
      }

      // Switch to selected track (or start from beginning after idle / ended / error)
      const wasActivelyPlaying = playbackStatus === "playing";
      isSwitchingRef.current = true;
      setKeepSpinOnSwitch(wasActivelyPlaying);
      audio.pause();

      activeTrackIdRef.current = track.id;
      setActiveTrackId(track.id);
      setErrorTrackId(null);
      setPlaybackStatus("loading");

      audio.src = track.audioSrc;
      audio.currentTime = 0;
      audio.load();

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch((err: unknown) => {
          if (err instanceof DOMException && err.name === "AbortError") {
            return;
          }
          if (activeTrackIdRef.current !== track.id) {
            return;
          }
          isSwitchingRef.current = false;
          setKeepSpinOnSwitch(false);
          setErrorTrackId(track.id);
          setPlaybackStatus("error");
        });
      }
    },
    [playbackStatus],
  );

  // Introductory visual spin on viewport entry before interaction; thereafter strictly synced to real audio playback
  const shouldSpinVinyl = hasUserInteracted
    ? playbackStatus === "playing" ||
      (playbackStatus === "loading" && keepSpinOnSwitch)
    : isInViewport;

  const headerStatusLabel =
    playbackStatus === "playing"
      ? "NOW PLAYING"
      : playbackStatus === "loading"
        ? "LOADING"
        : playbackStatus === "paused"
          ? "PAUSED"
          : playbackStatus === "error"
            ? "AUDIO PENDING"
            : "CURATED ROTATION";

  const liveAnnouncement = !activeTrack
    ? ""
    : playbackStatus === "playing"
      ? `Now playing ${activeTrack.title}`
      : playbackStatus === "paused"
        ? `Paused ${activeTrack.title}`
        : playbackStatus === "ended"
          ? `Finished playing ${activeTrack.title}`
          : playbackStatus === "error"
            ? `${activeTrack.title} audio file is not available yet`
            : "";

  return (
    <div
      ref={containerRef}
      data-bc-reveal-item
      className="mt-14 border-t border-border-subtle pt-12 lg:mt-16 lg:pt-14"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Left — Analog Turntable Artwork (Rotating Vinyl Disc) + Heading */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center lg:col-span-5">
          <div className="relative aspect-square w-36 shrink-0 overflow-hidden border border-border-subtle bg-bg-secondary sm:w-40">
            <svg
              role="img"
              aria-label={music.artwork.alt}
              viewBox="0 0 600 600"
              className="block h-full w-full"
            >
              {/* Static turntable deck surface & architectural lines */}
              <rect width="600" height="600" fill="#0A0A0E" />
              <line
                x1="0"
                y1="540"
                x2="600"
                y2="540"
                stroke="#29292D"
                strokeWidth="1"
              />
              <line
                x1="60"
                y1="0"
                x2="60"
                y2="600"
                stroke="#1A1A20"
                strokeWidth="1"
              />

              {/* Rotating vinyl record body, grooves, specular arcs & crimson label */}
              <g
                className="vinyl-disc-rotor"
                data-spinning={shouldSpinVinyl ? "true" : "false"}
              >
                <circle
                  cx="280"
                  cy="300"
                  r="228"
                  fill="#050507"
                  stroke="#29292D"
                  strokeWidth="1.5"
                />
                <circle
                  cx="280"
                  cy="300"
                  r="210"
                  fill="none"
                  stroke="#18181D"
                  strokeWidth="1"
                />
                <circle
                  cx="280"
                  cy="300"
                  r="192"
                  fill="none"
                  stroke="#222228"
                  strokeWidth="0.9"
                />
                <circle
                  cx="280"
                  cy="300"
                  r="174"
                  fill="none"
                  stroke="#16161B"
                  strokeWidth="1"
                />
                <circle
                  cx="280"
                  cy="300"
                  r="156"
                  fill="none"
                  stroke="#25252C"
                  strokeWidth="0.9"
                />
                <circle
                  cx="280"
                  cy="300"
                  r="138"
                  fill="none"
                  stroke="#18181E"
                  strokeWidth="1"
                />
                <circle
                  cx="280"
                  cy="300"
                  r="120"
                  fill="none"
                  stroke="#26262E"
                  strokeWidth="0.9"
                />
                <circle
                  cx="280"
                  cy="300"
                  r="102"
                  fill="none"
                  stroke="#1B1B22"
                  strokeWidth="1"
                />
                <path
                  d="M 122 142 A 224 224 0 0 1 215 84"
                  fill="none"
                  stroke="#F4F2F0"
                  strokeOpacity="0.14"
                  strokeWidth="28"
                  strokeLinecap="butt"
                />
                <path
                  d="M 438 458 A 224 224 0 0 1 345 516"
                  fill="none"
                  stroke="#F4F2F0"
                  strokeOpacity="0.1"
                  strokeWidth="24"
                  strokeLinecap="butt"
                />
                <circle cx="280" cy="300" r="68" fill="#B91F32" />
                <circle
                  cx="280"
                  cy="300"
                  r="56"
                  fill="none"
                  stroke="#050507"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                />
                <line
                  x1="280"
                  y1="244"
                  x2="280"
                  y2="262"
                  stroke="#050507"
                  strokeOpacity="0.45"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle
                  cx="280"
                  cy="300"
                  r="11"
                  fill="#050507"
                  stroke="#F4F2F0"
                  strokeWidth="1.5"
                />
              </g>

              {/* Static minimalist brushed tonearm & power dot */}
              <circle
                cx="518"
                cy="116"
                r="24"
                fill="#101014"
                stroke="#3F3F46"
                strokeWidth="1.5"
              />
              <circle cx="518" cy="116" r="7" fill="#F4F2F0" />
              <path
                d="M 518 116 L 472 346 L 434 398"
                fill="none"
                stroke="#F4F2F0"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect
                x="419"
                y="388"
                width="24"
                height="12"
                transform="rotate(-53 431 394)"
                fill="#F4F2F0"
              />
              <circle cx="534" cy="512" r="4" fill="#B91F32" />
            </svg>
          </div>

          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-accent-crimson">
              <Disc3 aria-hidden="true" className="h-3.5 w-3.5" />
              <span>THE MUSIC CORNER</span>
            </p>
            <h4 className="mt-2 font-display text-3xl uppercase leading-none tracking-[0.03em] text-text-primary sm:text-4xl">
              {music.heading}
            </h4>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-text-secondary">
              {music.supportingLine}
            </p>
            <p className="mt-2.5 font-mono text-[9px] uppercase tracking-[0.16em] text-text-secondary/70">
              {music.genreNote}
            </p>
          </div>
        </div>

        {/* Right — Minimal Three-Track Editorial Playlist Player */}
        <div className="lg:col-span-7">
          <div className="border border-border-subtle bg-bg-secondary p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-primary">
                {music.playlistTitle}
              </p>
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent-crimson">
                {headerStatusLabel}
              </span>
            </div>

            <ol
              aria-label="On Repeat playlist"
              className="divide-y divide-border-subtle/70"
            >
              {music.tracks.map((track) => {
                const isSelected = activeTrackId === track.id;
                const isPlaying = isSelected && playbackStatus === "playing";
                const isLoading = isSelected && playbackStatus === "loading";
                const isPaused = isSelected && playbackStatus === "paused";
                const isErrored =
                  errorTrackId === track.id && playbackStatus === "error";

                const buttonLabel = isPlaying
                  ? `Pause ${track.title}`
                  : `Play ${track.title}`;

                return (
                  <li
                    key={track.id}
                    className={cn(
                      "group flex items-center justify-between gap-3 py-2.5 transition-colors duration-200",
                    )}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleToggleTrack(track)}
                        aria-label={buttonLabel}
                        aria-pressed={isPlaying}
                        className={cn(
                          "inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border transition-colors duration-200 sm:h-8 sm:w-8",
                          isSelected
                            ? "border-accent-crimson bg-accent-crimson/10 text-accent-crimson hover:bg-accent-crimson/20"
                            : "border-border-subtle bg-bg-primary/50 text-text-secondary hover:border-accent-crimson/70 hover:text-accent-crimson",
                        )}
                      >
                        {isLoading ? (
                          <Loader2
                            aria-hidden="true"
                            className="h-3.5 w-3.5 animate-spin"
                          />
                        ) : isPlaying ? (
                          <Pause
                            aria-hidden="true"
                            className="h-3.5 w-3.5 fill-current"
                          />
                        ) : (
                          <Play
                            aria-hidden="true"
                            className="h-3.5 w-3.5 translate-x-[0.5px] fill-current"
                          />
                        )}
                      </button>

                      <span
                        className={cn(
                          "shrink-0 font-mono text-[10px] tracking-[0.14em] transition-colors duration-200",
                          isSelected
                            ? "text-accent-crimson"
                            : "text-text-secondary/75 group-hover:text-accent-crimson/85",
                        )}
                      >
                        {track.index}
                      </span>

                      <span
                        className={cn(
                          "truncate text-xs font-medium uppercase tracking-[0.04em] transition-colors duration-200 sm:text-sm",
                          isPlaying
                            ? "text-text-primary"
                            : isSelected
                              ? "text-text-primary/90"
                              : "text-text-secondary group-hover:text-text-primary/85",
                        )}
                      >
                        {track.title}
                      </span>
                    </div>

                    <div className="shrink-0 text-right">
                      {isPlaying ? (
                        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent-crimson">
                          NOW PLAYING
                        </span>
                      ) : isLoading ? (
                        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-text-secondary">
                          LOADING
                        </span>
                      ) : isErrored ? (
                        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-accent-crimson/85">
                          FILE NOT ADDED
                        </span>
                      ) : isPaused ? (
                        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-text-secondary">
                          PAUSED
                        </span>
                      ) : (
                        <span className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-text-secondary/75 sm:inline">
                          {track.mood}
                        </span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>

            <p className="sr-only" aria-live="polite" role="status">
              {liveAnnouncement}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
