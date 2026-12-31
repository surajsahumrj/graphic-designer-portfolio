"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Maximize2, Minus, Plus, X } from "lucide-react";

export type Frame = {
  image: string;
  alt: string;
  title: string;
  note?: string;
  certificate?: boolean;
  certificateLayout?: string;
  surface?: string;
};

const pageTransform: Record<string, number[]> = {
  biennale: [
    0.00000489778, 0.00065691408, -0.03583579567, -0.00065892676,
    -0.00000831315, 0.7561713976, 0.00000489778, -0.00001050589,
  ],
  srijan: [
    0.0000125745, 0.00064369486, -0.02912734224, -0.00065740118, -0.0000123043,
    0.74906294593, 0.00000474795, -0.00002808397,
  ],
};

// Four measured page corners per phone photo. Project the original pixels into an
// upright A-series rectangle in the browser, leaving the source documents intact.
export function Certificate({ src, alt, layout }: { src: string; alt: string; layout?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const matrix = pageTransform[layout ?? ""];
  useEffect(() => {
    const el = ref.current;
    if (!matrix || !el) return;
    const [a, b, c, d, e, f, g, h] = matrix;
    function fit(width: number) {
      const w = width * 1.009;
      el!.style.setProperty(
        "--page",
        "matrix3d(" +
          [
            a * w,
            d * w,
            0,
            g,
            b * w,
            e * w,
            0,
            h,
            0,
            0,
            1,
            0,
            c * w - width * 0.004,
            f * w - width * 0.003,
            0,
            1,
          ].join(",") +
          ")",
      );
    }
    fit(el.offsetWidth);
    const resize = new ResizeObserver(([entry]) =>
      fit(entry.contentRect.width),
    );
    resize.observe(el);
    return () => resize.disconnect();
  }, [matrix]);
  return (
    <span className={matrix ? "paper scan" : "paper"} ref={ref}>
      <Image
        unoptimized
        src={src}
        alt={alt}
        width={matrix ? 1204 : 1600}
        height={matrix ? 1600 : 1132}
      />
    </span>
  );
}

export function Expand() {
  return (
    <span className="expand">
      <Maximize2 size={18} aria-hidden />
    </span>
  );
}

export function Gallery({
  frames,
  children,
}: {
  frames: Frame[];
  children: (open: (i: number) => void) => ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(-1);
  const [zoom, setZoom] = useState(1);
  const point = useRef<{
    x: number;
    y: number;
    left: number;
    top: number;
  } | null>(null);
  const frame = frames[index];
  function select(i: number) {
    setZoom(1);
    setIndex((i + frames.length) % frames.length);
    stage.current?.scrollTo(0, 0);
  }
  useEffect(() => {
    if (index < 0) return;
    if (!dialog.current?.open) dialog.current?.showModal();
    stage.current?.scrollTo(0, 0);
  }, [index]);
  function open(i: number) {
    setIndex(i);
  }
  function scale(next: number) {
    const pane = stage.current;
    if (!pane) return;
    const ratio = next / zoom;
    const left =
      (pane.scrollLeft + pane.clientWidth / 2) * ratio - pane.clientWidth / 2;
    const top =
      (pane.scrollTop + pane.clientHeight / 2) * ratio - pane.clientHeight / 2;
    setZoom(next);
    requestAnimationFrame(() => pane.scrollTo(left, top));
  }
  return (
    <>
      {children(open)}
      <dialog
        ref={dialog}
        className="viewer"
        aria-label="Artwork viewer"
        onClose={() => {
          setIndex(-1);
          setZoom(1);
          point.current = null;
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") select(index - 1);
          if (e.key === "ArrowRight") select(index + 1);
          if (e.key === "+") scale(Math.min(4, zoom + 1));
          if (e.key === "-") scale(Math.max(1, zoom - 1));
        }}
      >
        {frame && (
          <div className="viewer-inner">
            <div className="viewer-bar">
              <span aria-live="polite">
                {index + 1} / {frames.length}
              </span>
              <div className="tools">
                <button
                  aria-label="Zoom out"
                  disabled={zoom === 1}
                  onClick={() => scale(zoom - 1)}
                >
                  <Minus />
                </button>
                <button
                  aria-label="Fit to screen"
                  className="percent"
                  onClick={() => scale(1)}
                >
                  {zoom * 100}%
                </button>
                <button
                  aria-label="Zoom in"
                  disabled={zoom === 4}
                  onClick={() => scale(zoom + 1)}
                >
                  <Plus />
                </button>
              </div>
              <button
                className="close"
                aria-label="Close viewer"
                onClick={() => dialog.current?.close()}
              >
                <X />
              </button>
            </div>
            <div
              className={"stage" + (zoom > 1 ? " magnified" : "")}
              ref={stage}
              onPointerDown={(e) => {
                const pane = e.currentTarget;
                point.current = {
                  x: e.clientX,
                  y: e.clientY,
                  left: pane.scrollLeft,
                  top: pane.scrollTop,
                };
                if (e.pointerType === "mouse")
                  pane.setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                const p = point.current;
                if (!p || zoom === 1 || e.pointerType !== "mouse") return;
                e.currentTarget.scrollTo(
                  p.left + p.x - e.clientX,
                  p.top + p.y - e.clientY,
                );
              }}
              onPointerCancel={() => (point.current = null)}
              onPointerUp={(e) => {
                const p = point.current;
                if (
                  p &&
                  zoom === 1 &&
                  Math.abs(e.clientX - p.x) > 55 &&
                  Math.abs(e.clientY - p.y) < 70
                )
                  select(index + (e.clientX < p.x ? 1 : -1));
                point.current = null;
              }}
              onDoubleClick={() => scale(zoom > 1 ? 1 : 2)}
            >
              <div
                className="canvas"
                style={{ width: 100 * zoom + "%", height: 100 * zoom + "%" }}
                key={frame.image}
              >
                {frame.certificate ? (
                  <Certificate src={frame.image} alt={frame.alt} layout={frame.certificateLayout} />
                ) : (
                  <Image
                    unoptimized
                    fill
                    src={frame.image}
                    alt={frame.alt}
                    style={{ objectFit: "contain", background: frame.surface }}
                    draggable={false}
                  />
                )}
              </div>
            </div>
            <div className="viewer-info">
              <button
                disabled={frames.length < 2}
                aria-label="Previous image"
                onClick={() => select(index - 1)}
              >
                <ArrowLeft />
              </button>
              <div aria-live="polite">
                <strong>{frame.title}</strong>
                {frame.note && <p>{frame.note}</p>}
              </div>
              <button
                disabled={frames.length < 2}
                aria-label="Next image"
                onClick={() => select(index + 1)}
              >
                <ArrowRight />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
