const PAGE_VIEWS_API = "https://page-views-api.ratneshc.com/api/v1";
const SITE = "thorvaldboe.github.io";
const PATH = "/TenfoldChess/";

type ViewResponse = { readonly views?: unknown };

export async function trackVisitorAndReadCount(request: typeof fetch = fetch): Promise<number> {
  const parameters = new URLSearchParams({ site: SITE, path: PATH });
  const trackResponse = await request(`${PAGE_VIEWS_API}/track?${parameters}`, { cache: "no-store" });
  if (!trackResponse.ok) throw new Error("Visitor tracking failed.");

  const viewsResponse = await request(`${PAGE_VIEWS_API}/views?${parameters}`, { cache: "no-store" });
  if (!viewsResponse.ok) throw new Error("Visitor count could not be loaded.");

  const result: ViewResponse = await viewsResponse.json() as ViewResponse;
  if (typeof result.views !== "number" || !Number.isSafeInteger(result.views) || result.views < 0) {
    throw new Error("Visitor count response was invalid.");
  }
  return result.views;
}
