CHIRPS v3 Daily is a computed blend of satellite infrared data, a rainfall climatology and rain gauges, made by UC Santa Barbara's Climate Hazards Center (CHC). CHC builds 5-day totals and splits them into days with ERA5 (RNL) or IMERG Late V07 (SAT). Final RNL has outside copies in two stated cloud regions. Final SAT has two outside copies, but only one states its region. Every copy found traces back to CHC, and both products depend heavily on outside data feeds. Confidence is **high** on the daily method and start dates, **moderate** on the copies, and **low** on where production runs.

**Reported facts that need changing:**
- **SAT starts on 1998-01-01, not June 2000.** CHC's [readme](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/readme.txt) says 1998, and the [first file](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/sat/1998/) agrees. CHC's [paper](https://www.nature.com/articles/s41597-026-07096-4) says 2001, and [Earth Engine](https://developers.google.com/earth-engine/datasets/catalog/UCSB-CHC_CHIRPS_V3_DAILY_SAT) says 1981. June 2000 may be an earlier start date: [files from 2000-06-01](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/sat/2000/) are stamped January 2025, and earlier ones October 2025 (my inference). The paper was received on September 12, 2025, before the 1998–2000 folders' current stamps (October 28, 2025), which may be why it gives a later date.
- **Preliminary daily data is SAT only.** CHC's [preliminary folder](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/prelim/) has no RNL, because ERA5 arrives about 5 days late and preliminary is made after 2 ([paper](https://www.nature.com/articles/s41597-026-07096-4)).
- **The infrared sources are named:** GridSat B1 and NOAA Climate Prediction Center (CPC) data (see Inputs). This updates the 2026-11-27 PERSIANN-CDR run.

## Hosts

| Host | Type and operator | Own copy? | Products | Newest data seen |
|---|---|---|---|---|
| [data.chc.ucsb.edu](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/) | Producer's own data site (CHC); acts as the archive of record (my inference: no page names one) | Yes; server location and backups not found | Final RNL and SAT; preliminary SAT | [RNL](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/rnl/2026/) and [SAT](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/sat/2026/) final: 2026-10-31; [SAT preliminary](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/prelim/sat/2026/): 2026-11-25 |
| WFP on Source Cooperative: [RNL](https://source.coop/wfp/chirps-rnl-daily), [SAT](https://source.coop/wfp/chirps-sat-daily) | Shared cloud host; copy processed by the World Food Programme | Yes; storage address names AWS `eu-central-1` (Europe) | RNL and SAT | Both list folders to October 2026. Both pages advertise preliminary data, but neither lists a November folder |
| dynamical.org on [AWS](https://registry.opendata.aws/dynamical-ucsb-chc-chirps/): [final](https://dynamical.org/catalog/ucsb-chc-chirps-analysis-final/), [preliminary](https://dynamical.org/catalog/ucsb-chc-chirps-analysis-preliminary/) | Shared cloud host; reformatted copy made by dynamical.org, with storage from AWS Open Data | Yes; AWS `us-west-2` (US West). Final values are rounded | Final RNL; preliminary SAT from 2025. No final SAT found | Final complete to 2026-08-31 in its [September 15 report](https://dynamical.org/catalog/ucsb-chc-chirps-analysis-final/validation/). Newest dates now: not checked |
| Google Earth Engine: [RNL](https://developers.google.com/earth-engine/datasets/catalog/UCSB-CHC_CHIRPS_V3_DAILY_RNL), [SAT](https://developers.google.com/earth-engine/datasets/catalog/UCSB-CHC_CHIRPS_V3_DAILY_SAT) | Shared cloud catalog; Google's copy of CHC data | Yes (my inference); location not stated | RNL and SAT; preliminary or final not stated | Both pages: 2026-10-31. Collections not opened |
| [Hugging Face](https://huggingface.co/datasets/aaguilar90/chirps-v3-daily-rnl) | Shared host; copy under a personal account. The CGIAR Climate Data Hub's code uses it | Yes; location not stated. Precision changed | RNL | 2026-10-31 |
| [Climate Engine (SAT page)](https://climateengine.org/datasets/climatehydrology/chirpssat_daily_4800/) | Viewer; names Earth Engine's SAT collection | No sign of one | SAT; its menu also lists RNL | Page says 1998–present |
| [CHC viewer](https://ewx3.chc.ucsb.edu/ewx/index.html) (Early Warning Explorer) | Producer's own viewer | Separate storage not stated | v3.0 final and preliminary. No daily step on the default layer, the only one checked | 5-day data to 2026-10-31 |
| [USGS viewer](https://earlywarning.usgs.gov/fews/ewx/index.html) (Early Warning Explorer) | USGS viewer | Separate storage not stated | "CHIRPS", no version. No daily step on the default layer, the only one checked | 5-day data to 2026-10-31 |
| [USGS product page](https://earlywarning.usgs.gov/fews/product/175) and [server](https://edcintl.cr.usgs.gov/downloads/sciweb1/shared/fews/web/global/monthly/chirps/final/downloads/monthly/) | USGS copy of CHC data | Yes for monthly; 5-day storage not checked; location not stated | Monthly and 5-day downloads, **no daily** | Monthly: October 2026 |
| [IRI Data Library](https://iridl.ldeo.columbia.edu/SOURCES/.UCSB/.CHIRPS/.v3p0) | Shared library (Columbia University) | Unknown | v3 address exists; daily not confirmed | Needs a sign-in. IRI [expected](https://iri.columbia.edu/resources/data-library/sunset/) to shut down fully by the end of October 2026 |

- **Other hosts:** I found no v3 daily copy at [Digital Earth Africa](https://docs.digitalearthafrica.org/en/latest/data_specs/CHIRPS_specs.html) (its docs say v2). [ClimateSERV](https://climateserv.servirglobal.net/help) appears to be v2 ([rOpenSci](https://docs.ropensci.org/chirps/index.html) says v2 only; its help page gives v2's 50°S–50°N coverage). Searches for copies at Copernicus, ScienceBase, Planetary Computer and NASA's GES DISC found none, but I didn't search those catalogs directly.
- **DOI (both):** [10.15780/G2JQ0P](https://api.datacite.org/dois/10.15780/G2JQ0P) redirects to CHC's v3 page, which covers both daily products. The DOI record says only "3.0" and has no description, so it doesn't name the daily products. Coverage of them is implied, not stated. The publisher is UCSB.
- **Copies may be out of date:** CHC's [RNL](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/rnl/2026/) and [SAT](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/sat/2026/) final files for 2026 carry November 2026 stamps in the rows checked. I found no reason for this, and I didn't compare any copy with CHC's files.

## Inputs

It is a blend, not one instrument or a station compilation. All inputs apply to both products except the daily splitting data. **No overall share is published for any input.**

- **Infrared:** [CHC's paper](https://www.nature.com/articles/s41597-026-07096-4) names two archives: GridSat B1 (1981–present, 3-hourly) and CPC (2000–present, half-hourly).
  - GridSat B1 supplies 1981–2000, adjusted to match CPC. CPC for 2001–2022 was the main basis for developing the method.
  - The operational feed since 2023, and where CHC downloads either archive, were not found. CHC's viewer lists experimental "CCD-B1" and "CCD-CPC" layers, but they don't answer this.
- **ERA5 as gap filler:** preliminary ERA5 replaced missing infrared for 1981–2022. From 2023, gaps are −9999. Missing CHIRP3 land values were 20%, 4%, 0.5% and 0.4% in the 1980s, 1990s, 2000s and 2010s ([paper](https://www.nature.com/articles/s41597-026-07096-4)). These are not ERA5's share of CHIRPS, which also uses gauges. So SAT also contains some ERA5 before 2023.
- **CHPclim v2 (1991–2020):** uses more than 84,000 gauge normals, elevation, IMERG V06 Final and CHPclim v1. CHC's documents disagree on how many normals came from the Global Precipitation Climatology Centre (GPCC): about 80,000 ([README](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/README-CHIRPSv3.0.txt)) or about 72,000 ([paper](https://www.nature.com/articles/s41597-026-07096-4)).
- **IMERG V06 Final** also sets how far each gauge's influence reaches. The infrared-to-rain step uses CHPclim v2; v2 of CHIRPS used NASA's TMPA.
- **Gauges, December 2024** ([paper, Table 3](https://publikationen.bibliothek.kit.edu/1000193110/180890259)): 21,528 unique monthly stations, 17,882 for final 5-day totals and 12,290 for preliminary. The source lists overlap, so **these counts are not shares:**
  - **Global:** GHCNv4 12,000; GHCN-Daily 6,600; GTS 6,400; GSOD 5,400; MCDW 2,000. Of these, only GHCN-Daily, GTS and GSOD are marked for preliminary use. GSOD has since ended; the [README](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/README-CHIRPSv3.0.txt) now lists its successor, SSOD, for preliminary.
  - **National and regional:** for example, Brazil's CEMADEN 2,300, Germany's DWD 1,872, Canada 842 and Mexico 800. All of these except Canada are marked for preliminary use.
  - **Number of sources:** the README says more than 90; the paper says 29 for final. Neither explains the difference.
- **RNL splitting data:** ERA5 from ECMWF. The version used (preliminary or final ERA5) and the supplier were not found. The gap-filling note above doesn't establish either.
- **SAT splitting data:** CHC says IMERG Late V07. NASA says Late now runs the V07 algorithm on GPROF V08 input, with [possible discontinuities](https://gpm.nasa.gov/data/news/imerg-v08-transition-schedule), and [stays that way](https://gpm.nasa.gov/data/news/update-imerg-v08-transition-schedule-aug-2026) until Late moves to V08, no sooner than winter 2026. The earlier IMERG run dates this to March 2026. SAT therefore probably uses the hybrid data (my inference). I found no CHC statement about it.

## Method

1. **Satellite estimate (CHIRP3, both):** hours with cloud tops colder than 235 K are multiplied by a slope based on CHPclim v2. A correction and a dry mask follow ([paper](https://www.nature.com/articles/s41597-026-07096-4)).
2. **Gauge blending (both):** ratios from the five nearest stations, capped at 3, adjust CHIRP3. The adjusted and unadjusted versions are then averaged by weight. Even a gauge inside the grid cell gets at most 80% of the weight (through the adjusted version). CHIRPS is made at 5-day and monthly steps, and the 5-day totals are rescaled to match the monthly total.
3. **Daily split (both):** daily value = (that day's ERA5 or IMERG rain ÷ its 5-day total) × the CHIRPS 5-day total. If ERA5 or IMERG totals zero but CHIRPS doesn't, the total is split evenly, which can create false runs of wet days. RNL and SAT have the same 5-day totals ([readme](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/readme.txt)). How missing values are handled was not found. NCAR's [guide](https://climatedataguide.ucar.edu/climate-data/chirps-climate-hazards-infrared-precipitation-station-data-version-3) says days are split by cold-cloud share. I followed CHC instead.

**Measured or computed (both):** the measured inputs are gauge readings, which CHC then corrects for wind loss, and the infrared observations. Every CHIRPS grid value is computed, including all daily values. ERA5 rain comes from a model, and IMERG is a satellite estimate.

**Preliminary or final:** both use the same CHIRP3 inputs, but preliminary has fewer gauges. Preliminary daily starts in January 2025 and should be replaced by final.

| Reported fact | Result |
|---|---|
| 0.05° land grid, 60°S–60°N (both) | Confirmed in the [paper](https://www.nature.com/articles/s41597-026-07096-4). The daily readme confirms 0.05° but doesn't give the latitude limits. ERA5 (about 0.25°) and IMERG (0.1°) are interpolated, so the daily timing isn't truly 0.05° |
| RNL starts January 1981 | Confirmed: the readme says 1981, and the [first file](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/rnl/1981/) is 1981-01-01 |
| SAT starts June 2000 | Contradicted: 1998-01-01 |
| Preliminary about 2 days after each 5-day period (SAT) | Confirmed as the schedule (2nd, 7th, 12th, 17th, 22nd and 27th). [Files](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/prelim/sat/2026/) for the last October period and four of five November periods have on-time stamps. November 1–5 is stamped two days late |
| Final in the third week of the next month (both) | Confirmed as "typically". The paper's [Table 5](https://www.nature.com/articles/s41597-026-07096-4/tables/5) says after the second week. October 2026 files are stamped November 13 (RNL) and 18 (SAT), but stamps on rewritten files can't show first release |

The sixth period of each month covers its last 3–6 days. Daily files are made in batches at each 5-day update, not every day. The split uses UTC days, but gauge reporting times vary. CHC recommends 5-day or monthly totals where possible and doesn't favor RNL or SAT.

**Other versions:**
- **v2:** covers 50°S–50°N and splits days with CFSv2. December 2026 is its last month of operation.
- **CHIRP:** has no gauges.
- **5-day and monthly files:** these are the main CHIRPS products; the daily files are made from the 5-day totals.
- **v3.0 release:** CHC says January 1, 2025. The [USGS page](https://earlywarning.usgs.gov/fews/product/175) says it was public as of December 6, 2024. That page still describes v2 inputs (TRMM 3B42 and CFSv2), so don't use it for the v3 method.

## Organizations (both products)

| Organization | Role |
|---|---|
| CHC, UC Santa Barbara | Produces, maintains and hosts the dataset ([README](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/README-CHIRPSv3.0.txt), [UCSB](https://news.ucsb.edu/2026/022614/new-rainfall-dataset-enhances-global-monitoring-extreme-weather)). The code is in IDL, a commercial language, and CHC [hosts it](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/diagnostics/chirps-v3.code.tar) |
| USGS (EROS) | Collaborates; has a CHIRPS user team; serves 5-day and monthly files. The paper credits a USGS cooperative agreement |
| FEWS NET | Collaborates and is credited with funding. The README places it under the State Department. No source found says State pays for production |
| Gauge providers | Supply data: NOAA, national weather services, GPCC, Karlsruhe Institute of Technology, Florida State University and others. A NASA MEaSUREs grant led by the University of Arizona and a UCAR partnership (EMNP) helped improve the station archive |
| NASA; ECMWF; NOAA | Produce IMERG; ERA5; and the two infrared archives and several gauge datasets |
| WFP, dynamical.org, Google, AWS, Source Cooperative | Copy, process or host data. I found no production role for them |
| Contractors and production computers | None found. USAID, NASA and NOAA are listed as funders [for v2 only](https://web.archive.org/web/20261004052556/https://wiki.chc.ucsb.edu/CHIRPS_FAQ); I found no v3 source naming USAID |

## What this means for the four statements

"Supports" means evidence for the statement as worded.

| Finding | Product | RRS-1 (two or more independent copies) | D-2 (storage is a single point of failure) | DIRS-3 (depends on outside feeds) | DIRS-4 (needs outside processing) |
|---|---|---|---|---|---|
| WFP (`eu-central-1`) and dynamical.org (`us-west-2`) hold copies | RNL final | **Supports** (moderate): two stated regions, but rounded values in one, and neither compared with CHC's files | **Partly contradicts** | – | – |
| WFP and Earth Engine hold copies | SAT final | **Partly supports:** separate hosts, but only WFP states its region | **Partly contradicts** | – | – |
| dynamical.org holds a copy; no November data seen at WFP | SAT preliminary | **Partly supports:** CHC's location is unknown | **Partly contradicts** | – | – |
| Copies trace back to CHC; no CHC backup or server location found | Both | **Limits** the support above. CHC does [offer rsync](https://data.chc.ucsb.edu/) for mirroring, but that isn't a copy | **Partly supports:** new data comes only from CHC. No evidence of backups doesn't prove there are none | – | – |
| USGS stores monthly files; DOI record; IRI and the viewers | Both | **Neither:** no separate daily copy shown | **Neither** | – | – |
| 5-day totals use infrared, climatology, gauges and ERA5 gap filling (1981–2022) | Both | – | – | **Supports** (high) | **Partly supports:** others process some inputs |
| Days are split with ERA5 or IMERG Late; preliminary daily relies on IMERG because ERA5 arrives too late | RNL: ERA5; SAT: IMERG | – | – | **Supports** (high) | **Partly supports:** ECMWF and NASA compute these inputs |
| IMERG Late now uses GPROF V08 input | SAT | – | – | **Supports** (moderate): a supplier's change probably reaches SAT | **Partly supports** |
| September and October 2025 final data had no GHCN-v4 or GSOD gauges, after the US government shutdown and GSOD's end ([CHC, saved December 2025](https://web.archive.org/web/20251211190411/https://wiki.chc.ucsb.edu/CHIRPS_Reality_Checks)) | Both | – | – | **Supports** (moderate): missing feeds changed the inputs, but CHC still produced the data. CHC's [monthly files](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/monthly/global/tifs/) for October–December 2025 are now stamped 2026-11-02. September's is still 2025-10-15, so it probably hasn't been redone (my inference). Stamps can't show whether gauges were added | – |
| CHC makes the dataset; the computers it uses aren't named | Both | – | – | – | **No direct evidence** either way. IDL is a software dependency |

The grid, release schedule and version differences add no separate evidence for these four statements.

## Gaps

- **CHC holds these answers (ask CHC):** server location and backups, its infrared download sources and feed since 2023, the ERA5 version and supplier, its production computers, how missing values are handled, and the reason for the November 2026 stamps. Its code archive may answer some of these, but I didn't open it. None has a published due date.
- **Gauge shares:** CHC posts monthly station lists, which I didn't open. They could give shares without double counting.
- **Copies:** not compared with CHC's files. Google can say where Earth Engine stores data, and opening its SAT collection would settle the 1981 date.
- **IRI:** an automatic permission check refused a saved copy of its sign-in-only page, so I didn't retry it or open a second IRI address. Both are in `needs-approval.md`.
- **By hand:** The live Reality Checks page matters most, because it may say whether the missing 2025 gauges were added later.

## Sources

**CHC**
- [CHC, CHIRPS v3 daily readme, 2026](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/readme.txt)
- [CHC, CHIRPS v3.0 README, 2026](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/README-CHIRPSv3.0.txt)
- [CHC, CHIRPS v3 page](https://www.chc.ucsb.edu/data/chirps3)
- [CHC, CHIRPS v2 page](https://www.chc.ucsb.edu/data/chirps)
- [Funk et al., CHIRPS version 3, Scientific Data, 2026](https://www.nature.com/articles/s41597-026-07096-4)
- [Funk et al., Table 5, 2026](https://www.nature.com/articles/s41597-026-07096-4/tables/5)
- [Funk et al., KIT copy of the same paper (Table 3), 2026](https://publikationen.bibliothek.kit.edu/1000193110/180890259)
- [CHC data server home page](https://data.chc.ucsb.edu/)
- [CHC, daily preliminary folder](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/prelim/)
- [CHC, preliminary SAT 2026 files](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/prelim/sat/2026/)
- [CHC, final RNL 1981 files](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/rnl/1981/)
- [CHC, final RNL 2026 files](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/rnl/2026/)
- [CHC, final SAT folder](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/sat/)
- [CHC, final SAT 1998 files](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/sat/1998/)
- [CHC, final SAT 2000 files](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/sat/2000/)
- [CHC, final SAT 2026 files](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/sat/2026/)
- [CHC, monthly v3.0 files](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/monthly/global/tifs/)
- [CHC, Reality Checks, saved 2025-12-11](https://web.archive.org/web/20251211190411/https://wiki.chc.ucsb.edu/CHIRPS_Reality_Checks)
- [CHC, CHIRPS FAQ (v2), saved 2026-10-04](https://web.archive.org/web/20261004052556/https://wiki.chc.ucsb.edu/CHIRPS_FAQ)
- [CHC, Early Warning Explorer](https://ewx3.chc.ucsb.edu/ewx/index.html)
- [UCSB, CHIRPS v3 news, 2026](https://news.ucsb.edu/2026/022614/new-rainfall-dataset-enhances-global-monitoring-extreme-weather)

**Copies and catalogs**
- [WFP, RNL on Source Cooperative, 2026](https://source.coop/wfp/chirps-rnl-daily)
- [WFP, SAT on Source Cooperative, 2026](https://source.coop/wfp/chirps-sat-daily)
- [AWS Open Data Registry, dynamical.org CHIRPS](https://registry.opendata.aws/dynamical-ucsb-chc-chirps/)
- [dynamical.org, CHIRPS final](https://dynamical.org/catalog/ucsb-chc-chirps-analysis-final/)
- [dynamical.org, CHIRPS final validation report, 2026](https://dynamical.org/catalog/ucsb-chc-chirps-analysis-final/validation/) (first part only)
- [dynamical.org, CHIRPS preliminary](https://dynamical.org/catalog/ucsb-chc-chirps-analysis-preliminary/)
- [Google Earth Engine, RNL](https://developers.google.com/earth-engine/datasets/catalog/UCSB-CHC_CHIRPS_V3_DAILY_RNL)
- [Google Earth Engine, SAT](https://developers.google.com/earth-engine/datasets/catalog/UCSB-CHC_CHIRPS_V3_DAILY_SAT) (description from a fetch helper's short quotes)
- [Hugging Face, RNL copy](https://huggingface.co/datasets/aaguilar90/chirps-v3-daily-rnl)
- [Climate Engine, SAT](https://climateengine.org/datasets/climatehydrology/chirpssat_daily_4800/) (page elements only)
- [USGS, CHIRPS 3.0 product page](https://earlywarning.usgs.gov/fews/product/175)
- [USGS, monthly CHIRPS files](https://edcintl.cr.usgs.gov/downloads/sciweb1/shared/fews/web/global/monthly/chirps/final/downloads/monthly/)
- [USGS, Early Warning Explorer](https://earlywarning.usgs.gov/fews/ewx/index.html)
- [IRI, Data Library v3 address](https://iridl.ldeo.columbia.edu/SOURCES/.UCSB/.CHIRPS/.v3p0) (sign-in page only)
- [IRI, Data Library sunset notice, 2026](https://iri.columbia.edu/resources/data-library/sunset/)
- [Digital Earth Africa, CHIRPS specifications](https://docs.digitalearthafrica.org/en/latest/data_specs/CHIRPS_specs.html)
- [ClimateSERV, help page](https://climateserv.servirglobal.net/help)
- [rOpenSci, chirps package](https://docs.ropensci.org/chirps/index.html)
- [DataCite, DOI record, 2025](https://api.datacite.org/dois/10.15780/G2JQ0P)

**Other**
- [NASA, IMERG V08 transition schedule, April 2026](https://gpm.nasa.gov/data/news/imerg-v08-transition-schedule)
- [NASA, IMERG V08 schedule update, August 2026](https://gpm.nasa.gov/data/news/update-imerg-v08-transition-schedule-aug-2026)
- [NCAR Climate Data Guide, CHIRPS v3](https://climatedataguide.ucar.edu/climate-data/chirps-climate-hazards-infrared-precipitation-station-data-version-3)
