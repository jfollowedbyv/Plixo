// Mounts the Figma "Moving blobs" ShaderEffect (node 1468:1374) behind any
// element marked [data-shader-bg]. The plain CSS gradient underneath stays as
// the fallback when the browser lacks WebGPU or HTML-in-Canvas.
import { createRoot } from "react-dom/client";
import { ShaderEffect } from "@figma/expressive-components";
import {
  setup as setupCodeComponentId_01bf77d94add74e8222115e4eed761cb294d1f8e_8357,
  render as renderCodeComponentId_01bf77d94add74e8222115e4eed761cb294d1f8e_8357,
  manifest as manifestCodeComponentId_01bf77d94add74e8222115e4eed761cb294d1f8e_8357,
} from "./lib/custom-effects/CodeComponentId_01bf77d94add74e8222115e4eed761cb294d1f8e_8357";

const shaders = [
  {
    setup: setupCodeComponentId_01bf77d94add74e8222115e4eed761cb294d1f8e_8357,
    render: renderCodeComponentId_01bf77d94add74e8222115e4eed761cb294d1f8e_8357,
    params: {
      threshold: 60,
      strength: 100,
      chromaticAberration: 50,
      detail: 10,
      shadow: 20,
      mode: "Refraction",
      speed: 10,
      region: "Whole Area",
      softness: 0,
      scale: 100,
    },
    manifest: manifestCodeComponentId_01bf77d94add74e8222115e4eed761cb294d1f8e_8357,
  },
];

const supportsHtmlInCanvas =
  typeof HTMLCanvasElement !== "undefined" &&
  "requestPaint" in HTMLCanvasElement.prototype;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("gpu" in navigator && supportsHtmlInCanvas && !reduceMotion) {
  document.querySelectorAll("[data-shader-bg]").forEach((host) => {
    host.classList.add("is-shader-live");
    createRoot(host).render(
      <ShaderEffect className="shader-bg__effect" shaders={shaders}>
        <div className="shader-bg__gradient" />
      </ShaderEffect>,
    );
  });
}
