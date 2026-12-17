"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Minimize2,
  Play,
  RotateCcw,
  Video,
  X,
} from "lucide-react";
import { StudyChecklistItem, StudyPlanVideo } from "@/types/study";

interface PlayerFrameProps {
  subjectCode: string;
  video: StudyPlanVideo;
  initialStartSec: number;
  targetSec: number;
  qTag: string;
  rangeLabel: string;
  targetLabel: string;
  collapsed: boolean;
  registerSeek: (fn: (sec: number) => void) => void;
}

function LocalMP4Player({
  subjectCode,
  initialStartSec,
  targetSec,
  qTag,
  rangeLabel,
  targetLabel,
  collapsed,
  registerSeek,
}: Omit<PlayerFrameProps, "video">) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const queuedSeekRef = useRef<number | null>(initialStartSec);

  const seekNow = useCallback((sec: number) => {
    const el = videoRef.current;
    if (!el) {
      queuedSeekRef.current = sec;
      return;
    }
    if (el.readyState >= 1) {
      el.currentTime = sec;
      el.play().catch(() => {});
      queuedSeekRef.current = null;
    } else {
      queuedSeekRef.current = sec;
    }
  }, []);

  useEffect(() => {
    registerSeek(seekNow);
  }, [registerSeek, seekNow]);

  useEffect(() => {
    seekNow(targetSec);
  }, [targetSec, seekNow]);

  const handleLoadedMetadata = () => {
    const el = videoRef.current;
    if (!el) return;
    const sec = queuedSeekRef.current ?? targetSec;
    queuedSeekRef.current = null;
    el.currentTime = sec;
    el.play().catch(() => {});
  };

  return (
    <div
      className={`border-t border-neutral-200 dark:border-neutral-800 bg-black ${
        collapsed ? "hidden" : "block"
      }`}
    >
      <div className="aspect-video w-full">
        <video
          key={subjectCode}
          ref={videoRef}
          src={`/api/local-video?subject=${encodeURIComponent(subjectCode)}`}
          controls
          playsInline
          preload="metadata"
          onLoadedMetadata={handleLoadedMetadata}
          className="w-full h-full bg-black"
        />
      </div>
      <div className="px-4 py-2 text-[11px] font-mono text-neutral-400 border-t border-neutral-900 flex flex-wrap items-center justify-between gap-2">
        <span>
          Local downloaded MP4 auto-sync active — {qTag} ({targetLabel})
        </span>
        <span>Offline Localhost · {rangeLabel}</span>
      </div>
    </div>
  );
}

