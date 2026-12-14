**PRISM's AN precipitation is a grid interpolated from roughly 40 outside station networks, using PRISM's own 30-year normals as the first guess. From 2002 onward, NOAA radar is blended in east of the Rockies. Daily grids start 1 January 1981 and monthly grids January 1895, both at 800 m and 4 km.** The PRISM Group makes it inside NACSE (Northwest Alliance for Computational Science and Engineering), in Oregon State University's (OSU's) College of Engineering, and serves it from OSU itself: FTP, a data directory and a web service at services.nacse.org. That OSU copy is the only current, complete copy and in practice the copy of record. Copies elsewhere are partial: Google Earth Engine keeps a current copy at 4 km only, and NSF NCAR's GDEX holds a static "convenience copy" of the daily grids only, at both resolutions, ending 31 December 2024. Overall confidence: high on inputs and method (the producer's own February 2026 document), moderate on hosts and organizations.

## Hosts

| Host | Kind | Own copy? | Run by | Current? | Daily / monthly, resolution |
|---|---|---|---|---|---|
| prism.oregonstate.edu (FTP), data.prism.oregonstate.edu | producer's own data site | yes (the data directory is a browser view of the FTP server) | PRISM Group / NACSE, OSU | yes: the 2026 folder for 800 m daily ppt was modified 2026-12-02 | both; 800 m and 4 km |
| services.nacse.org (web service) | producer's own delivery service | not stated | NACSE / PRISM Group | yes ("to present") | both: daily from 19810101, monthly from 189501; 800 m and 4 km (LT only 800 m monthly) |
| GDEX d382413, DOI 10.5065/MHPX-GW20 | shared archive holding a "convenience copy" | yes, NetCDF, about 10.28 TB; files archived 2026-05-17 | NSF NCAR (Boulder) | no: static, 1981 to 2024-12-31 | **daily only**: ppt yearly files at 2.5′ (4 km) and monthly files at 30″ (800 m), each holding daily grids for 1981–2024; no monthly series from 1895 seen |
| Google Earth Engine, OREGONSTATE/PRISM/ANd and ANm | copy of the producer's data on a cloud platform | yes | Google | yes: ANd to 2026-11-28, ANm to 2026-10-01 | both; **4 km only** (4638.3 m pixels) |
| awesome-gee-community-catalog (Earth Engine asset `projects/sat-io/open-datasets/OREGONSTATE/PRISM_800_DAILY`) | community copy of the producer's data | yes | community curator, not Google or OSU | not found (page dated 2025-06-16) | daily, 800 m (low confidence) |
| USDA | none found | n/a | n/a | n/a | no USDA copy of the time series found |

