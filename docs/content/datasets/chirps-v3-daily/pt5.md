**Direct answer.** One input has already been hit, and the dataset's own files show it: the US gauge feeds. NOAA ended its Global Summary of the Day (GSOD) on 29 August 2025, and the October–November 2025 government shutdown cut GHCN-v4. CHC left both out of the September and October 2025 Final products, and its monthly station lists drop by about 3,000 US stations in those months. Two other events have happened, but neither is expected to affect current production:
- GridSat-B1 paused in 2025. It has since caught up, and CHIRP3 uses it only for 1981–2000.
- ERA5 had short data-store and ERA5T problems in 2024–2025, both now fixed.

Three changes are emerging:
- IMERG Late's switch to V08, "no sooner than winter of 2026", with no plan published by CHC for SAT;
- the GTS shutdown planned for 2033;
- the move of Meteosat imaging to the new Meteosat-12 satellite.

CHIRPS v2 ends in December 2026. Of the substitutes, only TAMSAT (Africa only) and CMORPH-CDR and PERSIANN-CDR (slow, monthly to quarterly) avoid both of CHIRPS's daily-split inputs, IMERG and ERA5. **Overall confidence: moderate-high.** Operators' notices and CHC's own files agree. Why the South Korean and Brazilian station counts fell is not stated anywhere.

## Inputs, rated