function SandboxedYouTubeFrame({
  video,
  initialStartSec,
  targetSec,
  qTag,
  rangeLabel,
  targetLabel,
  collapsed,
  registerSeek,
}: Omit<PlayerFrameProps, "subjectCode">) {
  const [startParam] = useState<number>(initialStartSec);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const ytReadyRef = useRef(false);
  const queuedSeekRef = useRef<number | null>(null);

  const sendCommand = useCallback((func: string, args: unknown[] = []) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      JSON.stringify({ event: "command", func, args }),
      "https://www.youtube-nocookie.com"
    );
  }, []);

  const seekNow = useCallback(
    (sec: number) => {
      if (ytReadyRef.current) {
        sendCommand("seekTo", [sec, true]);
        sendCommand("playVideo", []);
      } else {
        queuedSeekRef.current = sec;
      }
    },
    [sendCommand]
  );

  useEffect(() => {
    registerSeek(seekNow);
  }, [registerSeek, seekNow]);

  useEffect(() => {
    const onMessage = (ev: MessageEvent) => {
      if (ev.origin !== "https://www.youtube-nocookie.com") return;
      try {
        const data = typeof ev.data === "string" ? JSON.parse(ev.data) : ev.data;
        if (
          data &&
          (data.event === "onReady" ||
            data.event === "initialDelivery" ||
            data.event === "infoDelivery")
        ) {
          ytReadyRef.current = true;
          if (queuedSeekRef.current !== null) {
            const s = queuedSeekRef.current;
            queuedSeekRef.current = null;
            sendCommand("seekTo", [s, true]);
            sendCommand("playVideo", []);
          }
        }
      } catch {
        // Ignore non-JSON messages
      }
    };

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [sendCommand]);

  useEffect(() => {
    seekNow(targetSec);
  }, [targetSec, seekNow]);

  const handleIframeLoad = () => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      JSON.stringify({ event: "listening", id: 1 }),
      "https://www.youtube-nocookie.com"
    );
  };

  if (!video.youtubeId) {
    return (
      <div
        className={`border-t border-neutral-200 dark:border-neutral-800 bg-neutral-950 text-neutral-300 px-5 py-8 text-center text-xs font-mono ${
          collapsed ? "hidden" : "block"
        }`}
      >
        Local MP4 lecture stream available on localhost. Timestamp mapped: {qTag} ({targetLabel}) · {rangeLabel}.
      </div>
    );
  }

  return (
    <div
      className={`border-t border-neutral-200 dark:border-neutral-800 bg-black ${
        collapsed ? "hidden" : "block"
      }`}
    >
      <div className="aspect-video w-full">
        <iframe
          ref={iframeRef}
          onLoad={handleIframeLoad}
          title={video.title}
          src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?enablejsapi=1&autoplay=1&rel=0&modestbranding=1&start=${startParam}`}
          sandbox="allow-scripts allow-same-origin allow-presentation"
          allow="autoplay; encrypted-media; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          className="w-full h-full border-0"
        />
      </div>
      <div className="px-4 py-2 text-[11px] font-mono text-neutral-400 border-t border-neutral-900 flex flex-wrap items-center justify-between gap-2">
        <span>
          Sandboxed auto-sync active — {qTag} ({targetLabel})
        </span>
        <span>{rangeLabel}</span>
      </div>
    </div>
  );
}

interface Props {
  subjectCode: string;
  video: StudyPlanVideo;
  items: StudyChecklistItem[];
  activeIdx: number;
  isOpen: boolean;
  onToggleOpen: () => void;
  onSelectIdx: (idx: number) => void;
  compact?: boolean;
}

export function SandboxedVideoBar({
  subjectCode,
  video,
  items,
  activeIdx,
  isOpen,
  onToggleOpen,
  onSelectIdx,
  compact = false,
}: Props) {
  const activeItem = items[activeIdx] ?? items[0];
  const targetSec = activeItem?.videoStartSec ?? 0;
  const targetLabel = activeItem?.videoTimeLabel ?? "00:00";
  const qTag = activeItem?.label.split(":")[0] || "Video";
  const firstTag = items[0]?.label.split(":")[0] || "Q1.1";
  const lastTag = items[items.length - 1]?.label.split(":")[0] || "End";
  const rangeLabel = `${firstTag} – ${lastTag}`;

  const [collapsed, setCollapsed] = useState<boolean>(false);
  const [localVideoSubject, setLocalVideoSubject] = useState<string | null>(null);
  const seekFnRef = useRef<(sec: number) => void>(() => {});

  useEffect(() => {
    let cancelled = false;
    const isLocalHost =
      typeof window !== "undefined" &&
      (window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1");
    if (!isLocalHost) return;

    fetch(`/api/local-video?subject=${encodeURIComponent(subjectCode)}`, { method: "HEAD" })
      .then((res) => {
        if (!cancelled) {
          setLocalVideoSubject(res.ok ? subjectCode : null);
        }
      })
      .catch(() => {
        if (!cancelled) setLocalVideoSubject(null);
      });

    return () => {
      cancelled = true;
    };
  }, [subjectCode]);

  const useLocalVideo = localVideoSubject === subjectCode;

  const registerSeek = useCallback((fn: (sec: number) => void) => {
    seekFnRef.current = fn;
  }, []);

  const canPrev = activeIdx > 0;
  const canNext = activeIdx < items.length - 1;

  return (
    <div className="max-w-3xl mx-auto mb-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-950 overflow-hidden animate-step-enter">
      <div className="p-3.5 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-[0.15em] text-neutral-500">
            <Video className="w-3.5 h-3.5 shrink-0" />
            <span>
              {video.author} · {video.durationLabel}
            </span>
            <span className="px-2 py-0.5 rounded bg-neutral-950 text-white dark:bg-white dark:text-black font-bold">
              {qTag} · {targetLabel}
            </span>
          </div>
          <div className="text-xs sm:text-sm font-semibold text-neutral-950 dark:text-neutral-50 line-clamp-1">
            {compact && activeItem ? activeItem.label : video.title}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 flex-wrap sm:flex-nowrap">
          {isOpen && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={!canPrev}
                onClick={() => canPrev && onSelectIdx(activeIdx - 1)}
                title="Previous video question & timestamp"
                aria-label="Previous video question"
                className="cursor-pointer disabled:opacity-30 p-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:border-neutral-500 transition"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={!canNext}
                onClick={() => canNext && onSelectIdx(activeIdx + 1)}
                title="Next video question & timestamp"
                aria-label="Next video question"
                className="cursor-pointer disabled:opacity-30 p-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:border-neutral-500 transition"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => seekFnRef.current(targetSec)}
                title={`Sync to ${targetLabel}`}
                className="cursor-pointer inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 text-[11px] font-mono hover:border-neutral-500 transition"
              >
                <RotateCcw className="w-3 h-3" />
                {targetLabel}
              </button>
              <button
                type="button"
                onClick={() => setCollapsed((c) => !c)}
                title={collapsed ? "Expand video" : "Minimize video"}
                aria-label={collapsed ? "Expand video" : "Minimize video"}
                className="cursor-pointer p-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:border-neutral-500 transition"
              >
                <Minimize2 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              if (!isOpen) setCollapsed(false);
              onToggleOpen();
            }}
            className="cursor-pointer flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-full bg-neutral-950 text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 px-4 py-2 text-xs font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-[0.97]"
          >
            {isOpen ? <X className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isOpen ? "Close Video" : `Play Video (${targetLabel})`}
          </button>
        </div>
      </div>

      {isOpen &&
        (useLocalVideo ? (
          <LocalMP4Player
            subjectCode={subjectCode}
            initialStartSec={targetSec}
            targetSec={targetSec}
            qTag={qTag}
            rangeLabel={rangeLabel}
            targetLabel={targetLabel}
            collapsed={collapsed}
            registerSeek={registerSeek}
          />
        ) : (
          <SandboxedYouTubeFrame
            video={video}
            initialStartSec={targetSec}
            targetSec={targetSec}
            qTag={qTag}
            rangeLabel={rangeLabel}
            targetLabel={targetLabel}
            collapsed={collapsed}
            registerSeek={registerSeek}
          />
        ))}
    </div>
  );
}
