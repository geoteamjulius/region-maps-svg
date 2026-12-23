// node tools/test.mjs  – SVG, labeled SVG, JSON and CSV of every map hold the same regions.
import fs from "node:fs"; import path from "node:path";
const root = path.resolve(import.meta.dirname, ".."), read = (f) => fs.readFileSync(path.join(root, f), "utf8"), index = JSON.parse(read("index.json")), bad = [], key = (a) => JSON.stringify([...a].sort());
for (const { slug, regions } of index) {
    const map = JSON.parse(read(`json/${slug}.json`)), ids = map.locations.map((l) => l.id), want = key(ids), fail = (s) => bad.push(`${slug}: ${s}`);
    if (ids.length !== regions || new Set(ids).size !== regions) fail("count or repeated id");
    if (map.locations.some((l) => !l.name || !/^M[-\d. a-zA-Z]+z$/.test(l.path))) fail("empty name or odd path");
    for (const d of ["svg", "svg-labeled"]) if (key([...read(`${d}/${slug}.svg`).matchAll(/<path [^>]*?\bid="([^"]+)"/g)].map((m) => m[1])) !== want) fail(d);
    const csv = read(`csv/${slug}.csv`).replace(/^\ufeff/, "").trim().split("\r\n").slice(1).map((l) => l.split(",")[0]);
    if (key(slug === "us-states" ? csv.map((c) => c.replace(/^US-/, "")) : csv) !== want) fail("csv");
    if (!read("README.md").includes(`(json/${slug}.json)`)) fail("README");
}
for (const m of read("README.md").matchAll(/\]\(((?:svg|json|csv|index)[^)]*)\)/g)) if (!fs.existsSync(path.join(root, m[1]))) bad.push(`dead link ${m[1]}`);
console.log(`maps ${index.length}, problems ${bad.length}\n${bad.join("\n")}`); process.exitCode = bad.length ? 1 : 0;
