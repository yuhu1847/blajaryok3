"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * BLAJAR.YOK original mascot: a friendly green turtle wearing a graduation
 * cap. Hand-crafted SVG (no emoji, no stock image). The turtle symbolizes
 * patience, consistency, and continuous learning.
 *
 * Two moods: "default" (open eyes) and "happy" (curved eyes + big smile).
 */

export type MascotMood = "default" | "happy";

interface TurtleMascotProps {
  size?: number;
  mood?: MascotMood;
  className?: string;
  title?: string;
}

export function TurtleMascot({
  size = 160,
  mood = "default",
  className = "",
  title = "Kura-kura maskot BLAJAR.YOK dengan toga wisuda",
}: TurtleMascotProps) {
  return (
    <svg
      viewBox="0 0 240 240"
      width={size}
      height={size}
      role="img"
      aria-label={title}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* ground shadow */}
      <ellipse cx="120" cy="219" rx="64" ry="9" fill="#245C43" opacity="0.10" />

      {/* back flippers */}
      <ellipse cx="88" cy="203" rx="16" ry="11" fill="#5FAF83" transform="rotate(-6 88 203)" />
      <ellipse cx="152" cy="203" rx="16" ry="11" fill="#5FAF83" transform="rotate(6 152 203)" />

      {/* arms */}
      <ellipse cx="55" cy="158" rx="12" ry="18" fill="#7CC69B" transform="rotate(22 55 158)" />
      <ellipse cx="185" cy="158" rx="12" ry="18" fill="#7CC69B" transform="rotate(-22 185 158)" />

      {/* shell */}
      <ellipse cx="120" cy="150" rx="72" ry="54" fill="#438B62" />
      {/* shell pattern spots */}
      <ellipse cx="82" cy="138" rx="14" ry="12" fill="#245C43" opacity="0.28" transform="rotate(-12 82 138)" />
      <ellipse cx="120" cy="124" rx="16" ry="13" fill="#245C43" opacity="0.28" />
      <ellipse cx="158" cy="138" rx="14" ry="12" fill="#245C43" opacity="0.28" transform="rotate(12 158 138)" />
      {/* shell highlight */}
      <path
        d="M64 122 Q72 102 92 93"
        stroke="#FAFCF8"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
        opacity="0.35"
      />

      {/* belly (plastron) */}
      <ellipse cx="120" cy="172" rx="44" ry="27" fill="#FDF3DC" />
      <path d="M80 166 Q120 178 160 166" stroke="#E9D9B8" strokeWidth="2.5" fill="none" opacity="0.8" />
      <path d="M86 182 Q120 192 154 182" stroke="#E9D9B8" strokeWidth="2.5" fill="none" opacity="0.8" />

      {/* head */}
      <circle cx="120" cy="86" r="42" fill="#7CC69B" />

      {/* face */}
      {mood === "happy" ? (
        <>
          <path d="M99 85 Q106 76 113 85" stroke="#26352C" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <path d="M127 85 Q134 76 141 85" stroke="#26352C" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <circle cx="106" cy="84" r="5.5" fill="#26352C" />
          <circle cx="134" cy="84" r="5.5" fill="#26352C" />
          <circle cx="108" cy="82" r="1.9" fill="#FFFFFF" />
          <circle cx="136" cy="82" r="1.9" fill="#FFFFFF" />
        </>
      )}
      <ellipse cx="93" cy="97" rx="7" ry="4.5" fill="#E99B80" opacity="0.55" />
      <ellipse cx="147" cy="97" rx="7" ry="4.5" fill="#E99B80" opacity="0.55" />
      {mood === "happy" ? (
        <path d="M107 95 Q120 108 133 95" stroke="#26352C" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      ) : (
        <path d="M110 96 Q120 104 130 96" stroke="#26352C" strokeWidth="3" strokeLinecap="round" fill="none" />
      )}

      {/* graduation cap */}
      <path d="M86 54 Q120 38 154 54 L154 41 Q120 25 86 41 Z" fill="#26352C" />
      <path d="M120 10 L188 34 L120 58 L52 34 Z" fill="#26352C" />
      <path d="M120 10 L188 34 L120 34 Z" fill="#384A3F" opacity="0.6" />
      <circle cx="120" cy="34" r="4" fill="#F4C95D" />
      <path
        d="M120 34 Q164 38 172 60"
        stroke="#F4C95D"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="173" cy="66" r="5" fill="#F4C95D" />
    </svg>
  );
}

