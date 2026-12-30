import { createFileRoute } from "@tanstack/react-router";
import macAsset from "../../../../assets/Eclipse_Launcher_1.0.108_mac-arm64.zip.asset.json";

// Keep this route stable; replace only the asset import for future Mac releases.
function downloadRedirect() {
  return new Response(null, {
    status: 302,
    headers: {
      Location: macAsset.url,
      "Cache-Control": "no-store",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
    },
  });
}

export const Route = createFileRoute("/api/public/mac-download")({
  server: {
    handlers: {
      GET: downloadRedirect,
      HEAD: downloadRedirect,
      OPTIONS: () => new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
          "Cache-Control": "no-store",
        },
      }),
    },
  },
});