"use client";

import { useEffect, useRef, useState } from "react";

interface ScanSimulationProps {
  onComplete: (image: string) => void;
  userName?: string;
  concern?: string;
}

type Marker = {
  id: string;
  label: string;
  left: string;
  top: string;
  severity: "low" | "medium" | "high";
};

function getObservedMarkers(concern?: string): Marker[] {
  if (concern === "receding") {
    return [
      { id: "left-temple", label: "Left temple", left: "29%", top: "17%", severity: "medium" },
      { id: "hairline", label: "Hairline", left: "50%", top: "14%", severity: "high" },
      { id: "right-temple", label: "Right temple", left: "71%", top: "17%", severity: "medium" },
    ];
  }
  if (concern === "thinning" || concern === "bald") {
    return [
      { id: "left-front", label: "Left front", left: "34%", top: "16%", severity: "medium" },
      { id: "center-front", label: "Center front", left: "50%", top: "14%", severity: "medium" },
      { id: "right-front", label: "Right front", left: "66%", top: "16%", severity: "medium" },
    ];
  }
  return [
    { id: "left-side", label: "Left side", left: "34%", top: "16%", severity: "low" },
    { id: "hairline", label: "Hairline", left: "50%", top: "14%", severity: "medium" },
    { id: "right-side", label: "Right side", left: "66%", top: "16%", severity: "low" },
  ];
}

function markerStyles(severity: Marker["severity"]) {
  if (severity === "high") return "border-red-300 bg-red-500 text-white";
  if (severity === "medium") return "border-amber-200 bg-amber-400 text-slate-950";
  return "border-emerald-200 bg-emerald-400 text-slate-950";
}

export default function ScanSimulation({
  onComplete,
  concern,
}: ScanSimulationProps) {
  const [cameraState, setCameraState] = useState<
    "idle" | "starting" | "live" | "captured" | "error"
  >("idle");
  const [cameraMessage, setCameraMessage] = useState(
    "Hold still and keep your hairline visible."
  );
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const markers = getObservedMarkers(concern);

  function stopCamera() {
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) track.stop();
      streamRef.current = null;
    }
  }

  useEffect(() => {
    void openCamera();
    return () => stopCamera();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function openCamera() {
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setCameraState("error");
      setCameraMessage("Camera is not supported in this browser.");
      return;
    }

    stopCamera();
    setCameraState("starting");
    setCameraMessage("Opening camera…");

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "user" }, width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      setCapturedPhoto(null);
      setCameraState("live");
      setCameraMessage("Hold still and keep your hairline visible.");
    } catch {
      setCameraState("error");
      setCameraMessage("Allow camera permission and try again.");
    }
  }

  function capturePhoto() {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas || video.videoWidth === 0 || video.videoHeight === 0) {
      setCameraState("error");
      setCameraMessage("Camera preview is not ready. Please try again.");
      return;
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");
    if (!context) {
      setCameraState("error");
      setCameraMessage("Image capture is not available.");
      return;
    }

    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    setCapturedPhoto(canvas.toDataURL("image/jpeg", 0.92));
    setCameraState("captured");
    setCameraMessage("Photo captured. Review below.");
    stopCamera();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[linear-gradient(180deg,#08111f_0%,#0f172a_100%)] px-4 py-8">
      <div className="mx-auto w-full max-w-4xl">

        {/* Header text */}
        <div className="mb-6 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.4em] text-emerald-400">
            Camera Capture
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Capture your hairline clearly
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            {cameraMessage}
          </p>
        </div>

        {/* Camera preview — reduced size */}
        <div className="mx-auto w-full max-w-sm overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#111827] shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
          <div className="relative">
            {capturedPhoto ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={capturedPhoto}
                  alt="Captured hairline preview"
                  className="aspect-[3/4] w-full object-cover"
                />
                {markers.map((marker) => (
                  <div
                    key={marker.id}
                    className="absolute"
                    style={{ left: marker.left, top: marker.top, transform: "translate(-50%,-50%)" }}
                  >
                    <div className="flex flex-col items-center gap-1">
                      <div className={`h-3.5 w-3.5 rounded-full border-2 shadow-[0_0_0_6px_rgba(255,255,255,0.1)] ${markerStyles(marker.severity)}`} />
                      <div className={`rounded-full border px-1.5 py-0.5 text-[9px] font-semibold whitespace-nowrap ${markerStyles(marker.severity)}`}>
                        {marker.label}
                      </div>
                    </div>
                  </div>
                ))}
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[rgba(15,23,42,0.85)] to-transparent px-4 pb-3 pt-8">
                  <p className="text-[11px] font-medium text-slate-300">Marked observation preview</p>
                </div>
              </>
            ) : (
              <>
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  playsInline
                  className={`aspect-[3/4] w-full object-cover ${
                    cameraState === "live" || cameraState === "starting" ? "block" : "hidden"
                  }`}
                />
                {(cameraState === "idle" || cameraState === "error") && (
                  <div className="flex aspect-[3/4] items-center justify-center bg-[#111827] p-8 text-center">
                    <div>
                      <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5">
                        <svg className="h-7 w-7 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
                        </svg>
                      </div>
                      <p className="text-sm text-slate-400">{cameraMessage}</p>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Action buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {cameraState !== "live" ? (
            <button
              type="button"
              onClick={openCamera}
              className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
            >
              {cameraState === "captured" ? "Open camera again" : "Open camera"}
            </button>
          ) : (
            <button
              type="button"
              onClick={capturePhoto}
              className="rounded-full bg-emerald-400 px-6 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
            >
              Capture image
            </button>
          )}

          {capturedPhoto && (
            <>
              <button
                type="button"
                onClick={openCamera}
                className="rounded-full border border-white/20 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-white/8"
              >
                Retake
              </button>
              <button
                type="button"
                onClick={() => onComplete(capturedPhoto)}
                className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-100"
              >
                Continue →
              </button>
            </>
          )}
        </div>

      </div>

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
