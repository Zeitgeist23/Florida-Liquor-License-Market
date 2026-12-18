// Restrict this broker preview to the headshot published on Green & Co.'s own profile.
export const dynamic = "force-dynamic";

export async function GET() {
  const base = "https://greenandco.biz/wp-content/uploads/2026/11/Richard-Headshot-11.02.26";
  for (const size of ["-768x512", "-300x200", ""]) {
    try {
      const response = await fetch(base + size + ".jpeg", {
        headers: { Accept: "image/jpeg,image/webp", Referer: "https://greenandco.biz/richard-green-business-broker/" },
        signal: AbortSignal.timeout(4000),
        cache: "no-store",
      });
      const type = response.headers.get("content-type")?.split(";")[0];
      if (!response.ok || !type || !["image/jpeg", "image/webp", "image/png"].includes(type)) continue;
      const data = await response.arrayBuffer();
      if (data.byteLength < 512 || data.byteLength > 4000000) continue;
      return new Response(data, { headers: {
        "Content-Type": type, "X-Content-Type-Options": "nosniff",
        "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
        "X-Robots-Tag": "noindex",
      }});
    } catch { /* Try the next published resolution. */ }
  }
  return Response.redirect(base + "-300x200.jpeg", 302);
}
