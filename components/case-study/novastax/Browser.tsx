import Image from "next/image";
import type { CSSProperties } from "react";

// The browser frame used across the NovaStax page ("Browser bar / Safari
// dark", Figma 280:77). One component, any width: every size inside is in
// `cqw` (a % of the frame's own width) from the 880px design, so the bar,
// the traffic lights and the corners shrink with the frame. The bar is
// decoration, so it is hidden from screen readers.
const u = (px: number) => `${(px / 8.8).toFixed(4)}cqw`; // px at 880 wide

type Props = {
  src: string;
  width: number; // intrinsic size of the screen image
  height: number;
  alt: string;
  sizes: string;
  url?: string;
  tabs?: boolean;
  preload?: boolean;
  className?: string;
  // Frame ratio (width / height). Set it to crop a long page to its top.
  // Without it the frame is as tall as the image.
  ratio?: string;
  shadow?: boolean;
  // Corner radius and border width as CSS lengths (default: the 880px design's
  // 14.326 and 1.535). Pass `cqw` values: they are a % of the frame's own width.
  radius?: string;
  borderWidth?: string;
};

const TABS = ["Dribbble", "Behance", "Google", "Youtube"];

export function Browser({
  src,
  width,
  height,
  alt,
  sizes,
  url = "novastax.com",
  tabs = true,
  preload,
  className = "",
  ratio,
  shadow = true,
  radius,
  borderWidth,
}: Props) {
  // Two layers: the outer one is the size container (and carries the size and
  // ratio); the inner one draws the frame. `cqw` units are measured against an
  // ANCESTOR container, so the radius and border must sit on the inner layer
  // or they would be measured against the page instead of the frame.
  return (
    <div className={`@container ${className}`} style={{ aspectRatio: ratio } as CSSProperties}>
    <div
      className="relative flex h-full flex-col overflow-hidden bg-white"
      style={
        {
          border: `${borderWidth ?? u(1.535)} solid #0e1a2b`,
          borderRadius: radius ?? u(14.326),
          boxShadow: shadow
            ? `0 ${u(24.558)} ${u(61.395)} 0 #0f1f3824`
            : undefined,
        } as CSSProperties
      }
    >
      <div
        aria-hidden="true"
        className="flex shrink-0 items-center bg-[#3d3d3d] font-[system-ui]"
        style={{ height: u(32), paddingInline: u(12), gap: u(10) }}
      >
        <svg
          viewBox="0 0 39 9"
          style={{ width: u(39), height: u(9) }}
          className="shrink-0"
        >
          <circle cx="4.5" cy="4.5" r="4.5" fill="#ff5f57" />
          <circle cx="19.5" cy="4.5" r="4.5" fill="#febc2e" />
          <circle cx="34.5" cy="4.5" r="4.5" fill="#28c840" />
        </svg>
        <div
          className="flex shrink-0 items-center"
          style={{ gap: u(14), paddingLeft: u(24) }}
        >
          <span
            className="block"
            style={{
              width: u(13),
              height: u(10),
              border: `${u(1.2)} solid #9e9e9e`,
              borderRadius: u(2),
            }}
          />
          <span className="leading-none text-[#9e9e9e]" style={{ fontSize: u(18) }}>
            ‹
          </span>
        </div>
        <div
          className="flex min-w-0 flex-1 items-center bg-[#5c5c5c]"
          style={{
            gap: u(5),
            paddingInline: u(6),
            paddingBlock: u(4),
            borderRadius: u(6),
          }}
        >
          {/* NovaStax mark (Figma 280:86): navy on an 11px white square, 2.5px radius. Inline svg so it stays sharp. */}
          <svg
            aria-hidden="true"
            viewBox="0 0 11 11"
            className="block shrink-0"
            style={{ width: u(11), height: u(11) }}
          >
            <rect width="11" height="11" rx="2.5" fill="white" />
            <g fill="#182D50">
              <path d="M2.96409 3.66874H1.5V9.37871H2.96409V3.66874Z" />
              <path d="M4.79307 2.05938H3.32897V9.37985H4.79307V2.05938Z" />
              <path d="M6.62547 4.25552H5.16138V9.37985H6.62547V4.25552Z" />
              <path d="M7.68398 2.64237L6.27661 3.04593L8.09262 9.37913L9.5 8.97557L7.68398 2.64237Z" />
              <path d="M8.08842 1.62015C8.20701 2.1604 8.20701 2.1604 8.74727 2.27899C8.20701 2.39758 8.20701 2.39758 8.08842 2.93784C7.96983 2.39758 7.96983 2.39758 7.42958 2.27899C7.96983 2.1604 7.96983 2.1604 8.08842 1.62015Z" />
              <path d="M8.8207 2.76798C8.90342 3.14645 8.90342 3.14645 9.28189 3.22917C8.90342 3.31189 8.90342 3.31189 8.8207 3.69036C8.73798 3.31189 8.73798 3.31189 8.35951 3.22917C8.73798 3.14645 8.73798 3.14645 8.8207 2.76798Z" />
            </g>
          </svg>
          <span
            className="font-medium whitespace-nowrap text-white"
            style={{ fontSize: u(9) }}
          >
            {url}
          </span>
          <span className="flex-1" />
          <span
            className="flex shrink-0 items-center justify-center gap-[10%]"
            style={{ width: u(11), height: u(11) }}
          >
            {[0, 1, 2].map((i) => (
              <span key={i} className="block size-[14%] rounded-full bg-[#9e9e9e]" />
            ))}
          </span>
        </div>
        {tabs && (
          <div className="flex shrink-0 items-center" style={{ gap: u(6) }}>
            {TABS.map((t) => (
              <span
                key={t}
                className="flex items-center bg-[#525252]"
                style={{
                  gap: u(5),
                  paddingLeft: u(8),
                  paddingRight: u(10),
                  paddingBlock: u(4),
                  borderRadius: u(5),
                }}
              >
                <span
                  className="block bg-[#bfbfbf]"
                  style={{ width: u(10), height: u(10), borderRadius: u(5) }}
                />
                <span className="text-[#ebebeb]" style={{ fontSize: u(9) }}>
                  {t}
                </span>
              </span>
            ))}
          </div>
        )}
        <span className="leading-none text-[#9e9e9e]" style={{ fontSize: u(16) }}>
          +
        </span>
      </div>
      <div className="relative min-h-0 w-full flex-1 overflow-hidden">
        <Image
          src={src}
          width={width}
          height={height}
          alt={alt}
          sizes={sizes}
          quality={90}
          preload={preload}
          className={ratio ? "absolute inset-0 block h-full w-full object-cover object-top" : "block h-auto w-full"}
        />
      </div>
    </div>
    </div>
  );
}