| Input (used by) | What happened, Jan 2024–Dec 2026 | Status | Rating | Shows in CHC's files? |
|---|---|---|---|---|
| **US gauges: GSOD, GHCN-v4, GHCN-Daily** (both products, through station blending) | GSOD "reached end of life on August 29" (2025). NCEI's notice called its successor SSOD "in development"; SSOD Version 2 is now listed (data.gov, last updated March 2026), and GHCN-Daily added SSODv2 in January 2026. US station counts recovered from Nov 2025. GHCN-v4 was unavailable in the Oct–Nov 2025 shutdown ([NCEI](https://www.ncei.noaa.gov/operating-system-upgrade-outage); [CHC R-Checks](https://wiki.chc.ucsb.edu/Chirps_rchecks)). NCEI cut about 10% of staff in Feb 2025 and now warns "Expect delayed data archival" (cloud migration, Nov–Dec 2026) | Enacted; the outage is past | **Imminent / already happening** | **Yes.** US stations number about 8,400–9,000 a month, but 6,326 in 2025-06, 5,394 in 2025-09, 5,457 in 2025-10 and 4,870 in 2026-02. Some Prelim pentads in Nov 2026 lack GHCN-D |
| **Other gauge sources** | South Korea (KMA) fell from about 590 to about 40 stations a month (2025-05/06, and from 2026-03 on). Brazil fell from about 2,100–2,300 (2024) to about 1,500–1,900 (2026); CEMADEN is missing from Prelim since mid-2026. South Africa had about 0 stations in Jan–Feb 2025 | Reasons not stated | Emerging (unexplained losses) | Yes, from the station lists. Africa's total stayed at about 620–830 a month |
| **GTS → WIS2** | The transition began 1 Jan 2025; 90% of Members are to migrate by 2030, and the "entire GTS network" is to be decommissioned in 2033, with gateways meanwhile ([WMO](https://public.wmo.int/media/news/wis2-operational-newsletter)) | Scheduled | Emerging | No; GTS dropouts appear only in single Prelim pentads |
| **GridSat-B1** (CHIRP3 for 1981–2000) | NCEI posted a "pause in operations due to processing delays" (up from Sep to Dec 2025). Files caught up in Feb 2026 and are monthly again. Its HIRS calibration data "ceased in 2024" | Paused, then resumed | No current threat to CHIRPS v3 | Not expected, because the current record uses CPC infrared |
| **CPC merged IR** (CHIRP3 from 2001; both products) | No outage or end notice. The GES DISC copy is current to 30 Nov 2026. CPC is to be folded into other NWS units (news, Feb 2026; "No layoffs") | — | No current threat found | CHC no longer fills infrared gaps after 2022: missing IR shows as -9999 |
| **Geostationary satellites** | GOES-19 became GOES-East on 7 Apr 2025, and had a 2-day all-products outage on 15–17 Jul 2026. GOES-18/19 product distribution failed again in Sept–Oct 2026; durations not read. Himawari-9 failed in Oct 2025, Himawari-8 stood in, and Himawari-9 returned in Nov 2025. Meteosat-12 (MTG) is EUMETSAT's primary satellite at 0°, but the infrared file headers still list Meteosat Second Generation | Replacements done; the move to MTG data is pending | Emerging (MTG) | Not traced at file level |
| **CHPclim v2** | Fixed 1991–2020 climatology; files dated 2025-Jan-31; no update plan | Static | No current threat found | — |
| **ERA5** (RNL) | The legacy data store was decommissioned on 26 Sept 2024. ERA5T for 1–6 Jan 2025 was degraded, then rewritten. ERA5 timeseries were unavailable from 17 Jun to 1 Jul 2026 (ECMWF forum). ERA6's first streams are expected "towards the end of 2027" (Newsletter 188); this has slipped from the "late 2026" an ECMWF forum reply gave in June 2024. "There won't be a brutal end to ERA5". The C3S agreement runs to the end of 2028; the EU budget for 2028–34 is still being proposed | Short disruptions; funding beyond 2028 open | Emerging | Not checked; which ERA5 stream RNL uses isn't stated |
| **IMERG Late V07** (SAT; also the only Prelim daily product) | NASA (6 Aug 2026): V08 Final "more likely" in fall 2026, not yet released. V08 Late/Early "no sooner than winter of 2026"; until then "hybrid" mode. V07C Late daily files run through 2026-11-30. Its microwave inputs are thinning: NOAA-18 was decommissioned in Jun 2025, DMSP data is "best effort" since Jul 2025, AMSR2 was replaced by AMSR3 on 31 Aug 2026, and S-NPP delivery ended on 2 Nov 2026 ([NOAA CLASS](https://www.aev.class.noaa.gov/)). CHC has published no plan for SAT | Scheduled change | Emerging | The CHC READMEs still say "IMERG Late V07"; Prelim files arrive on schedule |

Sources by row: NCEI notices and CHC's R-Checks (US gauges); CHC `global.stationsUsed.v3` monthly files, counted in `work/stations_by_country_month.csv` (counts); WMO newsletter; NCEI GridSat notice (Wayback) and C-ATBD; GES DISC GPM_MERGIR README; CLASS, JMA and EUMETSAT pages; ECMWF forum and Newsletter 188; NASA GPM news (Aug 2026); CHC daily READMEs.

**The dataset's own record, RNL and SAT.** Gauges are blended at the pentad and month level, so station losses reach RNL and SAT equally. CHC's paper says "Daily station blending is not performed".
- **Files present.** Every Final month from 2024.01 to 2026.10 exists for both products.
- **Rewrites.** Final files for 2025.10–2026.09 were rewritten on 9–10 Nov 2026, with no note saying why. The overwritten timestamps hide how late each month first appeared.
- **Preliminary product.** The Preliminary daily product is SAT only ("IMERGv7 is available with sufficiently low latency").
- **Station counts.** Counts by country and month are countable from CHC's files. Counts by source are countable only for Prelim pentads, because the Final lists have no source column.

## Substitutes

| Product | Coverage | Status (Dec 2026) | Shares inputs with CHIRPS v3 Daily |
|---|---|---|---|
| IMERG (NASA) | 60°N–60°S, 0.1°, half-hourly; Early, Late and Final | V07 Final ended 2025-09-30, V08 not yet released; V07 Late runs in hybrid mode | **Yes:** it is SAT's daily input |
| CMORPH-CDR (NOAA NCEI) | 60°S–60°N, 8 km to 0.25°, 1998– | Added monthly; latest month 2026-06; NCEI warns of migration delays | Partly: CPC infrared and microwave; NOAA gauges for bias correction |
| PERSIANN-CDR (UC Irvine / NCEI) | 60°S–60°N, 0.25°, 1983– | Latest file 2026-07-31 | Partly: GridSat-B1 infrared and GPCP |
| MSWEP V3 (GloH2O) | Global, 0.1°, hourly, 1979–, latency about 2 h | Active; CC BY-NC (non-commercial) | **Yes:** ERA5, IMERG, and GHCN-D/GSOD gauges |
| ERA5-Land (C3S) | Land, 0.1°, 1950–, about 5 days behind | Active; shares ERA5's 2025 rewrite | **Yes:** forced by ERA5, which RNL uses |
| TAMSAT (University of Reading) | **Africa only**, 0.0375°, 1983– | Active; issued six times a month | Mostly independent: Meteosat infrared and African gauges |
| CHIRPS v2 (CHC) | 50°S–50°N, 0.05° | **Retiring:** "Its last month of operation will be December 2026" | **Yes:** same producer, gauges and infrared; not independent |

**Confidence: moderate.** Status comes from operators' pages. MSWEP V3 was read from its abstract and operator page only.

## What the findings mean for DIRS-1, DIRS-2, DIRS-3 and DIRS-5

- **DIRS-1 (external calibration service): supported.** SAT depends on NASA's IMERG Late, whose version will change with no published CHC plan. RNL depends on ECMWF's ERA5, with ERA6 as its planned successor.
- **DIRS-2 (aging out or losing funding): supported.** GSOD ended, NCEI lost staff, the GTS ends in 2033, and IMERG's older microwave satellites are retiring (NOAA-18, S-NPP, DMSP best effort). It is contradicted for the geostationary satellites, which were replaced on schedule (GOES-19, Meteosat-12).
- **DIRS-3 (vulnerable feeds): supported, with direct evidence.** The 2025 shutdown removed GHCN-v4 and GSOD from the September and October 2025 Final products, visible in CHC's own station lists. Since CHC stopped filling infrared gaps after 2022, any infrared outage now shows up as missing data.
- **DIRS-5 (no alternative supplier): partly supported.** For gauges, CHC already adds new sources (for example ElCompi in Venezuela, 2025). For a substitute dataset, the near-real-time alternatives mostly share IMERG or ERA5, and CHIRPS v2 ends in December 2026. TAMSAT (Africa only) and CMORPH-CDR are the most independent.

**Overall rating: imminent** for the US gauge feeds (already happening). **Emerging** for IMERG V08, ERA5's funding beyond 2028, the GTS shutdown in 2033, the move to Meteosat-12 data, and the unexplained KMA and CEMADEN losses. **No current threat found** for CPC infrared and CHPclim v2.

## Gaps

- **Unanswered by CHC.** CHC does not say why the KMA, CEMADEN and South African counts fell, why the 2025–2026 Final files were rewritten in Nov 2026, which ERA5 stream RNL uses, or its plan for SAT under V08. CHC holds these answers; ask at chc-help@geog.ucsb.edu.
- **R-Checks after Oct 2025.** The live R-Checks wiki is unreadable from this session, so entries after October 2025 are unread.
- **EUMETSAT plans.** Plans for Meteosat-10 and the Indian Ocean service sit in EUMETSAT's 2024 annual report, which the sandbox refused.
- **EU budget.** The Council's negotiating text (ST 10058/2026) was refused by the sandbox.
- **Budget.** The token budget, not the evidence, ended the research, at 24 of the 50 minutes. No DuckDuckGo gap pass was run.

## Sources

- [Funk et al., CHIRPS v3, Scientific Data, 2026](https://doi.org/10.1038/s41597-026-07096-4)
- [CHC, CHIRPS3 Diagnostics](https://www.chc.ucsb.edu/data/chirps3/diagnostics); [CHC station lists (monthly)](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/diagnostics/list_of_stations_used/monthly/); [CHC, CHIRPS v3 daily readme](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/readme.txt)
- [NASA GPM, Update to the IMERG V08 Transition Schedule, Aug 2026](https://gpm.nasa.gov/data/news/update-imerg-v08-transition-schedule-aug-2026)
- [WMO, WIS2 Operational Newsletter](https://public.wmo.int/media/news/wis2-operational-newsletter)
- [NCEI, operating system upgrade outage / product end-of-life notice (GSOD)](https://www.ncei.noaa.gov/operating-system-upgrade-outage); [NCEI, GridSat-B1 pause notice](https://www.ncei.noaa.gov/node/8286) (read via Wayback)
- [CHC, R-Checks (Sept/Oct 2025 missing station sources)](https://wiki.chc.ucsb.edu/Chirps_rchecks) (read via Wayback copy)
- [NOAA CLASS, satellite data notices (S-NPP, NOAA-18, DMSP, AMSR, GOES-19)](https://www.aev.class.noaa.gov/)
- [EUMETSAT, Meteosat series](https://www.eumetsat.int/our-satellites/meteosat-series)
- [TAMSAT, University of Reading](https://tamsat.org.uk/)
- [ECMWF, Newsletter 188 (ERA6)](https://www.ecmwf.int/en/newsletter/188/news/era6-reanalysis-production)
