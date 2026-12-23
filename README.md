# SVG maps of 55 countries, with ISO codes

A world map and maps of states, provinces, regions or counties in 55 countries. Every region is its own `<path>` with its ISO 3166-2 code as the `id` and its name as the `<title>`. (US states use the postal code, `TX`; only their CSV file has the full ISO code, `US-TX`.) Public domain, no credit needed.

![US states with labels](svg-labeled/us-states.svg)

## Use it

Straight from a CDN:

```html
<img src="https://cdn.jsdelivr.net/gh/geoteamjulius/region-maps-svg@v1.0.0/svg-labeled/us-states.svg" alt="US states">
```

Color regions with your own data:

```html
<div id="map"></div>
<script type="module">
const sales = { "DE-BY": "#1b64be", "DE-BE": "#8fc1f3" };
const url = "https://cdn.jsdelivr.net/gh/geoteamjulius/region-maps-svg@v1.0.0/svg/germany-states.svg";
document.querySelector("#map").innerHTML = await (await fetch(url)).text();
for (const [id, color] of Object.entries(sales)) document.getElementById(id).setAttribute("fill", color);
</script>
```

The files in `json/` have the shape `{ label, viewBox, locations: [{ id, name, path }] }`, the same fields as the `@svg-maps` packages, so components made for those can read them. [`index.json`](index.json) lists all maps.

