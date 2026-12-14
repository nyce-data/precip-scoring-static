PRISM's precipitation grids are made entirely by the PRISM Group at Oregon State University. The group runs six QC steps: five automated, then a monthly manual review. Each grid is re-released up to eight times (daily) or seven times (monthly) over six months, and each release overwrites the one before. There is no external calibration apart from the gauge-corrected Stage IV radar product, which only the daily grids east of the Rockies use. The PRISM model code (mostly Fortran) is unpublished, so the method is documented but can't be rerun by outsiders. Every download format is open (COG, netCDF, ASCII, BIL) and needs no login, but none of the OSU routes has a DOI. **Verdicts:** D-4 contradicted; P-3 partly supported; DIRS-1 partly supported (daily only); DIRS-4 contradicted. Overall confidence: **moderate-high**.

## Processing and QC

- **Station data (both).**
  - PRISM takes station data from "nearly 40 different sources". It prefers to get them directly from the providers, to "receive complete quality flags, accurate metadata" ([Daly et al. 2021](https://doi.org/10.1175/JTECH-D-21-0054.1), §2).
  - The paper's Table S1 lists each source and whether it is fit for winter use. For example, COOP, CoCoRaHS, SNOTEL and USCRN are; ASOS and several mesonets are not.
  - PRISM writes its own ingest scripts for each network, converts the data to daily SI values and stores them in PostgreSQL (§2).
  - The providers QC their data before it arrives, but PRISM says their QC doesn't catch every error ("Not all of these errors are identified and resolved by the quality control (QC) procedures of the data providers themselves").
  - The PRISM sources read don't describe the providers' own procedures. **Moderate.**
- **QC steps (both), in this order** ([Daly et al. 2021](https://doi.org/10.1175/JTECH-D-21-0054.1), §3). **High.**
  - Network-level screening: networks whose gauges aren't built for winter are dropped from October to April, network by network.
  - Single-station checks: a daily value fails above 115% of the state's 24-hour record. A monthly value fails above 115% of the world monthly record (9300 mm). A month with more than two missing days fails entirely.
  - Temporal adjustment: the PRISM day is 1200–1200 UTC. Off-time COOP reports (25–30% of COOP observations) and multiday totals are reapportioned using grids built from on-time stations.
  - Radar QC (**daily**, east of 105°W only): each observation is compared with Stage IV.
  - Spatial QC (run at the **monthly** step): jackknife cross-validation with a 1.59 standard-deviation threshold, repeated over 3–5 cycles.
  - Manual review: each month, PRISM analysts review the last six months of daily and monthly maps in an in-house web application. They can flag a value at the daily or monthly step (a monthly flag removes every day of that month) or reinstate one, and the grids are then remodelled.
- **Automated or manual (both).** The day+1 and day+5 daily releases "rely on automated QC systems". The manual QC by "skilled meteorologists" comes with the monthly update, around the 15th ([PRISM update schedule, 2015](https://prism.oregonstate.edu/documents/PRISM_update_schedule.pdf)).
- **Early, provisional and stable grids (both).**
  - Release counts: a daily grid has 8 releases (grid count 8 is "final") and a monthly grid has 7 ([update schedule](https://prism.oregonstate.edu/documents/PRISM_update_schedule.pdf); [web service guide](https://prism.oregonstate.edu/documents/PRISM_downloads_web_service.pdf)).
  - Labels: dates in the current month are "early", 1–6 months old are "provisional", and older than 6 months are "stable" ([Data Explorer](https://prism.oregonstate.edu/explorer/)).
  - Earlier releases are overwritten and not kept ([FAQ](https://prism.oregonstate.edu/faq)).
  - A final grid changes only when a new version of the series is made, "every few years" ([Daly et al. 2021](https://doi.org/10.1175/JTECH-D-21-0054.1), §6).
  - Since 1 Oct 2025, filenames no longer show the stability status ([PRISM notice](https://prism.oregonstate.edu/notices/notice_20251001.php)). Users have to query the web service's release-date and grid-count calls instead.
  - **High.**
- **How the normals guide the grids (both).**
  - Climatologically aided interpolation (CAI) regresses station data on PRISM's own monthly normals. It is "most effective at the monthly time step, which is then used to inform the daily time series" ([Daly et al. 2021](https://doi.org/10.1175/JTECH-D-21-0054.1), §4; [PRISM history](https://prism.oregonstate.edu/documents/PRISM_history.pdf)).
  - Daily and monthly grids are then made to agree: in the West the dailies are scaled to the monthly totals, and east of the Rockies the monthly totals are set to the sum of the dailies (§5a). **High.**
- **Radar (daily only).**
  - East of the Rockies, radar-aided interpolation uses the 24-hour Stage IV radar–gauge product as a predictor. It is blended with CAI by a "besting" weight, which since July 2020 has used NSSL/NCEP's radar-only MRMS (§4, §7b).
  - Before 2002 there were no national radar analyses, so the dailies use CAI alone (§5a). **Moderate.**

## Calibration

| What | Applies? | Who runs it | Risk |
|---|---|---|---|
| Gauge calibration in the station networks | Yes, indirectly. PRISM does none itself | The networks: ATDD for USCRN; NWS SFSC and field staff for ASOS/COOP; NRCS for SNOTEL ([GHCN-Daily Part 8](dataset.html?id=ghcn-daily&part=8)) | DIRS-1 supported there for ATDD (emerging); passes to PRISM only through its inputs |
| Undercatch correction | **No**: "we do not attempt to adjust the remaining stations for gauge undercatch" ([Daly 2021](https://doi.org/10.1175/JTECH-D-21-0054.1), §3a) | — | contradicts DIRS-1 |
| WMO intercomparisons / Regional Instrument Centres | No link found in PRISM's papers or pages, or in 2 searches | — | contradicts DIRS-1 (US networks don't rely on RICs; Part 8) |
| Gauge correction of the radar | Yes, **daily, east of the Rockies**. Stage IV is a mosaic of the 12 CONUS River Forecast Centers' multisensor analyses, with RFC manual QC ([Lin & Mitchell 2005](https://www.emc.ncep.noaa.gov/mmb/SREF/pcpanl/refs/stage2-4.19hydro.pdf)). At SERFC, MRMS radar is bias-adjusted to gauges automatically (a ratio from 10 or more gauges within 40 km), then QC'd by forecasters ([NWS SERFC, 2020](https://www.weather.gov/media/serfc/qpeOnePager.pdf)) | NWS RFCs, NCEP; NSSL (MRMS) | **partly supports DIRS-1** (daily) |
| Reference climatology | PRISM's own normals (internal, made by the group) | PRISM Group | not an outside service |

The calibration rows rest on one RFC's procedure page and a 2005 NCEP paper. **Moderate.**

## Software and facilities

- **PRISM model.**
  - A July 2026 OSU story says "Much of the PRISM code base was written in Fortran". The group is refactoring it for GPUs, and rerunning the whole record "with our current resources can take weeks or months" ([OSU Engineering, 2026](https://engineering.oregonstate.edu/all-stories/prism-group-eyes-first-major-test-osus-new-nvidia-supercomputer)).
  - **Unpublished:** no PRISM Group code release or software licence was found on GitHub, the web or in the group's documents.
  - The method is described only in papers. The one public code is an unaffiliated MATLAB re-implementation "based on PRISM approach" with no licence file ([GitHub](https://github.com/zandi-omid/PRISM)).
  - Outside use has gone through partnership: PCIC has "worked in partnership with Oregon State University to apply PRISM" in British Columbia since 2011 ([PCIC](https://www.uvic.ca/pcic/data-analysis-tools/data-portal/finescale-gridded-climatologies/index.php)).
  - A licence for PCIC appears only in a search summary, so whether anyone outside OSU has run the code itself is **not confirmed**. **Moderate.**
- **QC system and radar processing.** Both are the group's own: the ingest scripts, the in-house web application for manual review, and the radar QC and RAI steps. The only third-party software named is PostgreSQL (open source).
- **Download service.**
  - The group runs the website, the anonymous FTP and its HTTPS mirror, and services.nacse.org under NACSE, OSU College of Engineering.
  - Who owns the servers isn't documented.
  - The GDEX copy was made with GDAL from web-service BIL files ([GDEX NcML](https://tds.gdex.ucar.edu/thredds/ncml/files/d382413/ppt/prism_ppt_us_30s_202206.nc)).
- **Computers.** PRISM runs on the group's own resources. OSU's new supercomputer is an OSU facility, not an outside one. The radar products are inputs made by NWS/NCEP/NSSL (DIRS-3, not DIRS-4). **DIRS-4 contradicted** (moderate).

## Documentation

- **[Descriptions of PRISM Spatial Datasets](https://prism.oregonstate.edu/documents/PRISM_datasets.pdf)** ("Last revised February 2026", confirmed).
  - Covers datasets, versions (M2/M3 monthly, D1/D2 daily; version numbers are in the zip names) and station-network caveats.
  - Cites an "in-house algorithm" for the PRISM day to a paper, and warns that "inconsistencies are bound to arise".
- **Papers.** Daly et al. 2021 and earlier give the method and thresholds, but no code or full parameter set.
- **[Web service guide](https://prism.oregonstate.edu/documents/PRISM_downloads_web_service.pdf)** (26 Mar 2025) and **[FTP guide](https://prism.oregonstate.edu/documents/PRISM_downloads_FTP.pdf)**: access only.
- **[Update schedule](https://prism.oregonstate.edu/documents/PRISM_update_schedule.pdf)**: dated 2015.
- **[What's New](https://prism.oregonstate.edu/whatsnew/)**: release notes, including format changes.
- The documentation page's "History / Model Development" link returns 404 ([documents](https://prism.oregonstate.edu/documents/)).
- Each grid ships with an .info.txt of "internal PRISM parameters" and a .stn.csv of contributing stations ([formats](https://www.prism.oregonstate.edu/formats/)). That is provenance, not something a newcomer could run.

These documents **describe** the processing but would not let a newcomer **run** it: **P-3 partly supported** (moderate).

## FAIR by format and route

Terms of use are the same for 4 km and 800 m, daily and monthly ([PRISM terms](https://prism.oregonstate.edu/terms/)):
- the data "may be freely reproduced and distributed";
- users must cite the name, URL and date of access;
- PRISM/OSU keeps ownership, and no named licence is given;
- the page warns against very long-term trend use.

800 m has been free since 27 Mar 2025 ([What's New](https://prism.oregonstate.edu/whatsnew/)).

| Route (scope) | Formats now | F | A | I | R | Rating |
|---|---|---|---|---|---|---|
| OSU website (both; 4 km, 800 m) | Zipped COG + .prj, FGDC .xml, .aux.xml, .info.txt, .stn.csv | fails: no DOI; per-file FGDC metadata but no catalog record found | HTTPS, no login | COG, open; variable "ppt", mm; no CF names | terms, no standard licence; provenance in .info/.stn; earlier releases not kept | **partly FAIR** |
| Bulk directory (both) | Same COG zips; BIL tree deprecated 30 Sep 2025 ([readme](https://data.prism.oregonstate.edu/readme.txt)) | fails (as above) | anonymous FTP / HTTPS, "no username or password required" ([FTP guide](https://prism.oregonstate.edu/documents/PRISM_downloads_FTP.pdf)) | as above | as above | **partly FAIR** |
| services.nacse.org (both) | COG default; `?format=nc\|asc\|bil` ([guide](https://prism.oregonstate.edu/documents/PRISM_downloads_web_service.pdf)) | fails | open HTTPS GET, no login in examples | open formats; netCDF CF compliance unchecked | release-date and grid-count calls give provenance | **partly FAIR** |
| GDEX d382413 (**daily only**, 1981–2024, static) | netCDF, CF-1.5; ppt has long_name and units mm but no standard_name ([NcML](https://tds.gdex.ucar.edu/thredds/ncml/files/d382413/ppt/prism_ppt_us_30s_202206.nc)) | DOI 10.5065/MHPX-GW20, DataCite ([GDEX](https://gdex.ucar.edu/datasets/d382413/)) | HTTPS; login wording NOT PRESENT | mostly | CC BY 4.0 ([DataCite](https://api.datacite.org/dois/10.5065/MHPX-GW20)) | **FAIR** (small gap in I) |
| Google Earth Engine (both; 4 km only) | EE image collections ANd, ANm; ppt in mm ([GEE](https://developers.google.com/earth-engine/datasets/catalog/OREGONSTATE_PRISM_ANd)) | catalog ID, no DOI | fails: needs a registered Cloud project ([Google](https://developers.google.com/earth-engine/guides/access)) | partly: platform API | "without restriction on use or distribution"; release-number property | **partly FAIR** |

- **Proprietary software:**
  - None of the file formats needs proprietary software. BIL is an Esri-documented raw raster that GDAL reads, and the .aux.xml is only a convenience for Esri.
  - ASCII grid production stopped in Jan 2022, but ASCII is still a web-service option ([What's New](https://prism.oregonstate.edu/whatsnew/)).
  - Only GEE needs a proprietary platform.
- **D-4 contradicted** (high).
- **Conflicts:**
  - The 1 Oct 2025 notice says all time series "transitioned from BIL to" COG, but the web service guide still lists BIL. The two cover different things: downloadable files versus on-request conversion.
  - The three routes word their terms differently: PRISM requires citation, GEE says "without restriction", and GDEX uses CC BY 4.0. PRISM's own terms govern the data.

## Gaps

- **Not read:**
  - the providers' own QC documentation (NCEI GHCN-D, NRCS SNOTEL);
  - NCEP's current Stage IV page;
  - the USGS report on running PRISM for Nevada.
- **Not settled:**
  - who owns the NACSE servers;
  - whether services.nacse.org's own netCDF is CF-compliant (no live request was made);
  - whether GDEX needs a login;
  - whether the OSU series has any DOI (a DataCite query found none; that is absence, not proof).
- The run clock was held by another run, so token use wasn't measured and stops were kept by hand.
- PRISM's terms page was downloaded again for this run. It wasn't compared with Part 1's saved copy.
- Earlier runs used: [PRISM Part 1](dataset.html?id=prism&part=1) (saved papers and pages) and [GHCN-Daily Part 8](dataset.html?id=ghcn-daily&part=8) (US gauge calibration).

## Sources

- PRISM Group: [Daly et al. 2021, JTECH](https://doi.org/10.1175/JTECH-D-21-0054.1); [Update schedule, 2015](https://prism.oregonstate.edu/documents/PRISM_update_schedule.pdf); [Data Explorer](https://prism.oregonstate.edu/explorer/); [FAQ](https://prism.oregonstate.edu/faq); [Descriptions of PRISM Spatial Datasets, Feb 2026](https://prism.oregonstate.edu/documents/PRISM_datasets.pdf); [Web service guide, 2025](https://prism.oregonstate.edu/documents/PRISM_downloads_web_service.pdf); [FTP guide, 2025](https://prism.oregonstate.edu/documents/PRISM_downloads_FTP.pdf); [FTP readme, 2025](https://data.prism.oregonstate.edu/readme.txt); [Data formats](https://www.prism.oregonstate.edu/formats/); [Notice, 1 Oct 2025](https://prism.oregonstate.edu/notices/notice_20251001.php); [What's New](https://prism.oregonstate.edu/whatsnew/); [Terms of use](https://prism.oregonstate.edu/terms/); [Documentation page](https://prism.oregonstate.edu/documents/); [PRISM history](https://prism.oregonstate.edu/documents/PRISM_history.pdf)
- OSU: [OSU Engineering, PRISM and the NVIDIA supercomputer, 2026](https://engineering.oregonstate.edu/all-stories/prism-group-eyes-first-major-test-osus-new-nvidia-supercomputer)
- NOAA: [Lin & Mitchell 2005, NCEP Stage II/IV](https://www.emc.ncep.noaa.gov/mmb/SREF/pcpanl/refs/stage2-4.19hydro.pdf); [NWS SERFC QPE, 2020](https://www.weather.gov/media/serfc/qpeOnePager.pdf)
- Hosts and catalogs: [GDEX d382413](https://gdex.ucar.edu/datasets/d382413/); [DataCite 10.5065/MHPX-GW20](https://api.datacite.org/dois/10.5065/MHPX-GW20); [GDEX NcML, ppt 202206](https://tds.gdex.ucar.edu/thredds/ncml/files/d382413/ppt/prism_ppt_us_30s_202206.nc); [Earth Engine catalog, ANd/ANm](https://developers.google.com/earth-engine/datasets/catalog/OREGONSTATE_PRISM_ANd); [Earth Engine access guide](https://developers.google.com/earth-engine/guides/access)
- Others: [zandi-omid/PRISM on GitHub](https://github.com/zandi-omid/PRISM); [PCIC, BC PRISM](https://www.uvic.ca/pcic/data-analysis-tools/data-portal/finescale-gridded-climatologies/index.php)
