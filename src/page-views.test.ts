import { describe, expect, it, vi } from "vitest";
import { trackVisitorAndReadCount } from "./page-views";

describe("Page Views API integration", () => {
  it("tracks the site entry path, then reads its visitor total", async () => {
    const request = vi.fn<typeof fetch>()
      .mockResolvedValueOnce(new Response("{}", { status: 200 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ views: 1427 }), { status: 200 }));

    await expect(trackVisitorAndReadCount(request)).resolves.toBe(1427);

    expect(request).toHaveBeenCalledTimes(2);
    expect(request.mock.calls[0]?.[0]).toBe("https://page-views-api.ratneshc.com/api/v1/track?site=thorvaldboe.github.io&path=%2FTenfoldChess%2F");
    expect(request.mock.calls[1]?.[0]).toBe("https://page-views-api.ratneshc.com/api/v1/views?site=thorvaldboe.github.io&path=%2FTenfoldChess%2F");
    expect(request.mock.calls[0]?.[1]).toEqual({ cache: "no-store" });
  });

  it("does not fetch the total if tracking fails", async () => {
    const request = vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 503 }));

    await expect(trackVisitorAndReadCount(request)).rejects.toThrow("Visitor tracking failed.");
    expect(request).toHaveBeenCalledTimes(1);
  });

  it("rejects an invalid visitor total", async () => {
    const request = vi.fn<typeof fetch>()
      .mockResolvedValueOnce(new Response("{}", { status: 200 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ views: "many" }), { status: 200 }));

    await expect(trackVisitorAndReadCount(request)).rejects.toThrow("Visitor count response was invalid.");
  });
});
