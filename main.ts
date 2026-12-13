// Lantern Maze - entry point.
// The game itself is a self-contained single-file HTML game in index.html
// (no build step, no external assets, no network calls). Open index.html
// in any browser to play. This entry simply serves that file when run
// with a TypeScript-capable runtime (e.g. Deno: `deno run --allow-read --allow-net main.ts`).

const html = await Deno.readTextFile(new URL("./index.html", import.meta.url));

Deno.serve({ port: 8000 }, () =>
  new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } })
);

console.log("Lantern Maze running at http://localhost:8000");