*Sources by row:* OSU rows: [PRISM downloads page](https://prism.oregonstate.edu/downloads/), [800 m ppt daily directory](https://data.prism.oregonstate.edu/time_series/us/an/800m/ppt/daily/), [web-service PDF](https://prism.oregonstate.edu/documents/PRISM_downloads_web_service.pdf), [FTP readme](https://data.prism.oregonstate.edu/readme.txt). GDEX: [landing page](https://gdex.ucar.edu/datasets/d382413/), [NCAR catalog record](https://data.ucar.edu/dataset/parameter-elevation-regressions-on-independent-slopes-model-prism-grids), [DataCite record](https://api.datacite.org/dois/10.5065/MHPX-GW20). Earth Engine: [ANd](https://developers.google.com/earth-engine/datasets/catalog/OREGONSTATE_PRISM_ANd), [AN81d (deprecated)](https://developers.google.com/earth-engine/datasets/catalog/OREGONSTATE_PRISM_AN81d).

- **The DOI belongs to GDEX's copy, not to OSU's dataset (both; moderate).** NSF NCAR published DOI 10.5065/MHPX-GW20 on 2026-04-28. It names NACSE/OSU as author and covers 4 km and 800 m grids from 1980-12-31 to 2024-12-31 under a CC BY 4.0 licence. Its DataCite record links to no other identifier. PRISM's own terms ask users to cite the group's name, its URL and the access date, not a DOI ([PRISM terms](https://prism.oregonstate.edu/terms/)). No OSU DOI was found. **GDEX holds daily grids only (high).** Its ppt folder has yearly `prism_ppt_us_25m_YYYY.nc` files (365 time steps on a 621 × 1405 grid) and monthly `prism_ppt_us_30s_YYYYMM.nc` files (for example, 31 time steps on 3105 × 7025) for 1981–2024 ([GDEX file list](https://gdex.ucar.edu/datasets/d382413/filelist/); OPeNDAP headers for the [4 km](https://tds.gdex.ucar.edu/thredds/dodsC/files/d382413/ppt/prism_ppt_us_25m_1981.nc.dds) and [800 m](https://tds.gdex.ucar.edu/thredds/dodsC/files/d382413/ppt/prism_ppt_us_30s_198101.nc.dds) files). Reading 25m and 30s as 4 km and 800 m is an inference from PRISM's file naming. No page says who made the copy or whether it will be refreshed.
- **Is access free? (both; high).** "After many years of making PRISM 4km data available to the public", PRISM made its 800 m time series free on 27 March 2025, through FTP and the web service, as COG files ([PRISM notice, 2025](https://prism.oregonstate.edu/notices/notice_20250327.php); [What's new](https://prism.oregonstate.edu/whatsnew/)). PRISM's own FAQ says the same ("As of March 2025, we also made the PRISM 800m data available for free"), but the same answer keeps an older sentence about 800 m being for a fee ([PRISM FAQ](https://prism.oregonstate.edu/faq/)). NACSE's undated PRISM page also still says large datasets carry a fee ([NACSE](https://www.nacse.org/prism/)). The dated notice is the one relied on here. The old FTP layout (4 km only, BIL format) was due to be retired on 30 September 2025.
- **The copy of record (moderate).** No source names one. OSU holds the only current 800 m copy, and the only copy whose last six months are still being revised. GDEX calls its own holding a convenience copy.

## Inputs (what goes in)

- **What kind of dataset it is (both; high).** AN, for "all networks", uses all the relevant station networks and data sources PRISM ingests. It aims for the best estimate at the cost of consistency over time. It is made by climatologically aided interpolation (CAI): the 1981–2010 normals serve as predictor grids through 2020, and the 1991–2020 normals since 2021 (their M4 version since January 2023) ([PRISM datasets document, Feb 2026](https://www.prism.oregonstate.edu/documents/PRISM_datasets.pdf), pp. 2, 7–13).
- **Stations (both; high).** The stations come from "nearly 40 different sources": local, state, regional and national networks, plus Canadian and Mexican border areas. Roughly 15,000–20,000 precipitation stations are used each day after screening. The largest network is CoCoRaHS volunteers (over 10,000 reports a day), then NWS COOP (about 4,000, through NCEI's GHCN-D). Others include NRCS SNOTEL, the NWS HYD feed (HADS, ALERT) and state networks. "All in all, volunteer observations typically account" for over 75% of PRISM's precipitation data ([Daly et al. 2021](https://prism.oregonstate.edu/pubs/link/2021_daly-etal_jtech.pdf)). NACSE puts it as stations "managed by over 50 different public and private groups" ([NACSE](https://www.nacse.org/prism/)). PRISM's overview gives a different figure, "over 25,000 precipitation and temperature stations" collected each day ([PRISM overview](https://prism.oregonstate.edu/overview/)). The two counts measure different things (stations collected, both elements, against precipitation stations used), so they don't conflict. PRISM takes in CoCoRaHS reports daily ([PRISM participate](https://prism.oregonstate.edu/participate/)).
- **Radar (daily from 2002, east of the Rockies; monthly there by summing the dailies; high).** The radar grid blended in is the NWS AHPS Stage IV 4 km product, downscaled to 800 m. Stage II unbiased set the 0–1 radar weight until July 2020, when NCEP's 24-hour radar-only MRMS product replaced it. PRISM has archived MRMS since late 2014. The West uses no radar, and 1981–2001 uses none anywhere ([datasets document](https://www.prism.oregonstate.edu/documents/PRISM_datasets.pdf), p. 12; [Daly et al. 2021](https://prism.oregonstate.edu/pubs/link/2021_daly-etal_jtech.pdf)).
- **Normals and elevation (context; moderate).** The 1991–2020 normals were mapped from about 26,600 precipitation stations, using a digital elevation model (DEM) as the predictor. The current DEM isn't named. For the 1971–2000 normals, PRISM used a 30-arcsec DEM derived from the USGS National Elevation Dataset ([Daly et al. 2008](https://prism.oregonstate.edu/pubs/link/2008_daly-etal_ijoc.pdf)).

## Method

- **East and west (both; high).** In the West (Rockies westward), precipitation is mapped by CAI for all years. In the central and eastern US it is CAI for 1981–2001 and CAI plus radar from 2002. Each pixel's radar weight comes from a "besting" comparison of how well the normals and the radar each predict the station values.
- **How daily and monthly agree (both; high).** Since version M3/D2 (July 2015), daily and monthly grids are made equal at the end of each month. In western mountains, the daily grids are scaled by a constant percentage to match the monthly CAI grid, and wet days may be added. Elsewhere, the monthly grid is set to the sum of the dailies. Monthly grids before 1981 are still version M2 (CAI only, not reconciled with dailies).
- **PRISM day (daily; high).** A PRISM day runs 1200–1200 UTC (7–7 AM EST), the same as the AHPS hydrologic day, and is labelled by the day it ends. Off-time COOP reports (25–30% of COOP observations in 2021) and multi-day totals are split into daily values by an in-house algorithm. Those station values are computed, not measured.
- **Revisions and schedule (both; high).** Each grid is remade within a six-month window: daily grids 8 times and monthly grids 7 times, after which they are treated as stable. A first daily grid comes about 24 hours after the PRISM day ends, a second after five days, and the rest at the monthly updates around the 15th. A first monthly grid comes on the 1st of the next month ([update schedule, 2015](https://prism.oregonstate.edu/documents/PRISM_update_schedule.pdf); [web-service PDF](https://prism.oregonstate.edu/documents/PRISM_downloads_web_service.pdf); [Earth Engine ANd](https://developers.google.com/earth-engine/datasets/catalog/OREGONSTATE_PRISM_ANd)). The schedule document dates from 2015, and no release clock time was found.
- **How the other products differ.** LT81m (monthly, from 1895) uses only networks with stations of 20 years or more, has no radar and comes only at 800 m. The normals are 30-year averages mapped with the DEM as predictor. The FTP site now has region folders for Hawaii, Alaska and Puerto Rico as well as the contiguous US.

## Organizations

- **PRISM Group and NACSE are one unit (both; high).** "The PRISM Group … is part of" NACSE, which is housed in OSU's College of Engineering ([PRISM overview](https://prism.oregonstate.edu/overview/); [WERA slides, 2020](https://media.cocorahs.org/docs/PRISMWERA20.pdf)). NACSE holds the site's copyright and its domains (services.nacse.org, the nacse.org contact address). Its page says "Our team then applies high-performance computing" ([NACSE](https://www.nacse.org/prism/)). **No source divides the work between the two.** The group's director is also NACSE's Chief Scientist ([OSU directory](https://engineering.oregonstate.edu/about/directory/christopher-daly)).
- **Sponsors (both; moderate).** The site footer says "supported by the USDA Risk Management Agency" ([PRISM home](https://prism.oregonstate.edu/)). The 2020 slides list federal sponsors in DOE, DOD, DOC, DOI, USDA, NSF and EPA. No USDA document naming PRISM as a funded product was found.
- **Computing (both; moderate).** A July 2026 OSU story says "To rerun the entire historical record with our current resources can take weeks or months." The group is preparing to run on OSU's new NVIDIA supercomputer ([OSU Engineering, 2026](https://engineering.oregonstate.edu/all-stories/prism-group-eyes-first-major-test-osus-new-nvidia-supercomputer)). Who owns the production servers isn't stated.
- **Other organizations.** NOAA/NWS supplies the radar products (AHPS and NCEP's MRMS) and COOP data through NCEI. Other agencies and volunteer networks supply stations. Google and NSF NCAR host their own copies. Neither processes the grids.

## The four statements

| Statement | Verdict | Evidence |
|---|---|---|
| RRS-1 "two or more geographically independent copies" (strength) | **Partly supports.** For 4 km: OSU plus a current Google copy, daily and monthly (GDEX adds daily up to 2024). For 800 m daily: GDEX up to 2024-12-31 and a community Earth Engine copy whose date range wasn't found. For 800 m monthly: no copy outside OSU was found. No current 800 m copy outside OSU is confirmed. | Hosts table |
| D-2 "storage is a single point of failure" (risk) | **Partly supports.** The current 800 m series and the last six months of revisions exist only on OSU/NACSE systems. Older and 4 km data have outside copies. Backups weren't researched (that's the A2 run). | Hosts table; c7, c9, c10 |
| DIRS-3 "depends on external data feeds" (risk) | **Supports (both).** The grids rely on about 40 outside station networks, led by CoCoRaHS and NWS COOP. Daily grids from 2002, and monthly grids east of the Rockies, also rely on NOAA Stage IV and MRMS radar. | Inputs |
| DIRS-4 "needs outside processing infrastructure" (risk) | **Mostly contradicts (both).** Interpolation, re-apportioning and reconciliation are done in-house by PRISM/NACSE on OSU resources. The radar inputs arrive already processed by NOAA, but that counts under DIRS-3. | Method; Organizations |

## Gaps

- Not confirmed: who made GDEX's copy and whether it will be refreshed; whether services.nacse.org and the FTP site share storage; who owns the servers and where primary storage sits. OSU/NACSE holds these facts; the A2 run (`*_prism-site-resilience`) should ask for them.
- Read only partly: the community 800 m Earth Engine catalog (gee-community-catalog.org, refused by the sandbox, so read in the built-in browser; no date range shown). Not read: USDA NRCS's Geospatial Data Gateway page (HTTP 403; likely normals only).
- The current DEM isn't named, and no daily release clock time was found.

## Sources

**Producer (OSU PRISM Group / NACSE):**
- [PRISM Group, Descriptions of PRISM Spatial Datasets for the Conterminous United States, rev. February 2026](https://www.prism.oregonstate.edu/documents/PRISM_datasets.pdf)
- [PRISM Group, Data update schedule, 2015](https://prism.oregonstate.edu/documents/PRISM_update_schedule.pdf)
- [PRISM Group, Web services documentation](https://prism.oregonstate.edu/documents/PRISM_downloads_web_service.pdf)
- [PRISM Group, Downloads page](https://prism.oregonstate.edu/downloads/)
- [PRISM Group, FTP readme, 2025](https://data.prism.oregonstate.edu/readme.txt)
- [PRISM Group, data directory listing, 800 m daily ppt](https://data.prism.oregonstate.edu/time_series/us/an/800m/ppt/daily/)
- [PRISM Group, notice of 27 March 2025](https://prism.oregonstate.edu/notices/notice_20250327.php)
- [PRISM Group, What's new](https://prism.oregonstate.edu/whatsnew/)
- [PRISM Group, Terms of use](https://prism.oregonstate.edu/terms/)
- [PRISM Group, FAQ](https://prism.oregonstate.edu/faq/)
- [awesome-gee-community-catalog, PRISM 800m Daily](https://gee-community-catalog.org/projects/prism_daily/) (read in the built-in browser)
- [PRISM Group, Overview](https://prism.oregonstate.edu/overview/)
- [PRISM Group, Home page](https://prism.oregonstate.edu/)
- [PRISM Group, Participate](https://prism.oregonstate.edu/participate/)
- [NACSE, Weather Data at NACSE](https://www.nacse.org/prism/) (read in the built-in browser)
- [Daly et al. 2021, J. Atmos. Oceanic Technol.](https://prism.oregonstate.edu/pubs/link/2021_daly-etal_jtech.pdf)
- [Daly et al. 2008, Int. J. Climatology](https://prism.oregonstate.edu/pubs/link/2008_daly-etal_ijoc.pdf)
- [PRISM Group, WERA slides, 2020](https://media.cocorahs.org/docs/PRISMWERA20.pdf)

**Other hosts and OSU:**
- [NSF NCAR GDEX, d382413](https://gdex.ucar.edu/datasets/d382413/)
- [NSF NCAR GDEX, d382413 file list](https://gdex.ucar.edu/datasets/d382413/filelist/)
- [NSF NCAR GDEX, THREDDS catalog for d382413](https://thredds.rda.ucar.edu/thredds/catalog/files/g/d382413/catalog.html)
- [NSF NCAR GDEX, OPeNDAP header, prism_ppt_us_25m_1981.nc](https://tds.gdex.ucar.edu/thredds/dodsC/files/d382413/ppt/prism_ppt_us_25m_1981.nc.dds)
- [NSF NCAR GDEX, OPeNDAP header, prism_ppt_us_30s_198101.nc](https://tds.gdex.ucar.edu/thredds/dodsC/files/d382413/ppt/prism_ppt_us_30s_198101.nc.dds)
- [NSF NCAR, catalog record for PRISM grids](https://data.ucar.edu/dataset/parameter-elevation-regressions-on-independent-slopes-model-prism-grids)
- [DataCite, DOI 10.5065/MHPX-GW20](https://api.datacite.org/dois/10.5065/MHPX-GW20)
- [Google Earth Engine, OREGONSTATE/PRISM/ANd](https://developers.google.com/earth-engine/datasets/catalog/OREGONSTATE_PRISM_ANd)
- [Google Earth Engine, OREGONSTATE/PRISM/AN81d](https://developers.google.com/earth-engine/datasets/catalog/OREGONSTATE_PRISM_AN81d)
- [OSU College of Engineering, PRISM and the new NVIDIA supercomputer, 2026](https://engineering.oregonstate.edu/all-stories/prism-group-eyes-first-major-test-osus-new-nvidia-supercomputer)
- [OSU College of Engineering, directory entry](https://engineering.oregonstate.edu/about/directory/christopher-daly)
