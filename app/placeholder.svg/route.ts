const TILES = ["#E9E4DA", "#E2DDD3", "#ECE8DF", "#DDD8CD"];

const clamp = (value: number, fallback: number) =>
  Number.isFinite(value) && value >= 16 && value <= 4000 ? Math.round(value) : fallback;

const escapeXml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Neutral stand-in for product photography that has not been shot yet. */
export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const width = clamp(Number(searchParams.get("width")), 800);
  const height = clamp(Number(searchParams.get("height")), 1000);
  const query = (searchParams.get("query") ?? "").slice(0, 80);

  let hash = 0;
  for (const char of query) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  const fill = TILES[hash % TILES.length];

  const label = escapeXml(query);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label || "Placeholder image"}"><rect width="100%" height="100%" fill="${fill}"/><text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" font-family="Inter, Arial, sans-serif" font-size="${Math.round(width / 28)}" fill="#737373">${label}</text></svg>`;

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
