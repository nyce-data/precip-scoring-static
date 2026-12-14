GPM 2A-DPR is a single-radar, single-orbit Level 2 swath retrieval made from the DPR's Ku- and Ka-band data plus ancillary fields. It uses no gauges and no other satellites. Two agencies produce it from the same jointly written code: NASA's Precipitation Processing System (PPS) and JAXA's own processing system in Tsukuba. NASA's copy is archived at GES DISC in Earthdata Cloud, with the full V08 record from 2014-03-08 to 2026-12-04. JAXA's copy is served on G-Portal. **Overall confidence: moderate to high.** Gaps that remain: whether PPS's own archive and G-Portal hold the complete V08 back record, and whether the NASA and JAXA files are identical.

## Where it is stored and served

| Host | URL | Stores or passes on | Kind | Full V08 record from 2014-03-08? Current? |
|---|---|---|---|---|
| NASA GES DISC (Earthdata Cloud) | [GPM_2ADPR_08](https://disc.gsfc.nasa.gov/datasets/GPM_2ADPR_08/summary); S3 `s3://gesdisc-cumulus-prod-protected/GPM_L2/GPM_2ADPR.08/` (us-west-2); HTTPS `data.gesdisc.earthdata.nasa.gov/data/GPM_L2/GPM_2ADPR.08/`; OPeNDAP | Stores (cloud only) | Shared archive; likely archive of record | Yes: orbit 000144 (2014-03-08) to orbit 072422 (2026-12-04); current |
| CMR / Earthdata Search | [C4054954501-GES_DISC](https://cmr.earthdata.nasa.gov/search/collections.umm_json?concept_id=C4054954501-GES_DISC); [Earthdata Search](https://search.earthdata.nasa.gov/search/granules?p=C4054954501) | Catalog only; points to the GES DISC files | Catalog | Range 2014-03-08, "EndsAtPresentFlag": true |
| PPS production archive "arthurhou" | [arthurhou.pps.eosdis.nasa.gov](https://arthurhou.pps.eosdis.nasa.gov/); HTTPS `arthurhouhttps.pps.eosdis.nasa.gov/gpmdata/YYYY/MM/DD/radar/` and `/gpmallversions/V08/` (registration needed) | Stores | Producer's own data site | V08 from 2026-03-01 data; back record reprocessed from 2026-03-09, waiting on JAXA's reprocessed L1 (from about April 2026). **Full V08 coverage not confirmed** (login needed) |
| PPS STORM | [storm.pps.eosdis.nasa.gov/storm/](https://storm.pps.eosdis.nasa.gov/storm/) | Ordering front end over arthurhou | Producer's own data site | Same as arthurhou |
| PPS near real time "jsimpson" | `https://jsimpsonhttps.pps.eosdis.nasa.gov/radar/` | Stores a 2-week rolling window | Producer's own site (not an archive) | No: most recent 2 weeks only |
| NASA GPM data directory | [gpm.nasa.gov/data/directory](https://gpm.nasa.gov/data/directory) | Links only | Directory | Out of date: still shows V07B, HDF5 and GPM_2ADPR_07 |
| JAXA G-Portal | [gportal.jaxa.jp](https://www.gportal.jaxa.jp/?lang=en) ("DPR L2 Precipitation"; DOI landing [GPM_DPR_L2_DD2](https://eolp.jaxa.jp/GPM_DPR_L2_DD2.html)) | Stores JAXA's own processing | JAXA's own data site (co-producer) | 2014-03-08 to present; V08 since 2026-03-04 (V07 kept). Completeness and latest file not read |
| AWS Open Data registry | [nasa-gpm2adpr](https://registry.opendata.aws/nasa-gpm2adpr/) | Listing of GES DISC's own bucket (V07 prefix) | Not a separate copy | Lists V07 only |

Sources: [CMR collection record](https://cmr.earthdata.nasa.gov/search/collections.umm_json?concept_id=C4054954501-GES_DISC); [CMR newest granule](https://cmr.earthdata.nasa.gov/search/granules.json?collection_concept_id=C4054954501-GES_DISC&sort_key=-start_date&page_size=1) and [oldest granule](https://cmr.earthdata.nasa.gov/search/granules.json?collection_concept_id=C4054954501-GES_DISC&sort_key=start_date&page_size=1); [GES DISC page](https://disc.gsfc.nasa.gov/datasets/GPM_2ADPR_08/summary); [PPS home](https://arthurhou.pps.eosdis.nasa.gov/); [PPS V08 processing notice](https://arthurhou.pps.eosdis.nasa.gov/Documents/Important_GPM_V08_Processing_details.txt); [PPS V08 radar delay notice](https://arthurhou.pps.eosdis.nasa.gov/Documents/V08_radar_L2_L3_delay_and_GPROF_changes.txt); [2A DPR NRT page](https://gpm.nasa.gov/node/2527); [JAXA DOI page](https://eolp.jaxa.jp/GPM_DPR_L2_DD2.html); [AWS registry](https://registry.opendata.aws/nasa-gpm2adpr/).

- **Archive of record (moderate):** GES DISC. It is the DOI publisher ([GES DISC citation](https://disc.gsfc.nasa.gov/datasets/GPM_2ADPR_08/summary)) and the CMR data center, and CMR lists no PPS or near-real-time 2A-DPR collection ([CMR keyword search](https://cmr.earthdata.nasa.gov/search/collections.json?keyword=2ADPR&page_size=50)). This is inferred from those fields; no document names an "archive of record."
- **Earthdata Cloud: yes (high).** CMR gives the S3 bucket in us-west-2, and the granule links point only to cloud addresses. GES DISC said HTTPS access to its on-premises servers would end no earlier than 2026-09-30 ([GES DISC alerts](https://disc.gsfc.nasa.gov/information/alerts), snippet only).
- **Version change:** PPS ended V07 with data of 28 February 2026 and started V08 with data of 1 March 2026. It released V08 2ADPR from about 18 March, and keeps V07 at `/gpmallversions/V07/` ([PPS notice](https://arthurhou.pps.eosdis.nasa.gov/Documents/Important_GPM_V08_Processing_details.txt); [PPS update, 9 Apr 2026](https://arthurhou.pps.eosdis.nasa.gov/Documents/V08_radar_L2_L3_delay_and_GPROF_changes.txt)). GES DISC says older versions "will no longer be available".

## Does JAXA process its own copy?

**Yes (moderate).**
- **Processing:** JAXA's handbook says DPR telemetry goes from NASA's ground system to PPS and then to JAXA's Tsukuba Space Center. There, JAXA's Data Processing System "conducts near-real-time (NRT) products processing … and … high-level processing of GPM standard products" and feeds G-Portal ([JAXA handbook v5.1, 2024, via Wayback](https://web.archive.org/web/20260217233654/https://www.eorc.jaxa.jp/GPM/doc/data_utilization/GPM_data_util_handbook_E.pdf)). The handbook adds: "The data processing has been performed at both NASA and JAXA."
- **Renamed products:** only the GMI, combined and constellation products are PPS-made and renamed by JAXA; DPR products are not on that list.
- **Who produces it:** JAXA's DOI page says the DPR L2 product is "produced by" JAXA ([JAXA DOI page](https://eolp.jaxa.jp/GPM_DPR_L2_DD2.html)).
- **Shared code:** Level 1 DPR algorithms run only at JAXA's mission operations system (MOSS). The Level 2 code is delivered to "both data systems" (PPS and MOSS) ([GMU CEOSR](https://ceosr.science.gmu.edu/microwave-remote-sensing-group/inside-the-microwave-remote-sensing-group/science-algorithms/), undated, about 2013).
- **What G-Portal lists:** "KuPR L2", "KaPR L2" and "DPR L2 Precipitation" as separate products, with versions 06A to 08A ([G-Portal search](https://www.gportal.jaxa.jp/search?tab=1&lang=en)). EORC lists GPM DPR L2/L3 at V08 from 2026/03/01 ([EORC archives, Apr 2026 capture](https://web.archive.org/web/20260407204705/https://www.eorc.jaxa.jp/GPM/en/archives.html)).

**Do the copies match? Not established (low).** Both run the same jointly delivered algorithm, but no source read says the two V08 file sets are identical. JAXA's V08 release notes and handbook v6.0 were unreadable: EORC's web and FTP service was "temporarily unavailable" on 5 Dec 2026.

## What kind of dataset, and what goes into it

**Kind (high).** A "single-orbit radar rainfall" product, radar-only, made "from the level 1 radar products". It feeds the DPR–GMI combined product (2BCMB, also called 2B-CORRA) and the Level 3 products ([GPM 2A Radar page](https://gpm.nasa.gov/taxonomy/term/1358)). Each file holds one orbit, about 100 minutes of data ([GES DISC README](https://docserver.gesdisc.eosdis.nasa.gov/public/project/GPM/README.GPM.pdf)). It uses no gauge or other satellite input; its outside inputs are those in the table below.

**2A-Ku and 2A-Ka are separate products and inputs to 2A-DPR (high).**
- **Run order:** the Ku-only and Ka-only algorithms run first, on the L1B data. Then the dual-frequency algorithm reads their L2 standard, temporary and environment files ([V08 ATBD, 4 Mar 2026](https://arthurhou.pps.eosdis.nasa.gov/Documents/ATBD_DPR_L2_V08A.pdf)).
- **Swaths:** the V08 2ADPR file has two swaths: FS (49 rays, 176 bins at 125 m) and HS (24 rays, 88 bins at 250 m). Environment data go in a separate 2ADPRENV file ([File Specification V8.03, Nov 2026](https://gpmweb2https.pps.eosdis.nasa.gov/pub/GPMfilespec/filespec.GPM.pdf)).
- **Ku-only data inside 2A-DPR:** FS carries Ku-only data in the outer swath before the May 2018 Ka scan change, and dual-frequency data after it. So 2A-DPR's own files do contain some single-frequency retrievals, but the full Ku-only and Ka-only retrievals are the 2A-Ku and 2A-Ka products.
- **Outdated description:** GES DISC's abstract still describes three classes (Ku wide swath, Ka narrow swath, dual-frequency). That is the older layout.

**How it differs from related products.** 2B-CORRA adds the GMI radiometer to the radar. IMERG is a gridded multi-satellite and gauge blend. TRMM's PR is the earlier single-frequency radar, and its processing uses JRA-55 rather than JMA's GANAL ([V08 ATBD](https://arthurhou.pps.eosdis.nasa.gov/Documents/ATBD_DPR_L2_V08A.pdf)).

| Input | Source | Dates |
|---|---|---|
| KuPR and KaPR L1B products | JAXA Level 1 algorithms, run only at JAXA MOSS; PPS ingests L1B | Whole mission; V08 L1 reprocessed by JAXA from about Apr 2026 |
| Weather analysis | JMA Global Analysis (GANAL) for standard processing; JMA forecast (FCST) for NRT; 0.5°, 6-hourly, "from MOSS or PPS" | Whole mission; climatology used if NRT forecasts are late ([JAXA ENV DOI](https://eolp.jaxa.jp/GPM_DPR_DPR_DD2.html)) |
| Elevation and surface | SRTM-30 DEM and SRTM-based (SWBD) land/ocean flag, carried in L1B; NOAA/NESDIS autosnow | Static datasets; autosnow ongoing |
| Algorithm databases | Sigma-zero (SRT), drop-size, clutter and cloud-liquid-water databases | Built by the algorithm team |
| Calibration (named only) | External calibration at JAXA's Active Radar Calibration site, Tsukuba ([NASA, 2014](https://gpm.nasa.gov/mission-updates/gpm-news/gpm-final-orbit-dpr-calibration-continues)); V08 adds temporal adjustment factors ([DPR V08A release notes](https://pps.gsfc.nasa.gov/Documents/ReleaseNote_DPRL2L3_productV08A.pdf)) | |

Sources by row: [V08 ATBD](https://arthurhou.pps.eosdis.nasa.gov/Documents/ATBD_DPR_L2_V08A.pdf); [File Specification V8.03](https://gpmweb2https.pps.eosdis.nasa.gov/pub/GPMfilespec/filespec.GPM.pdf); [GMU CEOSR](https://ceosr.science.gmu.edu/microwave-remote-sensing-group/inside-the-microwave-remote-sensing-group/science-algorithms/).

**Measured and computed.**
- **Measured:** the measured reflectivity Zm0 "is converted from received echo power", and L1B variables "are just copied from the L1B standard products".
- **Computed:** attenuation correction, path-integrated attenuation, drop-size parameters, precipitation type and rate all come from the Level 2 algorithm ([V08 ATBD](https://arthurhou.pps.eosdis.nasa.gov/Documents/ATBD_DPR_L2_V08A.pdf)).

**Files, delay, near real time.**
- **Files:** about 15.5 files a day. This is computed: 72,278 orbits between the oldest and newest granules, over about 4,654 days. NASA's data directory gives a "1.5 Hour" granule, which would be about 16 a day; the computed figure is more exact. Each file is about 387 MB at GES DISC.
- **JAXA's file units:** JAXA's standard Level 1 and Level 2 files are one orbit each, but its near-real-time DPR files are made from each 30 minutes of received data ([JAXA handbook](https://web.archive.org/web/20260217233654/https://www.eorc.jaxa.jp/GPM/doc/data_utilization/GPM_data_util_handbook_E.pdf)).
- **Delay:** about 24 hours for the research product and 20–120 minutes for the near-real-time version ([2A Radar page](https://gpm.nasa.gov/taxonomy/term/1358), still labelled V07B).
- **PPS near real time:** PPS keeps its NRT 2A DPR for 2 weeks ([NRT page](https://gpm.nasa.gov/node/2527)).
- **JAXA:** its standard products come "about 3 hours to several days" after observation, and its NRT files are removed after 7 days ([JAXA handbook](https://web.archive.org/web/20260217233654/https://www.eorc.jaxa.jp/GPM/doc/data_utilization/GPM_data_util_handbook_E.pdf)).

## Organizations

| Organization | Role |
|---|---|
| JAXA | Built the DPR with NICT; writes and runs the Level 1 algorithm; runs its own Level 2 processing (MOSS/DPS, Tsukuba); external calibration site |
| JAXA EORC | Hosts the algorithm documents, release notes and product list (site down 2026-12-05) |
| JAXA G-Portal | Distributes JAXA's copy (free after registration) |
| NICT | Co-developed the DPR with JAXA; 2011 algorithm-team affiliation ([NICT News 2014](https://www.nict.go.jp/publication/NICT-News/1404/01.html), Japanese) |
| DPR algorithm team | Japan-led team under the NASA–JAXA Joint Algorithm Team; 2011 authors from JAXA, NICT, University of Tokyo and Nagoya University ([EGU2011-3974](https://meetingorganizer.copernicus.org/EGU2011/EGU2011-3974.pdf)); the University of Washington contributed the V06 classification ([ATBD V07](https://gpm.nasa.gov/sites/default/files/2022-06/ATBD_DPR_V07A.pdf)) |
| NASA Goddard / PPS | Receives the telemetry, ingests JAXA's L1B, runs the Level 2 code, and keeps arthurhou, STORM and the NRT server |
| NASA GES DISC | Publishes (DOI) and archives NASA's copy in Earthdata Cloud; announced V08 jointly with PMM and PPS ([Earthdata, 1 Apr 2026](https://www.earthdata.nasa.gov/data/alerts-outages/pmm-pps-ges-disc-release-gpm-data-processed-under-algorithm-08)) |
| Contractors, payers | Not found in this run (Part 3) |

## Statements

- **RRS-1 "two or more geographically independent copies" (strength): supported, moderately.** There are three stores: GES DISC's cloud copy (AWS us-west-2), PPS's own arthurhou archive at Goddard, and JAXA's separately processed copy in Japan. The caveats: only GES DISC's full V08 record was confirmed, and AWS is a listing of GES DISC's bucket, not a copy.
- **D-2 "storage is a single point of failure" (risk): contradicted overall.** No single store holds the only copy, and JAXA reprocesses independently. Within NASA, GES DISC's archive sits in one cloud region, and its on-premises HTTPS servers ended no earlier than 30 Sep 2026.
- **DIRS-3 "depends on external data feeds" (risk): supported.** The product depends on JMA's GANAL and forecasts, NOAA/NESDIS autosnow, and, for NASA's copy, JAXA's L1B and its reprocessing schedule. V08's NASA back record waited on JAXA's L1 deliveries.
- **DIRS-4 "needs outside processing infrastructure" (risk): supported.** Level 1 runs only at JAXA's MOSS. JAXA's copy needs NASA's ground system and PPS to forward the telemetry. Each agency's processing needs the other's.

## Conflicts and gaps

- **Conflicts:**
  - **Version and format:** NASA's data directory and NRT page still say V07B and HDF5, against V08 NetCDF at GES DISC and PPS; the pages are out of date.
  - **Start date:** the directory's "April 2014" start differs from the 2014-03-08 first granule; the granule is used.
  - **Format at JAXA:** JAXA lists "HDF5, NetCDF4" while GES DISC lists NetCDF only (not resolved).
  - **Ka swath width:** JAXA's DOI page gives 125 km, but the V08 ATBD's table gives 120 km (not resolved; not central here).
  - **Ku swath width:** this changed over time. It was 245 km, and is 278 km since 8 Nov 2023, when the orbit was raised from 407 to 442 km ([JAXA DOI page](https://eolp.jaxa.jp/GPM_DPR_L2_DD2.html)).
- **Unconfirmed coverage:** arthurhou's full V08 coverage and G-Portal's V08 period and latest file were not confirmed. PPS directories return HTTP 401 without a PPS login, and the G-Portal search wasn't run. A registered PPS user, or a G-Portal search for "DPR L2 Precipitation" 08A, would settle it.
- **EORC outage:** JAXA's V08 release notes, V08 ATBD (JAXA copy), product list and handbook v6.0 were unreadable because EORC was down on 5 Dec 2026. Retry `www.eorc.jaxa.jp/GPM/en/archives.html`. Contractors and funders were left to Part 3.
- **Why the research stopped:** the token budget ran out, at 17 of 30 minutes.

## Sources

- [NASA CMR, GPM_2ADPR V08 collection record C4054954501-GES_DISC](https://cmr.earthdata.nasa.gov/search/collections.umm_json?concept_id=C4054954501-GES_DISC)
- [NASA CMR, newest V08 granule](https://cmr.earthdata.nasa.gov/search/granules.json?collection_concept_id=C4054954501-GES_DISC&sort_key=-start_date&page_size=1)
- [NASA CMR, oldest V08 granule](https://cmr.earthdata.nasa.gov/search/granules.json?collection_concept_id=C4054954501-GES_DISC&sort_key=start_date&page_size=1)
- [NASA CMR, keyword 2ADPR collections](https://cmr.earthdata.nasa.gov/search/collections.json?keyword=2ADPR&page_size=50)
- [NASA GES DISC, GPM_2ADPR_08 dataset page (summary and citation)](https://disc.gsfc.nasa.gov/datasets/GPM_2ADPR_08/summary)
- [NASA GES DISC, alerts (snippet only)](https://disc.gsfc.nasa.gov/information/alerts)
- [NASA GES DISC, README for GPM data](https://docserver.gesdisc.eosdis.nasa.gov/public/project/GPM/README.GPM.pdf)
- [NASA Earthdata, PMM, PPS and GES DISC release GPM V08, 2026](https://www.earthdata.nasa.gov/data/alerts-outages/pmm-pps-ges-disc-release-gpm-data-processed-under-algorithm-08)
- [NASA PPS, home page and news](https://arthurhou.pps.eosdis.nasa.gov/)
- [NASA PPS, V08 processing notice, 13 Feb 2026](https://arthurhou.pps.eosdis.nasa.gov/Documents/Important_GPM_V08_Processing_details.txt)
- [NASA PPS, V08 radar delay notice, 10 Mar / 9 Apr 2026](https://arthurhou.pps.eosdis.nasa.gov/Documents/V08_radar_L2_L3_delay_and_GPROF_changes.txt)
- [NASA PPS, STORM](https://storm.pps.eosdis.nasa.gov/storm/)
- [NASA PPS, File Specification for GPM Products V8.03, Nov 2026](https://gpmweb2https.pps.eosdis.nasa.gov/pub/GPMfilespec/filespec.GPM.pdf)
- [NASA PPS, 2ADPR file specification (2016, superseded)](https://storm.pps.eosdis.nasa.gov/storm/data/docs/filespec.GPM.V1.2ADPR.pdf)
- [JAXA/NASA, GPM/DPR Level-2 ATBD, V08, 4 Mar 2026](https://arthurhou.pps.eosdis.nasa.gov/Documents/ATBD_DPR_L2_V08A.pdf)
- [JAXA/NASA, GPM/DPR Level-2 ATBD, V07, 2021](https://gpm.nasa.gov/sites/default/files/2022-06/ATBD_DPR_V07A.pdf)
- [JAXA, Release Notes for the DPR Level-2 and Level-3 products V08A, 4 Mar 2026 (PPS copy)](https://pps.gsfc.nasa.gov/Documents/ReleaseNote_DPRL2L3_productV08A.pdf)
- [NASA GPM, Precipitation Data Directory](https://gpm.nasa.gov/data/directory)
- [NASA GPM, 2A Radar product page](https://gpm.nasa.gov/taxonomy/term/1358)
- [NASA GPM, 2A DPR PPS NRT page](https://gpm.nasa.gov/node/2527)
- [NASA GPM, PPS notices listing, 2016–17](https://gpm.nasa.gov/category/keywords/pps?page=3)
- [NASA GPM, GPM in Final Orbit, DPR Calibration Continues, 2014](https://gpm.nasa.gov/mission-updates/gpm-news/gpm-final-orbit-dpr-calibration-continues)
- [AWS Registry of Open Data, GPM_2ADPR V07 at GES DISC](https://registry.opendata.aws/nasa-gpm2adpr/)
- [JAXA, DOI landing page GPM_DPR_L2_DD2](https://eolp.jaxa.jp/GPM_DPR_L2_DD2.html)
- [JAXA, DOI landing page GPM_DPR_DPR_DD2 (environment auxiliary)](https://eolp.jaxa.jp/GPM_DPR_DPR_DD2.html)
- [JAXA G-Portal, search by spacecraft/sensor (DPR L2 tree and versions)](https://www.gportal.jaxa.jp/search?tab=1&lang=en)
- [JAXA EORC, TRMM/GPM Products (Version08), Wayback capture 7 Apr 2026](https://web.archive.org/web/20260407204705/https://www.eorc.jaxa.jp/GPM/en/archives.html)
- [JAXA EORC, outage page, 5 Dec 2026](https://www.eorc.jaxa.jp/GPM/en/archives.html)
- [JAXA, GPM Data Utilization Handbook v5.1, 2024 (Wayback copy)](https://web.archive.org/web/20260217233654/https://www.eorc.jaxa.jp/GPM/doc/data_utilization/GPM_data_util_handbook_E.pdf)
- [GMU CEOSR, Science Algorithms (DPR algorithm responsibilities), undated](https://ceosr.science.gmu.edu/microwave-remote-sensing-group/inside-the-microwave-remote-sensing-group/science-algorithms/)
- [JAXA et al., EGU2011-3974 abstract, 2011](https://meetingorganizer.copernicus.org/EGU2011/EGU2011-3974.pdf)
- [NICT, NICT News 2014-04 (Japanese; read by a subagent, no saved file)](https://www.nict.go.jp/publication/NICT-News/1404/01.html)