/* ── Motion wrapper: gentle floating, honors reduced motion ── */

export function Floating({
  children,
  className = "",
  delay = 0,
  duration = 3.4,
  distance = 8,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  distance?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -distance, 0] }}
      transition={{ repeat: Infinity, duration, delay, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

/* ── Decorative vector props ───────────────────────────────── */

export function SpeechBubble({
  text = "Hello!",
  className = "",
  flip = false,
}: {
  text?: string;
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 120 64"
      className={className}
      role="img"
      aria-label={`Speech bubble: ${text}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <g transform={flip ? "scale(-1,1) translate(-120,0)" : undefined}>
        <rect x="6" y="6" width="108" height="40" rx="18" fill="#FAFCF8" stroke="#438B62" strokeWidth="2.5" />
        <path d="M28 45 L38 58 L44 45 Z" fill="#FAFCF8" stroke="#438B62" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M30 46 L40 57 L45 46 Z" fill="#FAFCF8" />
        <text
          x="60"
          y="31"
          textAnchor="middle"
          fontSize="15"
          fontWeight="700"
          fill="#245C43"
          fontFamily="Poppins, sans-serif"
        >
          {text}
        </text>
      </g>
    </svg>
  );
}

export function BookStack({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 90"
      className={className}
      role="img"
      aria-label="Tumpukan buku pelajaran"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* bottom book */}
      <rect x="10" y="62" width="100" height="22" rx="6" fill="#438B62" />
      <rect x="10" y="62" width="100" height="22" rx="6" fill="#245C43" opacity="0.25" />
      <rect x="14" y="66" width="92" height="3" rx="1.5" fill="#FAFCF8" opacity="0.6" />
      {/* middle book */}
      <rect x="18" y="40" width="86" height="20" rx="6" fill="#F4C95D" />
      <rect x="22" y="44" width="78" height="3" rx="1.5" fill="#FFF7E0" opacity="0.9" />
      {/* top book */}
      <rect x="26" y="20" width="70" height="18" rx="6" fill="#E99B80" />
      <rect x="30" y="24" width="62" height="3" rx="1.5" fill="#FAFCF8" opacity="0.85" />
      {/* apple on top */}
      <circle cx="58" cy="12" r="8" fill="#245C43" />
      <path d="M58 5 Q60 1 63 2" stroke="#438B62" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Sparkle({
  className = "",
  color = "#F4C95D",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2 L14.2 9.8 L22 12 L14.2 14.2 L12 22 L9.8 14.2 L2 12 L9.8 9.8 Z"
        fill={color}
      />
    </svg>
  );
}

/** Small inline logo lockup: mascot head + wordmark. */
export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      <svg viewBox="0 0 240 240" className="h-9 w-9 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <circle cx="120" cy="120" r="110" fill="#E8F3E9" />
        <circle cx="120" cy="128" r="52" fill="#438B62" />
        <ellipse cx="120" cy="146" rx="30" ry="18" fill="#FDF3DC" />
        <circle cx="120" cy="112" r="36" fill="#7CC69B" />
        <circle cx="108" cy="110" r="4.5" fill="#26352C" />
        <circle cx="132" cy="110" r="4.5" fill="#26352C" />
        <ellipse cx="99" cy="120" rx="5.5" ry="3.5" fill="#E99B80" opacity="0.55" />
        <ellipse cx="141" cy="120" rx="5.5" ry="3.5" fill="#E99B80" opacity="0.55" />
        <path d="M111 120 Q120 128 129 120" stroke="#26352C" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M94 86 Q120 72 146 86 L146 76 Q120 62 94 76 Z" fill="#26352C" />
        <path d="M120 46 L172 64 L120 82 L68 64 Z" fill="#26352C" />
        <circle cx="120" cy="64" r="3.4" fill="#F4C95D" />
        <path d="M120 64 Q152 68 158 84" stroke="#F4C95D" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <circle cx="159" cy="88" r="4" fill="#F4C95D" />
      </svg>
      {!compact && (
        <span className="font-heading text-lg font-bold tracking-tight text-charcoal">
          BLAJAR<span className="text-primary">.YOK</span>
        </span>
      )}
    </span>
  );
}
