import Image from "next/image";
import { Disc3 } from "lucide-react";
import type { MusicCornerData } from "@/types";

interface MusicCornerProps {
  music: MusicCornerData;
}

/**
 * Converts a standard Spotify playlist URL into a safe, non-autoplay official
 * embed URL (`theme=0` dark editorial variant). Returns null if unconfigured
 * or malformed so broken iframes never appear.
 */
function toSpotifyEmbedUrl(rawUrl: string | null): string | null {
  if (!rawUrl) {
    return null;
  }

  try {
    const parsed = new URL(rawUrl);
    if (parsed.hostname !== "open.spotify.com") {
      return null;
    }
    const match = parsed.pathname.match(/\/(?:embed\/)?playlist\/([a-zA-Z0-9]+)/);
    if (!match?.[1]) {
      return null;
    }
    return `https://open.spotify.com/embed/playlist/${match[1]}?utm_source=generator&theme=0`;
  } catch {
    return null;
  }
}

/**
 * Compact Music Feature — "ON REPEAT."
 * Automatically renders the official non-autoplay Spotify embed once a real
 * playlist URL is supplied in `beyondCodeData.ts`, or presents a polished
 * dark editorial analog-vinyl placeholder state until configured.
 */
export function MusicCorner({ music }: MusicCornerProps) {
  const embedUrl = toSpotifyEmbedUrl(music.spotifyPlaylistUrl);

  return (
    <div
      data-bc-reveal-item
      className="mt-14 border-t border-border-subtle pt-12 lg:mt-16 lg:pt-14"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Left — Vinyl Artwork + Heading */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center lg:col-span-5">
          <div className="relative aspect-square w-36 shrink-0 overflow-hidden border border-border-subtle bg-bg-secondary sm:w-40">
            <Image
              src={music.artwork.src}
              alt={music.artwork.alt}
              fill
              loading="lazy"
              sizes="160px"
              className="object-cover"
            />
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

        {/* Right — Configurable Spotify Embed OR Polished Placeholder State */}
        <div className="lg:col-span-7">
          {embedUrl ? (
            <div className="border border-border-subtle bg-bg-secondary p-2">
              <iframe
                title="Spotify playlist embed — On Repeat"
                src={embedUrl}
                width="100%"
                height="152"
                loading="lazy"
                allow="clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                className="block w-full border-0"
              />
            </div>
          ) : (
            <div className="border border-border-subtle bg-bg-secondary p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-text-primary">
                  {music.placeholderPlaylistTitle}
                </p>
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent-crimson">
                  SPOTIFY SLOT READY
                </span>
              </div>

              <ol className="divide-y divide-border-subtle/70">
                {music.placeholderTracks.map((track) => (
                  <li
                    key={track.index}
                    className="flex flex-wrap items-baseline justify-between gap-2 py-2.5"
                  >
                    <span className="inline-flex items-baseline gap-3">
                      <span className="font-mono text-[10px] text-accent-crimson">
                        {track.index}
                      </span>
                      <span className="text-xs font-medium text-text-primary/90 sm:text-sm">
                        {track.title}
                      </span>
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-text-secondary/75">
                      {track.mood}
                    </span>
                  </li>
                ))}
              </ol>

              <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.16em] text-text-secondary/75">
                PASTE YOUR SPOTIFY PLAYLIST URL IN beyondCodeData.ts TO ACTIVATE
                LIVE EMBED (NO AUTOPLAY).
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
