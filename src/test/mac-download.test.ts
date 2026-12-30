import { describe, expect, it, vi } from "vitest";

vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (options: unknown) => ({ options }),
}));

import { Route } from "@/routes/api/public/mac-download";
import asset from "../../assets/Eclipse_Launcher_1.0.108_mac-arm64.zip.asset.json";

const handlers = (Route.options as unknown as {
  server: { handlers: { GET: () => Response; HEAD: () => Response } };
}).server.handlers;

describe("Stały link Mac ARM64", () => {
  it("przekierowuje na plik 1.0.108 bez utrwalania przekierowania w pamięci podręcznej", () => {
    const response = handlers.GET();
    expect(response.status).toBe(302);
    expect(response.headers.get("Location")).toBe(asset.url);
    expect(response.headers.get("Location")).toContain("Eclipse_Launcher_1.0.108_mac-arm64.zip");
    expect(response.headers.get("Cache-Control")).toBe("no-store");
  });

  it("sprawdzenie HEAD wskazuje ten sam plik bez pobierania treści", () => {
    const response = handlers.HEAD();
    expect(response.status).toBe(302);
    expect(response.headers.get("Location")).toBe(handlers.GET().headers.get("Location"));
    expect(response.body).toBeNull();
  });
});