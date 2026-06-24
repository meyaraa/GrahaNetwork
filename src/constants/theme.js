/** GrahaNet design tokens — navy + red only */

export const COLORS = {
  navy: "#050810",
  navyMid: "#081326",
  navyLight: "#0D1B33",
  navyElevated: "#10203A",
  red: "#E53935",
  redBright: "#FF4444",
  redDim: "rgba(229, 57, 53, 0.15)",
  redGlow: "rgba(229, 57, 53, 0.35)",
  text: "#F8FAFC",
  textMuted: "#94A3B8",
  border: "rgba(255, 255, 255, 0.08)",
  borderStrong: "rgba(255, 255, 255, 0.14)",
};

export const Z_INDEX = {
  base: 0,
  parallax: 1,
  content: 10,
  float: 20,
  nav: 50,
  overlay: 60,
  grain: 70,
};

export const EASING = {
  smooth: "cubic-bezier(0.16, 1, 0.3, 1)",
  spring: "cubic-bezier(0.32, 0.72, 0, 1)",
  outExpo: "cubic-bezier(0.19, 1, 0.22, 1)",
};

export const WA_NUMBER = "6285218252058";

export function buildWaUrl(message) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: "Layanan", href: "#layanan" },
  { label: "Paket", href: "#harga" },
  { label: "Cek Area", href: "#coverage" },
  { label: "Bantuan", href: "#bantuan" },
];
