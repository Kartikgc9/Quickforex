"use client";
import dynamic from "next/dynamic";

/** Client-only loader: three.js never runs on the server and loads after first paint. */
export const HeroFlow = dynamic(() => import("./hero-flow"), { ssr: false });
