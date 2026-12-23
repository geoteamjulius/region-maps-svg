// node tools/build.mjs <folder with the pages of https://geoteamjulius.github.io/maps/>  – writes svg/, svg-labeled/, csv/, json/, index.json and the table in README.md.
import fs from "node:fs"; import path from "node:path";
const root = path.resolve(import.meta.dirname, ".."), src = path.resolve(process.argv[2]), un = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
for (const d of ["svg", "svg-labeled", "csv", "json"]) { fs.rmSync(path.join(root, d), { recursive: true, force: true }); fs.mkdirSync(path.join(root, d)); }
const index = [];
for (const slug of fs.readdirSync(src).filter((d) => fs.statSync(path.join(src, d)).isDirectory()).sort()) {
    const read = (s) => fs.readFileSync(path.join(src, slug, `${slug}-map${s}`), "utf8"), write = (d, ext, s) => fs.writeFileSync(path.join(root, d, `${slug}.${ext}`), s), svg = read(".svg");
    write("svg", "svg", svg); write("svg-labeled", "svg", read("-labeled.svg")); write("csv", "csv", read(".csv"));
    const label = un(svg.match(/aria-label="Map: ([^"]+)"/)[1]), viewBox = svg.match(/viewBox="([^"]+)"/)[1];
    const locations = [...svg.matchAll(/<path ([^>]*)><title>([^<]*)<\/title><\/path>/g)].map((m) => ({ name: un(m[2]), id: m[1].match(/(?:^| )id="([^"]+)"/)[1], path: m[1].match(/(?:^| )d="([^"]+)"/)[1] }));
    write("json", "json", JSON.stringify({ label, viewBox, locations }));
    index.push({ slug, label, regions: locations.length });
}
fs.writeFileSync(path.join(root, "index.json"), `${JSON.stringify(index, null, 1)}\n`);
const url = "https://geoteamjulius.github.io/maps", rows = index.map((m) => `| [${m.label}](${url}/${m.slug}/) | ${m.regions} | [svg](svg/${m.slug}.svg) · [labeled](svg-labeled/${m.slug}.svg) · [json](json/${m.slug}.json) · [csv](csv/${m.slug}.csv) |`);
const f = path.join(root, "README.md"), readme = fs.readFileSync(f, "utf8");
fs.writeFileSync(f, readme.replace(/<!-- maps -->[\s\S]*<!-- \/maps -->/, () => `<!-- maps -->\n| Map | Regions | Files |\n|---|---|---|\n${rows.join("\n")}\n<!-- /maps -->`));
console.log("maps", index.length, "regions", index.reduce((a, m) => a + m.regions, 0));
