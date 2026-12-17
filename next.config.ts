import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function config(phase: string): NextConfig {
  // Preview pages are recognized only by `next dev`, never by a deploy build.
  return phase === PHASE_DEVELOPMENT_SERVER
    ? { pageExtensions: ["tsx", "ts", "jsx", "js", "local.tsx"] }
    : {};
}
