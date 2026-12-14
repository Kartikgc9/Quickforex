"use client";
import dynamic from "next/dynamic";

/** Client-only loader: three.js never runs on the server and loads after first paint. */
export const HeroGlobe = dynamic(() => import("./hero-globe"), { ssr: false });
