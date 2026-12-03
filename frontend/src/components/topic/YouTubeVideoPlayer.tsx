"use client";

import React, { useState, useMemo } from "react";
import { Play, AlertCircle, Video } from "lucide-react";
import {
  extractYouTubeVideoId,
  buildYouTubeEmbedUrl,
  getYouTubeThumbnailUrl,
} from "@/data/topicVideos";

interface YouTubeVideoPlayerProps {
  url: string;
  title?: string;
  description?: string;
  lectureNumber?: number;
}

export default function YouTubeVideoPlayer({
  url,
  title,
  description,
  lectureNumber,
}: YouTubeVideoPlayerProps) {
  const videoId = useMemo(() => extractYouTubeVideoId(url), [url]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [thumbQuality, setThumbQuality] = useState<"hqdefault" | "mqdefault">("hqdefault");
  const [thumbFailed, setThumbFailed] = useState(false);
  const [embedError, setEmbedError] = useState(false);

  if (!videoId || embedError) {
    return (
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0">
          <AlertCircle className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <h4 className="text-xs sm:text-sm font-bold text-slate-900">
            {title || "Video Lecture Unavailable"}
          </h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            This video is currently unavailable, invalid, or restricted from embedding. Please contact your course administrator if the issue persists.
          </p>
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
      {(title || description) && (
        <div className="px-4 py-3 bg-slate-50/70 border-t border-slate-100 flex flex-col gap-0.5">
          {title && (
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
              {title}
            </h4>
          )}
          {description && (
            <p className="text-xs text-slate-600 leading-relaxed">{description}</p>
          )}
        </div>
      )}
    </div>
  );
}
