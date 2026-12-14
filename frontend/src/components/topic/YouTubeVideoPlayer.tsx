"use client";

import React, { useState, useMemo } from "react";
import { Play, AlertCircle, Video, ExternalLink, Clock, CheckCircle2 } from "lucide-react";
import {
  extractYouTubeVideoId,
  buildYouTubeEmbedUrl,
  getYouTubeThumbnailUrl,
  type TopicVideoItem,
} from "@/data/topicVideos";

interface YouTubeVideoPlayerProps {
  url: string;
  title?: string;
  description?: string;
  lectureNumber?: number;
  metadata?: Partial<TopicVideoItem>;
}

export default function YouTubeVideoPlayer({
  url,
  title,
  description,
  lectureNumber,
  metadata,
}: YouTubeVideoPlayerProps) {
  const videoId = useMemo(() => extractYouTubeVideoId(url), [url]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [thumbQuality, setThumbQuality] = useState<"hqdefault" | "mqdefault">("hqdefault");
  const [thumbFailed, setThumbFailed] = useState(false);
  const [embedError, setEmbedError] = useState(false);

  const safeExternalUrl = useMemo(() => {
    const raw = metadata?.externalUrl || url;
    if (!raw) return null;
    try {
      const parsed = new URL(raw);
      const host = parsed.hostname.replace(/^www\./, "").replace(/^m\./, "").toLowerCase();
      if (host === "youtube.com" || host === "youtu.be" || host === "youtube-nocookie.com") {
        return parsed.toString();
      }
    } catch {
      return null;
    }
    return null;
  }, [metadata?.externalUrl, url]);

  const isEmbedBlocked = metadata?.embeddable === false || !videoId || embedError;

  if (isEmbedBlocked) {
    return (
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0">
          <AlertCircle className="w-5 h-5" />
        </div>
        <div className="space-y-2 flex-1 min-w-0">
          {metadata?.subtopicLabel && (
            <span className="inline-block px-2 py-0.5 rounded-full bg-white border border-amber-200 text-[10px] font-bold text-amber-900">
              {metadata.subtopicLabel}
            </span>
          )}
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-xs sm:text-sm font-bold text-slate-900">
              {title || "External Video Resource"}
            </h4>
            {metadata?.reviewStatus && (
              <span className="px-2 py-0.5 rounded-full bg-white border border-amber-300 text-[10px] font-bold uppercase text-amber-800">
                {metadata.reviewStatus.replace("_", " ")}
              </span>
            )}
          </div>
          {metadata?.channelName && (
            <div className="text-[11px] font-semibold text-slate-600">
              Channel: {metadata.channelName}
              {metadata.language ? ` • ${metadata.language}` : ""}
            </div>
          )}
          <p className="text-xs text-slate-600 leading-relaxed">
            {description ||
              "This resource is either pending single-video selection by faculty or restricted from embedded playback."}
          </p>
          {safeExternalUrl && (
            <a
              href={safeExternalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-adani-navy hover:bg-slate-800 text-white text-xs font-bold transition-colors"
            >
              <span>Open in YouTube</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    );
  }

  const embedUrl = buildYouTubeEmbedUrl(videoId);
  const thumbnailUrl = getYouTubeThumbnailUrl(videoId, thumbQuality);

  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white shadow-sm overflow-hidden">
      {/* Responsive 16:9 Player Container */}
      <div className="relative w-full aspect-video bg-slate-950">
        {!isPlaying ? (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label={`Play ${title || "Video Lecture"}`}
            className="group relative w-full h-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-adani-cyan cursor-pointer"
          >
            {!thumbFailed ? (
              <img
                src={thumbnailUrl}
                alt={title || "Video Lecture thumbnail"}
                loading="lazy"
                onError={() => {
                  if (thumbQuality === "hqdefault") {
                    setThumbQuality("mqdefault");
                  } else {
                    setThumbFailed(true);
                  }
                }}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            ) : (
              <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-slate-900 via-adani-navy to-slate-900 flex items-center justify-center">
                <Video className="w-12 h-12 text-slate-500" />
              </div>
            )}

            {/* Subtle dark scrim for contrast */}
            <div className="absolute inset-0 bg-slate-950/30 group-hover:bg-slate-950/20 transition-colors" />

            {/* Interactive Play Button (centered overlay) */}
            <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
              <div className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/95 group-hover:bg-adani-cyan text-adani-navy group-hover:text-white shadow-xl ring-4 ring-white/30 transition-all duration-200 group-hover:scale-105">
                <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-current ml-1" />
              </div>
            </div>

            {lectureNumber !== undefined && (
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-slate-950/75 backdrop-blur-sm text-white text-[11px] font-bold tracking-wide">
                Lecture {lectureNumber}
              </span>
            )}
          </button>
        ) : (
          <iframe
            src={embedUrl}
            title={title || "Video Lecture"}
            loading="lazy"
            className="w-full h-full border-0"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            onError={() => setEmbedError(true)}
          />
        )}
      </div>

      {/* Caption / Metadata Footer */}
      {(title || description || metadata?.channelName || safeExternalUrl) && (
        <div className="px-4 py-3 bg-slate-50/70 border-t border-slate-100 flex flex-col gap-1.5">
          {metadata?.subtopicLabel && (
            <span className="self-start px-2 py-0.5 rounded-full bg-sky-100 text-adani-navy text-[10px] font-bold">
              {metadata.subtopicLabel}
            </span>
          )}
          {title && (
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
              {title}
            </h4>
          )}
          {(metadata?.channelName || metadata?.duration || metadata?.reviewStatus) && (
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-slate-500">
              {metadata.channelName && <span>{metadata.channelName}</span>}
              {metadata.duration && (
                <span className="inline-flex items-center gap-1"><Clock className="w-3 h-3" /> {metadata.duration}</span>
              )}
              {metadata.language && <span>• {metadata.language}</span>}
              {metadata.reviewStatus === "approved" && (
                <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                  <CheckCircle2 className="w-3 h-3" /> Verified
                </span>
              )}
            </div>
          )}
          {description && (
            <p className="text-xs text-slate-600 leading-relaxed">{description}</p>
          )}
          {safeExternalUrl && (
            <div className="pt-0.5">
              <a
                href={safeExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-bold text-adani-cyan hover:underline"
              >
                <span>Open in YouTube</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
