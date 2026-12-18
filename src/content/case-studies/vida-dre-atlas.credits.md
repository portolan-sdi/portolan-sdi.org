# Sources and media credits

Checked on 2026-12-18.

## Media

- `public/img/case-studies/vida-dre-atlas-logo.svg` is the VIDA logo (black, with text, without ".place") from VIDA's brand guidelines. Copyright and trademark belong to VIDA.place GmbH, which approves its use in this study. The dataset license does not cover the logo.
- `public/img/case-studies/vida-dre-atlas-coverage.webp` (Figure 1) is the coverage map of slide 16 of VIDA's DRE Atlas talk, resized to 1600 px wide and converted to WebP. Settlement data by VIDA for ESMAP and IFC, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- `public/img/case-studies/vida-dre-atlas-map.png` (the card image only) is an unchanged copy of the [thumbnail of the collection](https://data.source.coop/vida/dre-atlas/1.0/settlements/thumbnail.png), linked from the [STAC collection](https://data.source.coop/vida/dre-atlas/1.0/settlements/collection.json). Settlement data by VIDA for ESMAP and IFC, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Basemap © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) © [OpenMapTiles](https://openmaptiles.org/), served by [OpenFreeMap](https://openfreemap.org/).
- `public/img/case-studies/vida-dre-atlas-minigrid.webp` (cropped to 3:2) and `public/img/case-studies/vida-dre-atlas-platform.webp` are screenshots of the [DRE Atlas platform](https://dre.energydata.info/) by VIDA, resized to 1600 px wide and converted to WebP. Settlement data by VIDA for ESMAP and IFC, CC BY 4.0. Imagery and basemap © [Mapbox](https://www.mapbox.com/about/maps/).
- Figure 4 embeds the [Portolan browser](https://browser.portolan-sdi.org/) with the [root catalog](https://data.source.coop/vida/dre-atlas/catalog.json). No browser code is vendored.

## Claims and sources

- Settlements, countries, attributes and limits: the [README of release 1.0](https://data.source.coop/vida/dre-atlas/1.0/settlements/README.md), `table:row_count` of the [collection](https://data.source.coop/vida/dre-atlas/1.0/settlements/collection.json), and the [technical documentation](https://dre.energydata.info/static/DRE-Atlas-Technical-Documentation.pdf).
- People without electricity: the [UN extended SDG report 2026, Goal 7](https://unstats.un.org/sdgs/report/2026/extended-report/Extended-Report-2026_Goal-7.pdf), from the Tracking SDG7 data: 563 million people in Sub-Saharan Africa in 2024, 86 percent of the 655 million worldwide.
- Buildings: the sum of `num_buildings` over the 1,958,783 settlements of the published GeoParquet files, 462,376,223.
- Mission 300: the [about page of the DRE Atlas platform](https://dre.energydata.info/about).
- Validation: rashid 0.5.2 (0 errors) and stac-node-validator 2.0.0 (60 of 60 documents valid), run by VIDA on 2026-12-17 on the live catalog, as for the [registry submission](https://github.com/portolan-sdi/portolan-registry/pull/426).
