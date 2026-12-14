CHC makes both daily products (RNL and SAT) on its own machines with its own IDL code. It screens infrared data and gauges automatically, then has analysts check final gauges by eye. It corrects gauges for undercatch and splits each 5-day total into days with ERA5 (RNL) or IMERG Late (SAT). The code is published, but it can't be run as published: it has no license, hard-coded paths and missing parts. The data are open (GeoTIFF, COG and netCDF over HTTPS, FTP and rsync, no login, CC BY 4.0), but the netCDF metadata is partly wrong and the DOI record is nearly empty. Of the four risks, P-3 (knowledge undocumented) has the most support and D-4 (formats) is mostly contradicted. DIRS-1 (calibration service) and DIRS-4 (outside processing) are partly supported, through NOAA CPC's infrared calibration and the commercial IDL language. Confidence: **high** on the method, formats and code contents; **moderate** on QC detail and calibration dependencies; **low** on CHC's computers, which no source describes.

Unless a row says otherwise, every finding applies to **both** RNL and SAT. The daily step is the only part that differs.

## Processing and QC

| Step | What happens | Automated or manual; flags | Who |
|---|---|---|---|
| Infrared screening | A minimum-value threshold marks bad thermal-infrared values. Gaps were filled with preliminary ERA5 for 1981–2022; from 2023, gap cells are −9999 in CHIRP and CHIRPS ([paper](https://www.nature.com/articles/s41597-026-07096-4)) | Automated. The fill masks are published as diagnostics | CHC |
| Rain from cold clouds (CHIRP3) | Hours colder than 235 K times a slope from CHPclim v2. A dry mask (pentads where CHPclim v2 is under 0.5 mm) removes false desert rain ([paper](https://www.nature.com/articles/s41597-026-07096-4)) | Automated | CHC |
| Gauge screening | Automated screens find false zeros and false wet events ([NCAR guide](https://climatedataguide.ucar.edu/climate-data/chirps-climate-hazards-infrared-precipitation-station-data-version-3)). The code's thresholds are hard-coded with no comments (for example `Z_LIMIT = 4.0`, `JUST_2_BIG = 800`) ([code](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/diagnostics/chirps-v3.code.tar)) | Automated for preliminary, which is "quality controlled using only automated processes" ([paper](https://www.nature.com/articles/s41597-026-07096-4)). Final adds manual checks (next row). Stations that fail are left out, not flagged in the output | CHC |
| Reality Checks (final only) | Each month, "a team of data analysts" checks maps of the stations against the grid, removes bad reports and keeps a Station Watchlist ([CHC wiki, saved December 2025](https://web.archive.org/web/20251211190411/https://wiki.chc.ucsb.edu/CHIRPS_Reality_Checks)). The removals are made by hand-editing a list of station numbers in a script ("edit seqnums list then fire away") ([code](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/diagnostics/chirps-v3.code.tar)) | Manual | CHC analysts |
| Undercatch | Legates–Willmott factors are applied, as reported: "Our monthly and pentadal station observations are modified by the Legates-Willmott correction factors", and CHPclim v2 is built from corrected normals ([paper](https://www.nature.com/articles/s41597-026-07096-4)) | Automated, from a stored file of correction factors | CHC, with fixed 1990 factors |
| Blending | Each station's ratio to CHIRP3 (capped at 3) is spread by inverse-distance weighting, at monthly and 5-day steps. Gauges are not blended at the daily step ([paper](https://www.nature.com/articles/s41597-026-07096-4)) | Automated | CHC |
| Daily split | RNL: the day's share of ERA5's 5-day total. SAT: the same with IMERG Late V07. An even split is used when the ERA5 or IMERG total is zero ([daily readme](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/readme.txt)). The SAT code writes a residual file when the days miss the 5-day total by more than 0.01 ([code](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/diagnostics/chirps-v3.code.tar)) | Automated. The RNL run script has its year and month set by hand | CHC |

- **Diagnostics are published** with each run: maps of excluded stations, station files, station-density maps, ERA5 fill maps and monthly Legates–Willmott maps ([paper](https://www.nature.com/articles/s41597-026-07096-4)).
- **Input providers' checks** happen before the data reach CHC. GHCN-Daily runs about 20 automated QC tests and flags values ([GHCN-D Part 2 (Quality control and formats)](dataset.html?id=ghcn-daily&part=2)). IMERG Late, used to split SAT, is screened mostly automatically at the input stage, with no routine check of the output and no QC-flag field ([IMERG Late Run V07 Part 2 (Processing and quality control)](dataset.html?id=imerg-late-run&part=2)). ECMWF makes ERA5 for Copernicus, and NCAR's guide reports one known QC lapse, with snow observations in 2021 ([NCAR](https://climatedataguide.ucar.edu/climate-data/era5-atmospheric-reanalysis)). QC by GTS, GPCC and the national suppliers wasn't found.
- **CHC's screening page** names three automatic exclusion tests: "Bad Z-score", "False Zeros" and "Extreme Values". It calls the process "semi-automated", but its paths are for v2, so it doesn't confirm v3 ([CHC](https://www.chc.ucsb.edu/node/291)).

## Calibration

| Calibration | Applies? | What it depends on; who runs it | DIRS-1 |
|---|---|---|---|
| Between geostationary satellites, 1981–2000 (GridSat B1) | Yes | NOAA NCEI intercalibrates GridSat B1. It used HIRS all-sky data, which stopped in 2024, and now uses VIIRS VGAC ([NCEI GridSat-B1 algorithm document, Rev 2, 2026](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Geostationary_IR_Channel_Brightness_Temperature/AlgorithmDescription_01B-02.pdf)). CHC then rescales its 1981–2000 estimate to match the CPC-based one, using 2001–2022 ratios between 0.25 and 1.75 (mean 1.11, standard deviation 0.14) ([paper](https://www.nature.com/articles/s41597-026-07096-4)) | **Partly supports:** an outside service, but for a fixed historical period. Reprocessing would need it |
| Between geostationary satellites, 2000–present (CPC merged IR) | Yes | NOAA CPC calibrates all geostationary infrared to GOES East, using a trailing 35-day comparison; NASA GES DISC archives it. New data arrive about 24 hours late under NOAA–EUMETSAT data-exchange agreements, and in June 2025 the record was extended back to January 1998 ([CMR record](https://cmr.earthdata.nasa.gov/search/collections.umm_json?short_name=GPM_MERGIR)) | **Supports** (moderate): an ongoing calibration run by another agency, under agreements CHC doesn't control. Which feed CHC has used since 2023 was not found |
| Cold-cloud hours into rain | Yes | CHC computes the slope from its own CHPclim v2 and the mean cold-cloud hours ([paper](https://www.nature.com/articles/s41597-026-07096-4)) | **Contradicts:** in-house and static |
| CHPclim v2 | Yes | Made by CHC from over 84,000 undercatch-corrected normals (GPCC and CHC), elevation, IMERG V06 Final and CHPclim v1 ([paper](https://www.nature.com/articles/s41597-026-07096-4)) | **Contradicts** for production (static), though it was built from outside inputs |
| Legates–Willmott undercatch | Yes (confirmed) | Fixed factors from Legates and Willmott (1990), applied by CHC ([paper](https://www.nature.com/articles/s41597-026-07096-4)) | **Contradicts:** static, no service |
| Gauge calibration | Indirect | Done by each network, not CHC. For US gauges that reach CHIRPS through GHCN: ATDD calibrates USCRN gauges at each visit, and NWS Sterling calibrates ASOS sensors ([GHCN-D Part 8 (Infrastructure)](dataset.html?id=ghcn-daily&part=8)). No calibration of non-US gauges was found | **Partly supports:** network services, outside CHC's control |

## Software and facilities

| Piece | Status | Owner and runner | Outside CHC? |
|---|---|---|---|
| Station screening, merging and blending | Published in CHC's [code archive](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/diagnostics/chirps-v3.code.tar) (190 KB, 44 files, dated September 9, 2025). **No license**: no README, LICENSE or copyright text in it, and the paper names none | CHC (files owned by user "pete", group "chc") | IDL is commercial software from NV5 Geospatial ([paper](https://www.nature.com/articles/s41597-026-07096-4)) |
| Daily split, RNL and SAT | Published in the same archive. The routine that makes the IMERG daily-fraction files for SAT is missing | CHC | IDL |
| CHIRP3 (satellite-only estimate) | **Not found** in the archive: no routine makes the CHIRP3 pentads. Described only in the paper | CHC | Unknown |
| Station database | **Unpublished.** Station values come from a SQL database through a `get_sql` function that isn't in the archive | CHC | Database software not named |
| COG conversion | A one-line script uses open-source GDAL ([tif-2-cog](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/rnl/cogs/tif-2-cog)) | CHC | Open-source tool |
| Computers | Not described. The code reads and writes local `/home/...` folders and copies quality-control images to CHC's FTP site with rsync, which points to CHC's own servers (my inference) | CHC | **No outside computing found** |

- **The paper says it can't be installed:** the code "is not intended to be an installable package" ([paper](https://www.nature.com/articles/s41597-026-07096-4)). It also needs `.sav` parameter files and shared routines (`/home/code/idl_user_contrib/`) that aren't in the archive.
- **The archive may not match current production:** its files are dated September 9, 2025, and the RNL script is set to January 2025 (my inference). It also has a routine named `extract_monthly_nonproprietary_stationdata.pro`, which suggests that some station data can't be released (my inference from the name; not read).
- **DIRS-4 (outside processing):** **partly supports**, through IDL, a commercial license that CHC depends on. **No evidence** of outside computing. ERA5, IMERG and the infrared archives are inputs (DIRS-3), not processing.

## Documentation (P-3)

| Document | What it gives | Could a newcomer run the processing? |
|---|---|---|
| [Daily readme](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/readme.txt) | The daily-split method, the UTC-day convention, and that GeoTIFF and netCDF hold the same data | No: no software, steps or code location |
| [v3.0 README](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/README-CHIRPS.txt) | Algorithm changes, folders and formats; no daily folder entry | No |
| [Scientific Data paper](https://www.nature.com/articles/s41597-026-07096-4) | Equations, thresholds (235 K, 0.5 mm, ratio cap 3) and a code link | No: it describes the method and says the code isn't an installable package |
| [CHC CHIRPS3 page](https://www.chc.ucsb.edu/data/chirps3) | The daily products, an Earth Engine script that compares them, the license and citation | No: the script is a user check, not production code |

**P-3: supports** (high). Each document only describes the processing. The code is incomplete (no CHIRP3 routine, no station database, missing parameter files), has hard-coded paths and dates and uncommented thresholds, and leaves the Reality Checks choices in a hand-edited list. **Partly contradicts:** the method is peer-reviewed with equations, the code and diagnostics are public, and Reality Checks keeps a written log.

## FAIR (D-4)

| Format and route | Rating | Tests failed | D-4 |
|---|---|---|---|
| GeoTIFF, CHC (one file per day, about 12 MB) | **Partly FAIR** | Findable only partly: the DOI's [DataCite record](https://api.datacite.org/dois/10.15780/G2JQ0P) has no description, rights, formats or subjects and doesn't name the daily products; not in NASA's CMR. Interoperable only partly: no units, variable name or nodata value are stated for the daily files (the paper gives −9999 for gaps) | **Contradicts:** open, documented format |
| COG, CHC (about 17 MB per day; made with GDAL) | **Partly FAIR** | Same as GeoTIFF | **Contradicts** |
| netCDF-4, CHC (RNL by year, 3.6–4.6 GB; SAT by month, 230–340 MB) | **Partly FAIR** | Findable as above. Interoperable: it declares CF-1.6 and gives `precip` in mm/day, but its `standard_name` is "convective precipitation rate", which isn't a valid CF name (it has spaces, and the data aren't only convective) (my reading). Reusable: the header still credits v2-era funding and gives the 2014 v2 citation, with a broken DOI ("110.3133"), as `institution` ([file header](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/sat/netcdf/byMonth/chirps-v3.0.2026.01.days_p05.nc)). SAT file names don't say "sat" | **Contradicts** on format; **partly supports** on metadata quality |
| BIL | **Not offered for daily.** CHC's page lists BIL among v3 formats, but the daily folders have none | – | – |
| Access to all three (CHC) | Accessible: HTTPS, passive FTP and rsync, no login ([CHC](https://data.chc.ucsb.edu/)). Reusable: "licensed under a Creative Commons Attribution 4.0 International License", with a citation and DOI ([CHC](https://www.chc.ucsb.edu/data/chirps3)). The same sentence also calls it "public domain", which is a mixed signal | – | – |
| Earth Engine `UCSB-CHC/CHIRPS/V3/DAILY_RNL` | **Partly FAIR** | Accessible fails: you need to register for Earth Engine ("free to use for research, education, and nonprofit use"). Interoperable only through Google's platform, though the band is named `precipitation` in mm/d ([Earth Engine](https://developers.google.com/earth-engine/datasets/catalog/UCSB-CHC_CHIRPS_V3_DAILY_RNL)). Findable and reusable pass: a searchable catalog, the DOI and "public domain" | **Partly supports:** needs Google's proprietary platform and account |
| Earth Engine `UCSB-CHC/CHIRPS/V3/DAILY_SAT` | **Partly FAIR** | Same as RNL; its terms name a v2 waiver ("Pete Peterson has waived all copyright … (CHIRPS)") ([Earth Engine](https://developers.google.com/earth-engine/datasets/catalog/UCSB-CHC_CHIRPS_V3_DAILY_SAT)) | **Partly supports** |
| Early Warning Explorers ([CHC](https://ewx3.chc.ucsb.edu/ewx/index.html), [USGS](https://earlywarning.usgs.gov/fews/product/175)) | **Not a daily route** | Neither offers a daily period: CHC's lists 5-day to 6-month periods; USGS offers only monthly and 5-day downloads | – |

**No route needs proprietary software to read the files**, except Earth Engine. Producing the data needs IDL.

## Conflicting evidence

- **GPCC normals in CHPclim v2:** the [paper](https://www.nature.com/articles/s41597-026-07096-4) says about 72,000, [NCAR's guide](https://climatedataguide.ucar.edu/climate-data/chirps-climate-hazards-infrared-precipitation-station-data-version-3) and the v3.0 README say about 80,000, and CHC's [data overview](https://www.chc.ucsb.edu/node/501) says about 82,000. Unresolved; it doesn't change any rating.
- **License wording:** CHC's [page](https://www.chc.ucsb.edu/data/chirps3) says both "public domain" and CC BY 4.0, and [Earth Engine](https://developers.google.com/earth-engine/datasets/catalog/UCSB-CHC_CHIRPS_V3_DAILY_RNL) says public domain. Either way the data can be reused with attribution, but the two terms are legally different. Unresolved.
- **BIL:** CHC's page lists BIL, but the [RNL](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/rnl/) and [SAT](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/sat/) daily folders have no BIL. I relied on the folder listings.
- **Gauge screening, automated or manual:** the [paper](https://www.nature.com/articles/s41597-026-07096-4) says automatic screening plus Reality Checks; CHC's screening page calls the process "semi-automated". These are consistent: automated screens first, then a manual review for final.

## Gaps

- **CHC holds these answers (ask CHC):** its production computers and backups; where the station database lives; the missing CHIRP3, IMERG-fraction and parameter files; which CPC infrared feed it uses since 2023; and whether the netCDF metadata will be corrected. None has a published due date.
- **Not checked:** GeoTIFF and COG tags (no `gdalinfo` here); a full netCDF attribute dump (I read only the first 6 MB of one SAT file, so attribute values are matched to names by position); Google Dataset Search; quality control of non-US gauges.
- **Input QC:** ERA5's observation QC paper (Hersbach et al. 2020) refused automated access (403); GSOD's QC was seen only in a search snippet, so it isn't used here.
- **Time:** the 30-minute limit, not the evidence, ended the research. The helpers returned early, at 15:55–15:58, so not all their leads were followed (CHPclim v2's 2021 paper; CHC's computing).
- **By hand:** The sandbox refused no hosts in this run.
- **Copies may be out of date:** if `query_answers/` holds a copy of Part 1, nothing in it changes, but this run adds its software and FAIR findings.

## Sources

**CHC**
- [Funk et al., CHIRPS version 3, Scientific Data, 2026](https://www.nature.com/articles/s41597-026-07096-4)
- [CHC, CHIRPS v3 daily readme, 2026](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/readme.txt)
- [CHC, CHIRPS v3.0 README](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/README-CHIRPS.txt)
- [CHC, CHIRPS3 page](https://www.chc.ucsb.edu/data/chirps3)
- [CHC, CHIRPS v3 code archive (chirps-v3.code.tar), 2025](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/diagnostics/chirps-v3.code.tar)
- [CHC, Reality Checks, saved 2025-12-11](https://web.archive.org/web/20251211190411/https://wiki.chc.ucsb.edu/CHIRPS_Reality_Checks)
- [CHC, Screening and Diagnostics](https://www.chc.ucsb.edu/node/291)
- [CHC, CHPclim page](https://chc.ucsb.edu/data/chpclim)
- [CHC, Data Overview](https://www.chc.ucsb.edu/node/501)
- [CHC, data server home page](https://data.chc.ucsb.edu/)
- [CHC, final RNL daily folder](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/rnl/)
- [CHC, final RNL 2026 GeoTIFFs](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/rnl/2026/)
- [CHC, final RNL 2026 COGs](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/rnl/cogs/2026/)
- [CHC, tif-2-cog script](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/rnl/cogs/tif-2-cog)
- [CHC, final RNL netCDF by year](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/rnl/netcdf/byYear/)
- [CHC, final SAT daily folder](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/sat/)
- [CHC, final SAT netCDF by month](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/sat/netcdf/byMonth/)
- [CHC, SAT netCDF file, January 2026 (header only)](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/sat/netcdf/byMonth/chirps-v3.0.2026.01.days_p05.nc)
- [CHC, Early Warning Explorer](https://ewx3.chc.ucsb.edu/ewx/index.html)

**Other organizations**
- [NOAA NCEI, GridSat-B1 algorithm document, Rev 2, 2026](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Geostationary_IR_Channel_Brightness_Temperature/AlgorithmDescription_01B-02.pdf)
- [NASA CMR, GPM_MERGIR collection record](https://cmr.earthdata.nasa.gov/search/collections.umm_json?short_name=GPM_MERGIR)
- [NASA CMR, search for CHIRPS](https://cmr.earthdata.nasa.gov/search/collections.json?keyword=CHIRPS&page_size=10)
- [DataCite, DOI record 10.15780/G2JQ0P](https://api.datacite.org/dois/10.15780/G2JQ0P)
- [Google Earth Engine, CHIRPS v3 daily RNL](https://developers.google.com/earth-engine/datasets/catalog/UCSB-CHC_CHIRPS_V3_DAILY_RNL) (read with an extraction prompt)
- [Google Earth Engine, CHIRPS v3 daily SAT](https://developers.google.com/earth-engine/datasets/catalog/UCSB-CHC_CHIRPS_V3_DAILY_SAT) (read with an extraction prompt)
- [USGS, CHIRPS 3.0 product page](https://earlywarning.usgs.gov/fews/product/175)
- [NCAR Climate Data Guide, CHIRPS v3](https://climatedataguide.ucar.edu/climate-data/chirps-climate-hazards-infrared-precipitation-station-data-version-3)
- [NCAR Climate Data Guide, ERA5](https://climatedataguide.ucar.edu/climate-data/era5-atmospheric-reanalysis)

**From earlier runs**
- [NOAA ARL, USCRN at ARL](https://www.arl.noaa.gov/news-pubs/arl-news-stories/uscrn-at-arl/), via the 2026-11-23 GHCN-Daily Part 8 run
- [NOAA NCEI, GHCN-Daily](https://www.ncei.noaa.gov/products/land-based-station/global-historical-climatology-network-daily), via the 2026-11-19 GHCN-Daily Part 2 run
- [NASA, IMERG Technical Documentation, 2023](https://gpm.nasa.gov/sites/default/files/2023-07/IMERG_TechnicalDocumentation_final_230713.pdf), via the 2026-11-21 IMERG Late Part 2 run
