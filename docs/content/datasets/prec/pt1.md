**Answer.** NOAA's Climate Prediction Center (CPC) makes both datasets. PREC/L is a gridded analysis of rain-gauge reports over land. PREC/O, the ocean part, is a statistical reconstruction. PREC joins the two into a global field. CPC keeps the full record (1948 to 2026) as binary files on its own server. NOAA PSL in Boulder converts them to netCDF and serves the only other complete copy. Both datasets were still being extended monthly as of December 2026; PSL's files run through **October 2026**. Every other place (ERDDAP, data.gov, NCEI's catalog) only lists or passes on PSL's files. Neither dataset has a DOI of its own, and neither has an archive copy at NCEI. **Confidence: high** for the hosts and the producer, **moderate** for the update cadence.

## Hosts (all = PREC/L and PREC unless marked)

| Host | URL | Stores or passes on | Kind | Complete and current? |
|---|---|---|---|---|
| CPC server | [ftp.cpc.ncep.noaa.gov/precip/50yr/](https://ftp.cpc.ncep.noaa.gov/precip/50yr/) (`gauge/` = PREC/L; `land_ocean/` = PREC) | **Stores** yearly binary files, 1948–2026 | Producer's own site | Full record. The 2026 files were rewritten 02-Dec-2026. The last month inside them wasn't read (the yearly files are a fixed size). |
| PSL download server and THREDDS/OPeNDAP | [downloads.psl.noaa.gov/Datasets/precl/](https://downloads.psl.noaa.gov/Datasets/precl/), [/prec/](https://downloads.psl.noaa.gov/Datasets/prec/); [THREDDS precl](https://psl.noaa.gov/thredds/catalog/Datasets/precl/catalog.html), [THREDDS prec](https://psl.noaa.gov/thredds/catalog/Datasets/prec/catalog.html) | **Stores** netCDF copies converted from CPC's files | Copy of the producer's data (another NOAA lab) | Complete. Jan 1948 to **Oct 2026**; files modified 2026-11-03. |
| PSL dataset pages | [data.precl.html](https://psl.noaa.gov/data/gridded/data.precl.html), [data.prec.html](https://psl.noaa.gov/data/gridded/data.prec.html) | Lists only (links to THREDDS and downloads) | Host's landing page | The specification sections load with JavaScript and weren't read. |
| ERDDAP (upwell) | [upwell.pfeg.noaa.gov/erddap, search "precl"](https://upwell.pfeg.noaa.gov/erddap/search/index.html?searchFor=precl) | **Passes on** PSL's OPeNDAP files | Pass-through | 12 PREC/L datasets and the PREC anomaly, to 2026-10-01. Two 0.5° titles wrongly say "1948-2012". |
| data.gov | [PREC/L](https://catalog.data.gov/dataset/precipitation-reconstruction-over-land-prec-l), [PREC](https://catalog.data.gov/dataset/precipitation-reconstruction-prec) | Lists only (links to PSL) | Catalog | Metadata end 2023-04-01 (stale; "Catalog Last Checked: August 02, 2026") |
| NCEI | [Geoportal PREC/L record](https://www.ncei.noaa.gov/metadata/geoportal/rest/metadata/item/gov.noaa.psl.dataset.Precipitation_Reconstruction_over_Land_PRECL) | Lists only (harvested from PSL's metadata; links to PSL) | Catalog, **no archived copy** | Metadata end 2023-04-01 |
| IRI Data Library | [iridl …/.CPC/.PRECL/](https://iridl.ldeo.columbia.edu/SOURCES/.NOAA/.NCEP/.CPC/.PRECL/) | Stored its own copy of PREC/L v1p0 at 0.5°, 2.5° and 1.0° | Copy (third party) | Unknown now: the page requires sign-in. A Sept 2024 saved copy shows "Last updated: … 26 Jun 2015". IRI's May 21, 2026 update says the full shutdown "will most likely happen by the end of October 2026, possibly earlier". |
| Cloud (AWS, Earth Engine) | none found | — | — | — |

[CPC aboutProduct.txt](https://ftp.cpc.ncep.noaa.gov/precip/50yr/gauge/0.5deg/format_bin_lnx/aboutProduct.txt); [CPC 50yr/gauge listing](https://ftp.cpc.ncep.noaa.gov/precip/50yr/gauge/); [PSL DAS, PREC](https://psl.noaa.gov/thredds/dodsC/Datasets/prec/precip.mon.anom.nc.das); [PSL DAS, PREC/L 0.5°](https://psl.noaa.gov/thredds/dodsC/Datasets/precl/0.5deg/precip.mon.mean.0.5x0.5.nc.das); [ERDDAP PREC info](https://upwell.pfeg.noaa.gov/erddap/info/noaa_psl_073c_dc5d_113f/index.csv); [PSL ISO metadata](https://data.noaa.gov/waf/NOAA/oar/esrl/psd/iso/xml/Precipitation_Reconstruction_over_Land_PRECL.xml); [IRI saved copy, 2024](https://web.archive.org/web/20240912220155/https://iridl.ldeo.columbia.edu/SOURCES/.NOAA/.NCEP/.CPC/.PRECL/).

- **Archive of record: none in the formal sense.** No NCEI deposit was found, so CPC's own server is the de facto record. PSL's netCDF copy is the one the catalogs point to. *High.*
- **Resolutions:**
  - PREC/L is 0.5°, 1.0° and 2.5° on both CPC's server and PSL's. CPC's README says "1.5 deg" instead of 1.0°. The servers' folders outweigh it; no 1.5° files were seen.
  - PREC is 2.5° only.
  - Both servers publish PREC as **monthly anomalies only**. PSL also has a 1991–2020 mean.
  - *High.*
- **DOI:** none found for either dataset. The first page of DataCite results and every catalog record lack one. *Moderate:* this rests on searches.
- The time ranges were computed from the files' `actual_range` (1297320–1987632 hours since 1800-01-01 = 1948-01 to 2026-10). ERDDAP's `time_coverage_end` of 2026-10-01 matches.

## Kind of dataset and inputs

- **PREC/L is a gridded gauge analysis.**
  - **Method:** optimum interpolation of gauge reports at "over 17,000 stations" from GHCN version 2 (NOAA/NCDC) and CPC's CAMS. It is made on a 0.5° grid, then averaged to the coarser grids ([CPC README](https://ftp.cpc.ncep.noaa.gov/precip/50yr/gauge/0.5deg/format_bin_lnx/aboutProduct.txt)).
  - **Inputs after 2009:** "the station reports are only from the CAMS", because GHCN v2 has few recent reports. No source says PREC/L moved to GHCN-Monthly v4; the README, PSL and data.gov still name v2.
  - **Shares:** published only as station counts. GHCN2 peaks at about 17,000 stations in 1970. Of the more than 23,000 stations in the combined set, 17,493 met the analysis's requirements. Of 5,652 CAMS stations, 1,976 were judged independent and added ([Chen et al. 2002](https://ftp.cpc.ncep.noaa.gov/precip/50yr/land_ocean/format_bin/2002-JHM.pdf); a subagent's "5652 added" was corrected against the text).
  - *High.*
- **PREC/O is a statistical reconstruction.**
  - **EOF modes** come from the satellite-based OPI estimates for **1979–1998**: the first 8 global modes for each season, plus 4 residual modes over the Atlantic.
  - **Gauge observations** over islands and land are projected onto those modes ([CPC README](https://ftp.cpc.ncep.noaa.gov/precip/50yr/gauge/0.5deg/format_bin_lnx/aboutProduct.txt); [Chen et al. 2003 AMS preprint](https://ams.confex.com/ams/pdfpapers/54461.pdf)).
  - An older CPC page also names COADS ship present-weather reports as an ocean input ([CPC 50-yr page](https://www.cpc.ncep.noaa.gov/products/global_precip/html/wpage.50yrrec.html)).
  - Version 1.0 is current. *High.*
- **PREC combines the two.** It is a reconstruction over the ocean and a gauge analysis over land.

## Method and updates

- **Measured and computed values.**
  - Measured: only the station reports.
  - Computed: every grid value. PREC/L values are interpolated. PREC/O values are reconstructed from fixed 1979–1998 OPI modes; no satellite data enter after training.
- **Joining:** no source found says how PREC/L and PREC/O are joined at coasts.
- **Monthly production (PREC/L).** CPC's process steps are:
  1. take "the CAMS monthly station reports" from CPC operations storage;
  2. grid them;
  3. copy the results to `/cpc/data` and to CPC's ftp server.
- **Still extended (PREC/L and PREC).** *Moderate* confidence:
  - CPC's 2026 files were rewritten on 02-Dec-2026, and each earlier year was rewritten in early January of the next year.
  - PSL's files took in October 2026 on 3 November.
  - PSL's metadata gives the status "ongoing".
  - No written schedule or lag was found; a monthly update with about a one-month lag is inferred from these dates.

## Organizations

- **CPC (NWS/NCEP) produces both.** It runs the processing, owns the CAMS input, and keeps the full record on its server. Its README calls the dataset "The CPC Monthly PRECipitation REConstruction data set (PREC)", and its contact is CPC's Mingyue Chen.
- **PSL (OAR) converts and hosts.** Its netCDF history reads "created 01/2011 by CAS Converted to chunked, deflated NetCDF4 2014/09". It runs the THREDDS and download servers and writes the catalog metadata that data.gov and NCEI harvest.
- **The producer conflict is settled: CPC.** PSL's files name NOAA/PSL or ESRL/PSD as "institution", which describes the conversion, not the production.
- **NCEI (formerly NCDC)** is the source of GHCN v2, which matters for 1948–2009 only. It holds catalog records only.
- **Cooperative institutes and contractors:** no current tie found. The 2003–04 papers list the lead author under RS Information Systems, Inc. at CPC. A CPC readme naming CICS/ESSIC belongs to a different reconstruction (Tom Smith, 5°, 1900–2008), not PREC.

## Against the R* statements

| Finding | RRS-1 (two or more geographically independent copies) | D-2 (storage single point of failure) | DIRS-3 (external data feeds) | DIRS-4 (outside processing infrastructure) |
|---|---|---|---|---|
| CPC (Maryland) and PSL (Colorado) each hold the full record (all) | **Supports**: two copies, in two states, run by two line offices | **Contradicts** for the files | — | — |
| PSL's copy is converted from CPC's and stops when CPC stops (all) | Weakens: not independent in production | Supports for the production chain | — | — |
| ERDDAP, data.gov and NCEI only list or pass on PSL's files; no NCEI deposit; no cloud copy (all) | **Contradicts** counting them as copies | **Supports**: no archive copy outside the two NOAA labs | — | — |
| IRI copy of PREC/L, last updated 2015, behind sign-in, shutdown expected by end of Oct 2026 (PREC/L) | Little or no support (a stale third copy, likely gone) | — | — | — |
| After 2009 the land input is CAMS only (PREC/L) | — | — | **Supports**: one station feed. CAMS is CPC's own system; its upstream reports were not traced here | — |
| OPI modes fixed from 1979–1998; no live satellite feed (PREC/O) | — | — | **Contradicts** for satellite feeds | — |
| GHCN v2 from NCEI, used to 2009 (PREC/L) | — | — | Supports only for the historical part | — |
| Processing runs on CPC's own operations paths and ftp server; PSL converts on its own servers (all) | — | — | — | **Contradicts** |

## Conflicts and corrections

- **Resolution:** CPC's README says 1.5° where both servers have 1.0°. I rely on the servers.
- **Temporal end:** the catalogs give 2023-04-01, while PSL's files and ERDDAP run to 2026-10. The catalog metadata is stale: PSL's ISO record carries a 2013-02-05 revision date. In the same way, the PREC/L 0.5° and 1.0° files say `data_modified` 2019-02-25 although they hold data to October 2026. Trust the time axis, not these attributes.
- **Institution:** PSL's attributes name NOAA/PSL (or ESRL/PSD), while CPC's README names CPC. The attributes describe the netCDF conversion.

## Gaps

- **Last month in CPC's own 2026 files:** not read. CPC holds it; reading the binary files or a CPC monthly notice would settle it.
- **Coasts and PREC/O updates:** how the land and ocean parts are joined, and whether PREC/O re-projects each new month's gauges, are not documented in what was read. The likely source is the PREC/O journal paper, which wasn't located.
- **CPC Unified and CMAP:** this run didn't research how they differ, for lack of time.
- **IRI's current holdings:** behind a sign-in wall.
- **Not opened:** `ftp2.psl.noaa.gov`. A NOAA OneStop record for PREC was seen only as a search result.

## Sources

- [CPC, aboutProduct.txt (PREC/PREC/L README)](https://ftp.cpc.ncep.noaa.gov/precip/50yr/gauge/0.5deg/format_bin_lnx/aboutProduct.txt)
- [CPC, /precip/50yr/gauge/ listing](https://ftp.cpc.ncep.noaa.gov/precip/50yr/gauge/)
- [CPC, PREC/L 0.5° file listing](https://ftp.cpc.ncep.noaa.gov/precip/50yr/gauge/0.5deg/format_bin_lnx/)
- [CPC, PREC/L 2.5° file listing](https://ftp.cpc.ncep.noaa.gov/precip/50yr/gauge/2.5deg/format_bin/)
- [CPC, PREC land_ocean file listing](https://ftp.cpc.ncep.noaa.gov/precip/50yr/land_ocean/format_bin/)
- [CPC, PREC anomaly GrADS descriptor](https://ftp.cpc.ncep.noaa.gov/precip/50yr/land_ocean/format_bin/prec_monthly_anom_v1.0.sgi.ctl)
- [Chen, Xie, Janowiak and Arkin 2002, J. Hydrometeorology (CPC copy)](https://ftp.cpc.ncep.noaa.gov/precip/50yr/land_ocean/format_bin/2002-JHM.pdf)
- [Chen et al. 2003, AMS preprint on the ocean reconstruction](https://ams.confex.com/ams/pdfpapers/54461.pdf)
- [CPC, 50-Year Reconstruction page](https://www.cpc.ncep.noaa.gov/products/global_precip/html/wpage.50yrrec.html)
- [PSL, /Datasets/prec download listing](https://downloads.psl.noaa.gov/Datasets/prec/)
- [PSL, /Datasets/precl download listing](https://downloads.psl.noaa.gov/Datasets/precl/)
- [PSL, OPeNDAP DAS, PREC anomaly](https://psl.noaa.gov/thredds/dodsC/Datasets/prec/precip.mon.anom.nc.das)
- [PSL, OPeNDAP DAS, PREC/L 0.5°](https://psl.noaa.gov/thredds/dodsC/Datasets/precl/0.5deg/precip.mon.mean.0.5x0.5.nc.das)
- [PSL, THREDDS catalog, precl](https://psl.noaa.gov/thredds/catalog/Datasets/precl/catalog.html)
- [PSL, THREDDS catalog, prec](https://psl.noaa.gov/thredds/catalog/Datasets/prec/catalog.html)
- [PSL, ISO metadata for PREC/L](https://data.noaa.gov/waf/NOAA/oar/esrl/psd/iso/xml/Precipitation_Reconstruction_over_Land_PRECL.xml)
- [ERDDAP upwell, PREC/L 0.5° info](https://upwell.pfeg.noaa.gov/erddap/info/noaa_psl_2c99_8fee_49a3/index.csv)
- [ERDDAP upwell, PREC anomaly info](https://upwell.pfeg.noaa.gov/erddap/info/noaa_psl_073c_dc5d_113f/index.csv)
- [ERDDAP upwell, PREC/L 1.0° info](https://upwell.pfeg.noaa.gov/erddap/info/noaa_psl_1f1a_69f6_9291/index.html)
- [ERDDAP upwell, search for "precl"](https://upwell.pfeg.noaa.gov/erddap/search/index.html?searchFor=precl)
- [data.gov, PREC/L entry](https://catalog.data.gov/dataset/precipitation-reconstruction-over-land-prec-l)
- [data.gov, PREC entry](https://catalog.data.gov/dataset/precipitation-reconstruction-prec)
- [NCEI Geoportal, PREC/L record](https://www.ncei.noaa.gov/metadata/geoportal/rest/metadata/item/gov.noaa.psl.dataset.Precipitation_Reconstruction_over_Land_PRECL)
- [DataCite API search, "precipitation reconstruction"](https://api.datacite.org/dois?query=%22precipitation%20reconstruction%22)
- [IRI Data Library, PRECL entry (live: sign-in page)](https://iridl.ldeo.columbia.edu/SOURCES/.NOAA/.NCEP/.CPC/.PRECL/)
- [IRI Data Library, PRECL entry (Wayback copy, 2024-09-12)](https://web.archive.org/web/20240912220155/https://iridl.ldeo.columbia.edu/SOURCES/.NOAA/.NCEP/.CPC/.PRECL/)
- [IRI, Data Library sunset notice](https://iri.columbia.edu/resources/data-library/sunset/)