No code: the [clickable map generator](https://geoteamjulius.github.io/clickable-map/) turns any of these maps into HTML where each region links to a page. PNG files are on the [map pages](https://geoteamjulius.github.io/maps/).

## Maps

<!-- maps -->
| Map | Regions | Files |
|---|---|---|
| [Argentina – provinces](https://geoteamjulius.github.io/maps/argentina-provinces/) | 24 | [svg](svg/argentina-provinces.svg) · [labeled](svg-labeled/argentina-provinces.svg) · [json](json/argentina-provinces.json) · [csv](csv/argentina-provinces.csv) |
| [Armenia – provinces](https://geoteamjulius.github.io/maps/armenia-provinces/) | 11 | [svg](svg/armenia-provinces.svg) · [labeled](svg-labeled/armenia-provinces.svg) · [json](json/armenia-provinces.json) · [csv](csv/armenia-provinces.csv) |
| [Australia – states](https://geoteamjulius.github.io/maps/australia-states/) | 8 | [svg](svg/australia-states.svg) · [labeled](svg-labeled/australia-states.svg) · [json](json/australia-states.json) · [csv](csv/australia-states.csv) |
| [Austria – states](https://geoteamjulius.github.io/maps/austria-states/) | 9 | [svg](svg/austria-states.svg) · [labeled](svg-labeled/austria-states.svg) · [json](json/austria-states.json) · [csv](csv/austria-states.csv) |
| [Belgium – provinces](https://geoteamjulius.github.io/maps/belgium-provinces/) | 11 | [svg](svg/belgium-provinces.svg) · [labeled](svg-labeled/belgium-provinces.svg) · [json](json/belgium-provinces.json) · [csv](csv/belgium-provinces.csv) |
| [Brazil – states](https://geoteamjulius.github.io/maps/brazil-states/) | 27 | [svg](svg/brazil-states.svg) · [labeled](svg-labeled/brazil-states.svg) · [json](json/brazil-states.json) · [csv](csv/brazil-states.csv) |
| [Bulgaria – provinces](https://geoteamjulius.github.io/maps/bulgaria-provinces/) | 28 | [svg](svg/bulgaria-provinces.svg) · [labeled](svg-labeled/bulgaria-provinces.svg) · [json](json/bulgaria-provinces.json) · [csv](csv/bulgaria-provinces.csv) |
| [Canada – provinces](https://geoteamjulius.github.io/maps/canada-provinces/) | 13 | [svg](svg/canada-provinces.svg) · [labeled](svg-labeled/canada-provinces.svg) · [json](json/canada-provinces.json) · [csv](csv/canada-provinces.csv) |
| [Chile – regions](https://geoteamjulius.github.io/maps/chile-regions/) | 16 | [svg](svg/chile-regions.svg) · [labeled](svg-labeled/chile-regions.svg) · [json](json/chile-regions.json) · [csv](csv/chile-regions.csv) |
| [Colombia – departments](https://geoteamjulius.github.io/maps/colombia-departments/) | 32 | [svg](svg/colombia-departments.svg) · [labeled](svg-labeled/colombia-departments.svg) · [json](json/colombia-departments.json) · [csv](csv/colombia-departments.csv) |
| [Costa Rica – provinces](https://geoteamjulius.github.io/maps/costa-rica-provinces/) | 7 | [svg](svg/costa-rica-provinces.svg) · [labeled](svg-labeled/costa-rica-provinces.svg) · [json](json/costa-rica-provinces.json) · [csv](csv/costa-rica-provinces.csv) |
| [Czechia – regions](https://geoteamjulius.github.io/maps/czechia-regions/) | 14 | [svg](svg/czechia-regions.svg) · [labeled](svg-labeled/czechia-regions.svg) · [json](json/czechia-regions.json) · [csv](csv/czechia-regions.csv) |
| [Denmark – regions](https://geoteamjulius.github.io/maps/denmark-regions/) | 5 | [svg](svg/denmark-regions.svg) · [labeled](svg-labeled/denmark-regions.svg) · [json](json/denmark-regions.json) · [csv](csv/denmark-regions.csv) |
| [Dominican Republic – provinces](https://geoteamjulius.github.io/maps/dominican-republic-provinces/) | 32 | [svg](svg/dominican-republic-provinces.svg) · [labeled](svg-labeled/dominican-republic-provinces.svg) · [json](json/dominican-republic-provinces.json) · [csv](csv/dominican-republic-provinces.csv) |
| [Ecuador – provinces](https://geoteamjulius.github.io/maps/ecuador-provinces/) | 23 | [svg](svg/ecuador-provinces.svg) · [labeled](svg-labeled/ecuador-provinces.svg) · [json](json/ecuador-provinces.json) · [csv](csv/ecuador-provinces.csv) |
| [Egypt – governorates](https://geoteamjulius.github.io/maps/egypt-governorates/) | 27 | [svg](svg/egypt-governorates.svg) · [labeled](svg-labeled/egypt-governorates.svg) · [json](json/egypt-governorates.json) · [csv](csv/egypt-governorates.csv) |
| [Estonia – counties](https://geoteamjulius.github.io/maps/estonia-counties/) | 15 | [svg](svg/estonia-counties.svg) · [labeled](svg-labeled/estonia-counties.svg) · [json](json/estonia-counties.json) · [csv](csv/estonia-counties.csv) |
| [Finland – regions](https://geoteamjulius.github.io/maps/finland-regions/) | 18 | [svg](svg/finland-regions.svg) · [labeled](svg-labeled/finland-regions.svg) · [json](json/finland-regions.json) · [csv](csv/finland-regions.csv) |
| [France – departments](https://geoteamjulius.github.io/maps/france-departments/) | 96 | [svg](svg/france-departments.svg) · [labeled](svg-labeled/france-departments.svg) · [json](json/france-departments.json) · [csv](csv/france-departments.csv) |
| [Georgia – regions](https://geoteamjulius.github.io/maps/georgia-regions/) | 12 | [svg](svg/georgia-regions.svg) · [labeled](svg-labeled/georgia-regions.svg) · [json](json/georgia-regions.json) · [csv](csv/georgia-regions.csv) |
| [Germany – states](https://geoteamjulius.github.io/maps/germany-states/) | 16 | [svg](svg/germany-states.svg) · [labeled](svg-labeled/germany-states.svg) · [json](json/germany-states.json) · [csv](csv/germany-states.csv) |
| [Greece – regions](https://geoteamjulius.github.io/maps/greece-regions/) | 14 | [svg](svg/greece-regions.svg) · [labeled](svg-labeled/greece-regions.svg) · [json](json/greece-regions.json) · [csv](csv/greece-regions.csv) |
| [Guatemala – departments](https://geoteamjulius.github.io/maps/guatemala-departments/) | 22 | [svg](svg/guatemala-departments.svg) · [labeled](svg-labeled/guatemala-departments.svg) · [json](json/guatemala-departments.json) · [csv](csv/guatemala-departments.csv) |
| [India – states](https://geoteamjulius.github.io/maps/india-states/) | 36 | [svg](svg/india-states.svg) · [labeled](svg-labeled/india-states.svg) · [json](json/india-states.json) · [csv](csv/india-states.csv) |
| [Ireland – counties](https://geoteamjulius.github.io/maps/ireland-counties/) | 26 | [svg](svg/ireland-counties.svg) · [labeled](svg-labeled/ireland-counties.svg) · [json](json/ireland-counties.json) · [csv](csv/ireland-counties.csv) |
| [Italy – provinces](https://geoteamjulius.github.io/maps/italy-provinces/) | 110 | [svg](svg/italy-provinces.svg) · [labeled](svg-labeled/italy-provinces.svg) · [json](json/italy-provinces.json) · [csv](csv/italy-provinces.csv) |
| [Japan – prefectures](https://geoteamjulius.github.io/maps/japan-prefectures/) | 47 | [svg](svg/japan-prefectures.svg) · [labeled](svg-labeled/japan-prefectures.svg) · [json](json/japan-prefectures.json) · [csv](csv/japan-prefectures.csv) |
| [Jordan – governorates](https://geoteamjulius.github.io/maps/jordan-governorates/) | 12 | [svg](svg/jordan-governorates.svg) · [labeled](svg-labeled/jordan-governorates.svg) · [json](json/jordan-governorates.json) · [csv](csv/jordan-governorates.csv) |
| [Lithuania – counties](https://geoteamjulius.github.io/maps/lithuania-counties/) | 10 | [svg](svg/lithuania-counties.svg) · [labeled](svg-labeled/lithuania-counties.svg) · [json](json/lithuania-counties.json) · [csv](csv/lithuania-counties.csv) |
| [Malaysia – states](https://geoteamjulius.github.io/maps/malaysia-states/) | 16 | [svg](svg/malaysia-states.svg) · [labeled](svg-labeled/malaysia-states.svg) · [json](json/malaysia-states.json) · [csv](csv/malaysia-states.csv) |
| [Mexico – states](https://geoteamjulius.github.io/maps/mexico-states/) | 32 | [svg](svg/mexico-states.svg) · [labeled](svg-labeled/mexico-states.svg) · [json](json/mexico-states.json) · [csv](csv/mexico-states.csv) |
| [Netherlands – provinces](https://geoteamjulius.github.io/maps/netherlands-provinces/) | 12 | [svg](svg/netherlands-provinces.svg) · [labeled](svg-labeled/netherlands-provinces.svg) · [json](json/netherlands-provinces.json) · [csv](csv/netherlands-provinces.csv) |
| [New Zealand – regions](https://geoteamjulius.github.io/maps/new-zealand-regions/) | 16 | [svg](svg/new-zealand-regions.svg) · [labeled](svg-labeled/new-zealand-regions.svg) · [json](json/new-zealand-regions.json) · [csv](csv/new-zealand-regions.csv) |
| [Nigeria – states](https://geoteamjulius.github.io/maps/nigeria-states/) | 37 | [svg](svg/nigeria-states.svg) · [labeled](svg-labeled/nigeria-states.svg) · [json](json/nigeria-states.json) · [csv](csv/nigeria-states.csv) |
| [Norway – counties](https://geoteamjulius.github.io/maps/norway-counties/) | 11 | [svg](svg/norway-counties.svg) · [labeled](svg-labeled/norway-counties.svg) · [json](json/norway-counties.json) · [csv](csv/norway-counties.csv) |
| [Peru – departments](https://geoteamjulius.github.io/maps/peru-departments/) | 26 | [svg](svg/peru-departments.svg) · [labeled](svg-labeled/peru-departments.svg) · [json](json/peru-departments.json) · [csv](csv/peru-departments.csv) |
| [Philippines – provinces](https://geoteamjulius.github.io/maps/philippines-provinces/) | 80 | [svg](svg/philippines-provinces.svg) · [labeled](svg-labeled/philippines-provinces.svg) · [json](json/philippines-provinces.json) · [csv](csv/philippines-provinces.csv) |
| [Poland – voivodeships](https://geoteamjulius.github.io/maps/poland-voivodeships/) | 16 | [svg](svg/poland-voivodeships.svg) · [labeled](svg-labeled/poland-voivodeships.svg) · [json](json/poland-voivodeships.json) · [csv](csv/poland-voivodeships.csv) |
| [Portugal – districts](https://geoteamjulius.github.io/maps/portugal-districts/) | 20 | [svg](svg/portugal-districts.svg) · [labeled](svg-labeled/portugal-districts.svg) · [json](json/portugal-districts.json) · [csv](csv/portugal-districts.csv) |
| [Romania – counties](https://geoteamjulius.github.io/maps/romania-counties/) | 42 | [svg](svg/romania-counties.svg) · [labeled](svg-labeled/romania-counties.svg) · [json](json/romania-counties.json) · [csv](csv/romania-counties.csv) |
| [Saudi Arabia – regions](https://geoteamjulius.github.io/maps/saudi-arabia-regions/) | 13 | [svg](svg/saudi-arabia-regions.svg) · [labeled](svg-labeled/saudi-arabia-regions.svg) · [json](json/saudi-arabia-regions.json) · [csv](csv/saudi-arabia-regions.csv) |
| [Slovakia – regions](https://geoteamjulius.github.io/maps/slovakia-regions/) | 8 | [svg](svg/slovakia-regions.svg) · [labeled](svg-labeled/slovakia-regions.svg) · [json](json/slovakia-regions.json) · [csv](csv/slovakia-regions.csv) |
| [South Africa – provinces](https://geoteamjulius.github.io/maps/south-africa-provinces/) | 9 | [svg](svg/south-africa-provinces.svg) · [labeled](svg-labeled/south-africa-provinces.svg) · [json](json/south-africa-provinces.json) · [csv](csv/south-africa-provinces.csv) |
| [South Korea – provinces](https://geoteamjulius.github.io/maps/south-korea-provinces/) | 17 | [svg](svg/south-korea-provinces.svg) · [labeled](svg-labeled/south-korea-provinces.svg) · [json](json/south-korea-provinces.json) · [csv](csv/south-korea-provinces.csv) |
| [Spain – provinces](https://geoteamjulius.github.io/maps/spain-provinces/) | 52 | [svg](svg/spain-provinces.svg) · [labeled](svg-labeled/spain-provinces.svg) · [json](json/spain-provinces.json) · [csv](csv/spain-provinces.csv) |
| [Sweden – counties](https://geoteamjulius.github.io/maps/sweden-counties/) | 21 | [svg](svg/sweden-counties.svg) · [labeled](svg-labeled/sweden-counties.svg) · [json](json/sweden-counties.json) · [csv](csv/sweden-counties.csv) |
| [Switzerland – cantons](https://geoteamjulius.github.io/maps/switzerland-cantons/) | 26 | [svg](svg/switzerland-cantons.svg) · [labeled](svg-labeled/switzerland-cantons.svg) · [json](json/switzerland-cantons.json) · [csv](csv/switzerland-cantons.csv) |
| [Thailand – provinces](https://geoteamjulius.github.io/maps/thailand-provinces/) | 77 | [svg](svg/thailand-provinces.svg) · [labeled](svg-labeled/thailand-provinces.svg) · [json](json/thailand-provinces.json) · [csv](csv/thailand-provinces.csv) |
| [Turkey – provinces](https://geoteamjulius.github.io/maps/turkey-provinces/) | 81 | [svg](svg/turkey-provinces.svg) · [labeled](svg-labeled/turkey-provinces.svg) · [json](json/turkey-provinces.json) · [csv](csv/turkey-provinces.csv) |
| [United Arab Emirates – emirates](https://geoteamjulius.github.io/maps/uae-emirates/) | 7 | [svg](svg/uae-emirates.svg) · [labeled](svg-labeled/uae-emirates.svg) · [json](json/uae-emirates.json) · [csv](csv/uae-emirates.csv) |
| [Ukraine – regions](https://geoteamjulius.github.io/maps/ukraine-regions/) | 27 | [svg](svg/ukraine-regions.svg) · [labeled](svg-labeled/ukraine-regions.svg) · [json](json/ukraine-regions.json) · [csv](csv/ukraine-regions.csv) |
| [Uruguay – departments](https://geoteamjulius.github.io/maps/uruguay-departments/) | 19 | [svg](svg/uruguay-departments.svg) · [labeled](svg-labeled/uruguay-departments.svg) · [json](json/uruguay-departments.json) · [csv](csv/uruguay-departments.csv) |
| [United States – states](https://geoteamjulius.github.io/maps/us-states/) | 51 | [svg](svg/us-states.svg) · [labeled](svg-labeled/us-states.svg) · [json](json/us-states.json) · [csv](csv/us-states.csv) |
| [Uzbekistan – regions](https://geoteamjulius.github.io/maps/uzbekistan-regions/) | 14 | [svg](svg/uzbekistan-regions.svg) · [labeled](svg-labeled/uzbekistan-regions.svg) · [json](json/uzbekistan-regions.json) · [csv](csv/uzbekistan-regions.csv) |
| [Vietnam – provinces](https://geoteamjulius.github.io/maps/vietnam-provinces/) | 34 | [svg](svg/vietnam-provinces.svg) · [labeled](svg-labeled/vietnam-provinces.svg) · [json](json/vietnam-provinces.json) · [csv](csv/vietnam-provinces.csv) |
| [World – countries](https://geoteamjulius.github.io/maps/world-countries/) | 236 | [svg](svg/world-countries.svg) · [labeled](svg-labeled/world-countries.svg) · [json](json/world-countries.json) · [csv](csv/world-countries.csv) |
<!-- /maps -->

## Good to know

- Borders are simplified for illustration, not for measuring, and are not a statement about disputed areas.
- US states come from the US Census Bureau, everything else from [Natural Earth](https://www.naturalearthdata.com/). Names and codes were checked against ISO 3166-2 and corrected where Natural Earth is out of date.
- Norway shows the 11 counties of 2020–2023, and Sardinia its eight provinces of 2005–2016.
- Six ids are not current ISO codes: `IT-CI`, `IT-OG`, `IT-OT` and `IT-VS` in Sardinia, `PH-MAG` (Maguindanao, split in 2022) and `XK` (Kosovo, a user-assigned code).
- Not drawn separately in the Philippines: Dinagat Islands and Davao Occidental. Missing: Åland, Galápagos, San Andrés and the French overseas departments, and on the world map Antarctica, Gibraltar, Svalbard and a few small territories.
- Found a mistake? Open an issue.

`node tools/test.mjs` checks that all files of a map agree. Written with the help of AI by [MB Geoteam](https://geoteamjulius.github.io/).

## License

[CC0 1.0](LICENSE): free for any use, also commercial.
