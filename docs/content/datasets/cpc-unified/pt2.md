CPC Unified is made in-house at NOAA's Climate Prediction Center. CPC quality-controls the gauge reports with automated checks and grids them by optimal interpolation (OI). For CONUS, a monthly manual check has been added since 2019, run on NCEP's operational "Compute Farm" (NCEP is CPC's own parent). No outside calibration service and no non-NOAA computer or cloud is named for any step. **High confidence for QC; moderate for where the global analysis runs.**

The open problem is documentation, not dependence:
- The processing code is unpublished.
- The README and the papers describe the method but don't give enough to run it.
- Per-country day definitions are "UNCHECKED".
- Real-time files have not visibly been reprocessed.
- No DOI exists for the dataset.

Risk verdicts:
- **P-3 is supported.**
- **DIRS-1 and DIRS-4 are mostly contradicted.**
- **D-4 is contradicted for PSL's netCDF.** It is weakly supported for CPC's headerless binary.

## Processing and quality control

**Collection.**
- CPC receives daily reports over the GTS (the WMO's Global Telecommunication System) and adds its own collections for the US, Mexico, South America and Australia: more than 30,000 stations in 1992–2004, about 17,000 in real time ([CPC slides, 2008](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/Chen_et_al_2008_Daily_Gauge_Anal.pdf)).
  - Other counts cover different periods and subsets, so they don't conflict: 16,000 quality-controlled stations in Chen et al.'s 2008 tests, and 8,000–9,000 a day over CONUS (CPC, 2021).
  - The README's period for the 30K+ figure (1979–2005) also differs from the slides' (1992–2004); that discrepancy was already unresolved in Part 1.
- Some providers check their data before sending. For example, China's ~700 stations "are collected and quality controlled by the Chinese Meteorological" Administration ([Xie et al., 2007](https://journals.ametsoc.org/jhm/article/8/3/607/)).

**Automated QC, run by CPC.**
- "An automated operational system has been established at NOAA' Climate Prediction Center (CPC)" ([Chen, AMS 2008](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/CPC%20GTS%20QC%20AMS2008MingyueChen.pdf)).
- It compares each report with:
  - historical records;
  - nearby stations (a buddy check within 200 km);
  - CMORPH satellite estimates;
  - GFS forecasts.
- A seasonal black list drops stations that report only 0 or undefined for a whole season where the climatology exceeds 1 mm/day. For 1978–2004, 633 stations were black-listed in five or more winters (DJF) and 808 in five or more summers (JJA).
- Reports of "0" get a 0–10 risk index ([CPC draft QC report, 2006](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/CPC%20GTS%20QC%20summary.pdf)).
- Chen et al. (2008) also name radar images ([JGR](https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2007JD009132)).
- CMORPH and GFS are NOAA products used as inputs, which is not DIRS-4 evidence. **High.**

**CONUS procedure (CPC, 2021).**
- Real-time QC "is executed at a NOAA/NWS/NCEP operational IT infrastructure called Compute Farm (CF)". It runs a blacklist, a duplicate check, a buddy check in a one-degree box, and a check against climatology (5 standard deviations, 10 for hurricanes).
- Since January 2019, meteorologists also check each month by hand. They compare against MRMS radar and the NCEI and Iowa State archives, then re-issue the files as "UPDATED".
- The analysis is computed on a 0.125° grid over global land and averaged to 0.25° and 0.5° ([CPC procedure, 2021](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_CONUS/UPDATED/DOCU/CPC_Gauge_Ananalysis_Procedure_final_20210316.pdf)).
- No source says the global product gets the manual QC, or names the machine for the global OI step. Searches for WCOSS (NOAA's operational supercomputer) or an NCEP implementation notice found none. **Moderate.**
- The Compute Farm is NWS/NCEP's, and CPC is part of NCEP, so this is weak DIRS-4 support at most: same-agency IT, not another organization.

**Flags.**
- Users get no per-value flags. Each daily file holds only "analyzed field of daily precipitation in 0.1mm" and the "number of gauges available in each 0.5deg lat/lon grid box".
- The README promises yearly Quality Check Report files of problems "discovered through manual checks by the data producers" ([CPC README](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/PRCP_CU_GAUGE_V1.0GLB_0.50deg_README.txt)). None appears in the [2005](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/V1.0/2005/) or [2024](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/RT/2024/) folders. Supports P-3. **Moderate** (two years checked).

**Day definition.**
- "The EOD time differs from country to country". The end-of-day grid file CPC supplies "is based on very limitted and UNCHECKED information" (README).
- CPC warns of "differing daily ending hours" ([CORe comparison slides](https://cpc.ncep.noaa.gov/products/CORe/pns/eval/CORe_Prcp%20(CUPA)_Comarison_Pingping.pdf)). The UCAR guide notes possible discontinuities at national borders ([Climate Data Guide](https://climatedataguide.ucar.edu/climate-data/cpc-unified-gauge-based-analysis-global-daily-precipitation)).
- No text source gives the end-of-day time for each country.
- CPC's only depiction is a 2014 GrADS map, "Daily Gauge Prec End of Day (EOD) Time" ([CPC EOD map](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/PRCP_CU_GAUGE_V1.0GLB_0.50deg_EOD.gif)). It assigns one hour per country or region. Read approximately from its colors:
  - the US, South America and eastern Siberia fall in the 9–12 band;
  - China, Australia and Indonesia fall in the 21–24 band.
- These are **low-confidence** readings from colors, and CPC itself calls the information "UNCHECKED".
- Supports P-3. **High** for the finding that the day definition is unverified.

**Revision.**
- "RT" files are provisional and "will be reprocessed" (README). Earth Engine also says real-time data are "subject to revision" ([Earth Engine](https://developers.google.com/earth-engine/datasets/catalog/NOAA_CPC_Precipitation)).
- Yet every 2024 global file is still an .RT file, last modified about two days after its date (for example 20241231.RT modified 02-Jan-2025). No global reprocessing is visible.
- CONUS alone has a documented "UPDATED" path. Supports P-3. **Moderate.**

## Calibration (DIRS-1)

- **Climatology.** The OI spreads the ratio of each day's rain to a daily climatology. That climatology comes from station harmonics "adjusted by the Parameter-Elevation Regressions on Independent Slopes Model (PRISM) monthly precipitation climatology" ([Xie et al., 2007](https://journals.ametsoc.org/jhm/article/8/3/607/)); CONUS uses PRISM split into days (CPC, 2021). These are fixed outside fields, not a service someone has to keep running.
- **Undercatch.** Xie et al. name wind undercatch as a source of low bias but don't apply a correction. No source says CPC Unified corrects for it.
- **Known low bias.** CPC says raw CUPA (its internal name for this gauge analysis) has "non-negligible" bias, mostly too low. For its CORe product it makes a separate version scaled to GPCC monthly V2022; nothing says the public files are adjusted ([CORe slides](https://cpc.ncep.noaa.gov/products/CORe/pns/eval/CORe_Prcp%20(CUPA)_Comarison_Pingping.pdf)).
- **Outside services.** Nothing links the dataset to an outside calibration service, to WMO gauge intercomparisons, to Regional Instrument Centres, or to calibration of networks abroad.
  - For context on the input networks only: the GHCN-Daily Part 8 run found a WMO letter (May 26, 2026) citing "only nine" accredited Regional Instrument Centres. WMO's list of Oct 29, 2026 marks eight.
- **US gauges.** Their calibration (USCRN by NOAA's ATDD, whose parent lab ARL is proposed for closure) is upstream in the input networks; see the [GHCN-Daily Part 8 run](dataset.html?id=ghcn-daily&part=8). It is a risk to the inputs, not to this dataset's own processing.
- DIRS-1 is contradicted for the dataset itself. **Moderate** (this rests on absence after targeted searches).

## Software and computers (DIRS-4, P-3)

| Piece | Owner and runner | Published? | Risk |
|---|---|---|---|
| Global GTS QC | CPC ("established at" CPC) | Described in a 2006 draft report and a 2008 AMS paper; code unpublished | P-3 supports; DIRS-4 contradicts |
| CONUS real-time QC | CPC, on NWS/NCEP's Compute Farm | Described (CPC, 2021); unpublished | DIRS-4 weak (same agency); P-3 supports |
| OI gridding | CPC; machine not named | Described in papers only (Xie 2007; Chen 2008) | P-3 supports |
| Read sample (27-line Fortran 77), byte-swap program, GrADS .ctl | CPC | On CPC's DOCU folder; no license line | reading aids, not processing code |
| GitHub | CPC's org has 20 repositories, none for gauge analysis or OI ([GitHub](https://github.com/orgs/noaa-nws-cpc/repositories)) | — | P-3 supports |

No compiler, commercial package (such as IDL), cloud platform or non-NOAA center is named for any step. **Moderate.**

## Documentation (P-3)

None of these sources would let a newcomer run the processing:
- **CPC README:** files, grid and byte order only. It sends the reader to the papers for the method.
- **PSL page:** a one-line description of OI and "See CPC's data docs" ([PSL](https://psl.noaa.gov/data/gridded/data.cpc.globalprecip.html)).
- **UCAR guide:** one paragraph.
- **Xie et al. (2007) and Chen et al. (2008):** the algorithm without code. Xie chose the number of harmonics by hand.
- **CPC's 2021 document:** gives the most numbers (about 7 stations within the search radius; 4–10 stations used per point; the 50% buddy-check rule; 5 standard deviations). It leaves the buddy threshold unstated, and the problem-station list is internal.

No station list, climatology files or OI parameters are published. Supports P-3. **High.**

The 2021 document says the analysis interpolates "departures" from climatology, while Xie et al. (2007) and Chen et al. (2008) say it interpolates the ratio to climatology. This is unresolved.

## FAIR rating of each format and route

| Format and route | Findable | Accessible | Interoperable | Reusable | Rating | D-4 |
|---|---|---|---|---|---|---|
| PSL netCDF4 over HTTPS, THREDDS, OPeNDAP | **fails**: no dataset DOI. Catalog entries exist (data.gov, NCEI ISO) but are thin: "No description", "ID not available", ending 2023-05-30 | passes: DAP2, HTTP and NetcdfSubset, no login | mostly passes: Conventions "CF-1.0", units "mm"; no standard_name on precip | passes: "Usage Restrictions: None", CC0 on data.gov, papers cited | partly FAIR | contradicts |
| CPC flat binary (+ GrADS .ctl) over HTTPS | **fails**: no DOI or catalog record | passes: plain HTTPS directory, no login | partial: headerless little-endian 720×360 float, rain in 0.1 mm/day plus `gnum`, undef -999.0; needs the README or the .ctl (free GrADS, Python or Fortran can read it) | **fails**: no license statement | partly FAIR (weakest) | weakly supports (undocumented in-file; not proprietary) |
| APDRC (Univ. of Hawaii) | — | **fails**: its CPC page and data paths return HTTP 404 (2026-12-01); a 2025 saved copy shows it re-served PSL's files | — | — | non-FAIR now (unconfirmed) | n/a |
| Google Earth Engine | Earth Engine catalog entry; only the paper's DOI | **fails**: "please register for Earth Engine access" (Google account); commercial and government operational users are charged | data as image bands `precipitation`, `num_gauges` inside a proprietary platform; 2006 onward only | "without restriction on use or distribution" | partly FAIR | the platform needs proprietary software |

Sources by row: PSL row ([OPeNDAP header](https://psl.noaa.gov/thredds/dodsC/Datasets/cpc_global_precip/precip.2020.nc.das), [THREDDS services](https://psl.noaa.gov/thredds/catalog/Datasets/cpc_global_precip/catalog.html?dataset=Datasets/cpc_global_precip/precip.2020.nc), [PSL page](https://psl.noaa.gov/data/gridded/data.cpc.globalprecip.html), [data.gov](https://catalog.data.gov/dataset/cpc-global-prcp-v1-0), [NCEI ISO](https://www.ncei.noaa.gov/access/metadata/landing-page/bin/iso?id=gov.noaa.psl.dataset.CPC_GLOBAL_PRCP_V1.0)); CPC row ([.ctl](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/RT/PRCP_CU_GAUGE_V1.0GLB_0.50deg.lnx.RT.ctl), README, [listing](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/)); APDRC row ([saved copy, 2025](https://web.archive.org/web/20250524100441/https://apdrc.soest.hawaii.edu/datadoc/cpc_precip.php), [host root](https://apdrc.soest.hawaii.edu/)); Earth Engine row ([catalog](https://developers.google.com/earth-engine/datasets/catalog/NOAA_CPC_Precipitation), [noncommercial terms](https://earthengine.google.com/noncommercial/)).

**No DOI.** DataCite holds only a third-party 2018 deposit of CONUS monthly means and user deposits ([DataCite](https://api.datacite.org/dois?query=%22CPC+Unified%22+precipitation&page%5Bsize%5D=25)). The UCAR guide lists "Dataset DOIs" as None. **Moderate**, because two pages of DataCite results failed to download.

None of the open routes needs proprietary software; only Earth Engine does. Note that CPC gives rain in 0.1 mm/day while PSL gives mm.

## Gaps

- **Where the global analysis runs:** the machine for the global QC and OI is not named. CPC holds this.
- **Day boundaries:** per-country end-of-day times are published only as the "UNCHECKED" EOD binary file and its 2014 map. The binary was not decoded, so the hours above are color readings.
- **Climatology:** which one the global product uses outside East Asia and CONUS is unconfirmed (Chen et al. 2002 is a lead).
- **Manual QC:** whether the global product gets the manual QC, and whether QCR files exist for other years, is not established.
- **APDRC:** its current service could not be confirmed (only 404s and a 2026-02 status snapshot).
- **Earth Engine:** fee amounts were not read.
- **Budget:** the time and token limits, not saturation, ended the research.

## Sources

- [CPC, Global gauge analysis README (2010)](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/PRCP_CU_GAUGE_V1.0GLB_0.50deg_README.txt)
- [CPC, A Conceptual Description of the CPC Gauge Analysis Procedure (2021)](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_CONUS/UPDATED/DOCU/CPC_Gauge_Ananalysis_Procedure_final_20210316.pdf)
- [Chen, M., Quality Control of Daily Precipitation Reports at NOAA/CPC, AMS (2008)](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/CPC%20GTS%20QC%20AMS2008MingyueChen.pdf)
- [CPC, Quality Control System for Daily Precipitation Reports from GTS, draft (2006)](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/CPC%20GTS%20QC%20summary.pdf)
- [CPC, CPC Unified Gauge-based Analysis of Global Daily Precipitation, slides (2008)](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/Chen_et_al_2008_Daily_Gauge_Anal.pdf)
- [CPC, CORe Prcp (CUPA) Comparison, slides](https://cpc.ncep.noaa.gov/products/CORe/pns/eval/CORe_Prcp%20(CUPA)_Comarison_Pingping.pdf)
- [CPC, GAUGE_GLB DOCU listing](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/); [V1.0/2005 listing](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/V1.0/2005/); [RT/2024 listing](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/RT/2024/); [GAUGE_GLB listing](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/)
- [CPC, Daily Gauge Prec End of Day (EOD) Time map (2014)](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/PRCP_CU_GAUGE_V1.0GLB_0.50deg_EOD.gif) (image, read by eye)
- [CPC, RT GrADS .ctl](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/RT/PRCP_CU_GAUGE_V1.0GLB_0.50deg.lnx.RT.ctl); [F77 read sample](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/PRCP_CU_GAUGE_V1.0GLB_0.50deg_F77_read_sample.f); [byte-swap program](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/SWAP_BYTE_CPC_UNI_GAG_ANAL.lnx.f)
- [CPC, New OLR Data note (2023)](https://ftp.cpc.ncep.noaa.gov/precip/CBO_V1/READ_ME/CPC_New_OLR_20230907.pdf)
- [NWS, Service Change Notice 18-51 (CCPA)](https://www.weather.gov/media/notification/pdfs/scn18-51ccpa_aaa.pdf)
- [NOAA CPC GitHub organization](https://github.com/orgs/noaa-nws-cpc/repositories)

- [Xie et al., A Gauge-Based Analysis of Daily Precipitation over East Asia, JHM (2007)](https://journals.ametsoc.org/jhm/article/8/3/607/)
- [Chen et al., Assessing objective techniques for gauge-based analyses of global daily precipitation, JGR (2008)](https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2007JD009132)

- [PSL, CPC Global Unified Gauge-Based Analysis of Daily Precipitation](https://psl.noaa.gov/data/gridded/data.cpc.globalprecip.html); [THREDDS catalog](https://psl.noaa.gov/thredds/catalog/Datasets/cpc_global_precip/catalog.html); [precip.2020.nc services](https://psl.noaa.gov/thredds/catalog/Datasets/cpc_global_precip/catalog.html?dataset=Datasets/cpc_global_precip/precip.2020.nc); [OPeNDAP DAS](https://psl.noaa.gov/thredds/dodsC/Datasets/cpc_global_precip/precip.2020.nc.das); [downloads directory](https://downloads.psl.noaa.gov/Datasets/cpc_global_precip/)
- [data.gov, CPC GLOBAL PRCP V1.0](https://catalog.data.gov/dataset/cpc-global-prcp-v1-0); [NCEI ISO metadata](https://www.ncei.noaa.gov/access/metadata/landing-page/bin/iso?id=gov.noaa.psl.dataset.CPC_GLOBAL_PRCP_V1.0)
- [Google, Earth Engine catalog: NOAA/CPC/Precipitation](https://developers.google.com/earth-engine/datasets/catalog/NOAA_CPC_Precipitation); [Earth Engine noncommercial use](https://earthengine.google.com/noncommercial/)
- [APDRC datadoc (Wayback, 2025-05-24)](https://web.archive.org/web/20250524100441/https://apdrc.soest.hawaii.edu/datadoc/cpc_precip.php); [APDRC host root](https://apdrc.soest.hawaii.edu/); [APDRC server status (Wayback, 2026-02-13)](https://web.archive.org/web/20260213002821/http://apdrc.soest.hawaii.edu/server_status/server_status.php)
- [DataCite API, "CPC Unified" precipitation](https://api.datacite.org/dois?query=%22CPC+Unified%22+precipitation&page%5Bsize%5D=25); [DataCite API, title search](https://api.datacite.org/dois?query=titles.title%3A%28CPC+AND+gauge+AND+daily+AND+precipitation%29&page%5Bsize%5D=25)
- [UCAR, Climate Data Guide: CPC Unified (2025)](https://climatedataguide.ucar.edu/climate-data/cpc-unified-gauge-based-analysis-global-daily-precipitation)

- [GHCN-Daily infrastructure Part 8 (2026-11-23), citing ARL's USCRN page](https://www.arl.noaa.gov/news-pubs/arl-news-stories/uscrn-at-arl/) (the earlier run's answer; ARL's page returned 403 here)
