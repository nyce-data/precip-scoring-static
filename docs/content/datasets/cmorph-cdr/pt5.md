**Overall: imminent (moderate confidence).** Two of CMORPH-CDR's own inputs show losses that have already happened:
- **Ocean reference:** CPC's real-time GPCP pentads, named in the C-ATBD as the ocean bias-correction reference, hold only missing values from late June 2025, and no file has been posted since 4 Aug 2025.
- **Microwave retrievals:** in NASA's catalog, GPROF retrievals for two of the three DMSP SSMIS imagers (F17, F18) stop on 28 Feb 2026. NOAA-19's MHS retrievals ended in June 2025.

The CDR's own files can't show any of this. Every file from 2020 to June 2026 carries the same fixed platform list, which still names TRMM, AMSR-E and FY-3B, and there is no per-sensor or sample-count field. The record itself is still complete and monthly through June 2026, apart from 18 missing 30-minute days at NCEI and AWS. Substitutes exist, but the closest ones share CMORPH's microwave sensors, the CPC merged IR, the CPC gauges or GPCP, so they aren't independent.

## What the CDR uses, and what its own record shows

- **Sensors used since 2021 aren't published.** NCEI's technical note says only that "CMORPH v1.0 data from January 1, 2021 to present now uses the NASA GPROF data", after NESDIS retired MSPPS ([NCEI, technical note 01B-23](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Precipitation-CMORPH/TechnicalNote_01B-23.pdf)). OSPO stopped MSPPS on 4 Mar 2021 ([OSPO, 2021](https://ospo.noaa.gov/data/messages/2021/03/MSG_20210303_1824.html)). Neither names the sensors, the GPROF version or the delivery route (PPS or another). **High.**
- **File metadata is boilerplate.** Daily files for 15 Jan 2020, 2021, 2024 and 2026, 15 Jul 2025 and 15 Jun 2026 all read `platform = "DMSP 5D-2/F13, … DMSP 5D-3/F18, NOAA-15, … NOAA-19, AQUA, TRMM, MetOp-A, MetOp-B, FY-3B"` and `instrument = "SSM/I, AMSU-B, AMSR-E, TMI, MHS, MWRI"`. The `source` attribute says "all available sensors" ([NCEI CMORPH-CDR daily files](https://www.ncei.noaa.gov/data/cmorph-high-resolution-global-precipitation-estimates/access/daily/0.25deg/)). AMSR2, GMI, ATMS, SSMIS and Metop-C appear nowhere, so whether the CDR uses AMSR2, GMI or ATMS is **not published**. Each sensor's share is not published either, and it can't be counted from the files. **High** for what the files say.
- **No missing days in the daily record.** Daily 0.25° is complete from Jan 2023 to Jun 2026. Months were posted in batches until mid-2025 (Feb–Aug 2024 all on 28 Nov 2024; Sep 2024–Feb 2025 all on 10 Jun 2025). Since Nov 2025 they have come monthly, about 4–5 months behind; June 2026 was posted 11 Nov 2026. That is longer than the "3–4 months" stated in the brief and in the PERSIANN-CDR earlier run; the posting dates are what this answer relies on (counted from NCEI's listings, `work/raw/sa1/month_counts.txt`). **High.**
- **Gaps at the archive, not at CPC.** NCEI's 30-minute 8-km June 2026 folder has 12 of 30 days, and April 2026 lacks the 2nd ([NCEI listing](https://www.ncei.noaa.gov/data/cmorph-high-resolution-global-precipitation-estimates/access/30min/8km/2026/06/)). The AWS copy has the same 12 days ([NODD AWS listing](https://noaa-cdr-precip-cmorph-pds.s3.amazonaws.com/?list-type=2&prefix=data/30min/8km/2026/06/&delimiter=/)). CPC's hand-off folder holds every day ([CPC CDR_CMORPH](https://ftp.cpc.ncep.noaa.gov/precip/CDR_CMORPH/)). Part 1 found the same gap; it is still unfilled on 6 Dec 2026. **High.**

## Inputs: events, ratings and whether the CDR shows them

| Input | What happened (Jan 2024–Dec 2026) | Status | Used by the CDR? | Shows in the CDR's record? | Rating |
|---|---|---|---|---|---|
| DMSP SSMIS (F16–F18) | Cutoff reversed; delivery uncertain after 30 Sep 2026 (earlier run). **New:** NASA's catalog has no F17 or F18 GPROF after 28 Feb 2026, though their L1C data run to 1 Dec 2026; F16 GPROF V08B continues. From 1 Oct 2026, FNMOC sends F-16/17/18 SSMIS to NOAA under new filenames with some products dropped (OSPO, via the GPCP earlier run) | catalog fact; cause not stated | Listed (F16–F18) | No | **Imminent** |
| AMSU-B/MHS, NOAA POES | POES data ended June 2025 (earlier run); NOAA-19 MHS GPROF ends 16 Jun 2025, with no V08 | enacted | Listed (NOAA-15 to -19) | No | **Imminent** (already happened) |
| MHS, EUMETSAT Metop | Metop-B GPROF current to Dec 2026; Metop-C standard GPROF stops 18 Aug 2026 in the catalog, which matches NASA's alert "GPROF STD data recalled from Aug 19, 2026" (title only, via the GPCP earlier run): a recall, not necessarily a lost sensor. The successor MWS (Metop-SG-A1) had a 183 GHz anomaly in March 2026 | catalog fact; anomaly reported | Listed (MetOp-A, -B); Metop-C not listed | No | **Emerging** |
| Suomi NPP ATMS | Data delivery ended 2 Nov 2026 (NOAA CLASS, via the CHIRPS v3 earlier run); NOAA-20 ATMS GPROF continues | enacted | Not published | No | Imminent for the sensor; CDR use unknown |
| AMSR2 (GCOM-W) | NASA's NRT AMSR2, including GPROF swaths, ended 1 Sep 2025; NOAA's feed ends Sep 2026 (satellite earlier run); NOAA CLASS gives AMSR2 replaced by AMSR3 on 31 Aug 2026 (CHIRPS v3 earlier run). The one-day difference is unresolved. GPROF V08 AMSR2 is current to 29 Nov 2026 | enacted | Not published | No | Imminent for the feeds; CDR use unknown |
| GMI (GPM) | GPROF current; unfunded after FY2026 (earlier run) | proposed | Not published | No | **Emerging** |
| Geostationary IR and CPC 4-km merged IR | Active, 1998 to present, with GOES-19, Meteosat-11 and Himawari-9; record extended to 1998 in June 2025 | no disruption | Yes (motion) | n/a | **No current threat found** |
| Other groups' retrievals (MSPPS, GPROF, FY-3B MWRI) | MSPPS retired 4 Mar 2021; FY-3B MWRI off since 3 Sep 2019; GPROF V07 L2 ended 1 Mar 2026, replaced by V08 | enacted, before or at the window's start | Yes (GPROF since 2021) | No | No current threat beyond the sensors above |
| CPC Unified gauges (land) | Current to 5 Dec 2026; regional losses since Jan 2025 (France, Central Europe, Indonesia, Iraq), about 1.5–2% of gauges: about 110 each for France, Central Europe and Africa/Iraq and about 50 for Indonesia, counted from CPC's files by the earlier run (CPC publishes no counts) | happening | Yes | Not visible (no gauge counts in the files) | **Imminent**, small |
| GPCP pentads (ocean) | Real-time pentads all missing from 2025 pentad 35 (about 20–24 Jun 2025); last file 2025 pentad 43, dated 4 Aug 2025; no 2026 file. GPCP_PEN V2.2 stops in 2021 | happening; no notice | Yes (C-ATBD; the archived code reads `gpcp_pen_v2.2`) | No: CDR months to June 2026 were still posted, so the replacement reference isn't stated | **Imminent** |

Sources by row: SSMIS ([CMR F17](https://cmr.earthdata.nasa.gov/search/granules.json?short_name=GPM_2AGPROFF17SSMIS&sort_key=-start_date&page_size=3), [CMR F18](https://cmr.earthdata.nasa.gov/search/granules.json?short_name=GPM_2AGPROFF18SSMIS&sort_key=-start_date&page_size=3), [CMR L1C F17](https://cmr.earthdata.nasa.gov/search/granules.json?short_name=GPM_1CF17SSMIS&sort_key=-start_date&page_size=2)); POES, Metop, ATMS and GMI ([CMR GPROF collections](https://cmr.earthdata.nasa.gov/search/collections.json?short_name[]=GPM_2AGPROFF17SSMIS&short_name[]=GPM_2AGPROFF16SSMIS&short_name[]=GPM_2AGPROFMETOPCMHS&short_name[]=GPM_2AGPROFNOAA19MHS&short_name[]=GPM_2AGPROFGCOMWAMSR2&short_name[]=GPM_2AGPROFNPPATMS&short_name[]=GPM_2AGPROFNOAA20ATMS&short_name[]=GPM_2AGPROFGPMGMI&page_size=50), [ECMWF/EUMETSAT MWS](https://www.ecmwf.int/en/elibrary/81742-nwp-assessment-eps-sg-mws-ecmwf)); AMSR2 ([NASA Earthdata, 2025](https://www.earthdata.nasa.gov/data/alerts-outages/updates-amsr2-nrt-datasets-end-sept-1-2025), [CMR AMSR2](https://cmr.earthdata.nasa.gov/search/collections.json?short_name[]=GPM_2AGPROFGCOMW1AMSR2&short_name[]=GPM_2AGPROFNOAA21ATMS&short_name[]=GPM_2AGPROFF19SSMIS&page_size=50)); IR ([NASA GES DISC, GPM_MERGIR](https://www.earthdata.nasa.gov/data/catalog/ges-disc-gpm-mergir-1)); FY-3B ([NSMC](https://nsmc.org.cn/nsmc/en/news/100334.html)); gauges ([CPC RT listing](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/RT/2026/)); GPCP ([C-ATBD](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Precipitation-CMORPH/AlgorithmDescription_01B-23.pdf), [GPCP_PEN_RT listing](https://ftp.cpc.ncep.noaa.gov/precip/GPCP_PEN_RT/data/), [README](https://ftp.cpc.ncep.noaa.gov/precip/GPCP_PEN_RT/gpcp_pen_rt.README)). "Earlier run" means the satellite, CPC Unified and GPCP runs named in the question. The all-missing pentads were decoded by sa3's script (`work/raw/sa3/scripts/pen_stats.py`); only pentads 35 and 43 were decoded.

**Confidence.** The GPCP pentad gap is **moderate**: the listing and decoded files are direct, but no CPC statement ties the gap to the CDR or says what replaced it. The F17/F18 GPROF end is **moderate**: it comes from catalog records only, and whether CPC takes GPROF from PPS isn't stated. The checker found NASA notices that may explain it, seen as search snippets only and not read:
- a GPM "F17 SSMIS data processing hold" for a 37V-channel anomaly;
- V08 reprocessing starting with data day 1 Mar 2026;
- an Earthdata alert, "All L3 GPROF Data for GPM v08 Are Being Recalled" (1 Oct 2026).

Snippets also say Metop-C's MHS data were degraded during manoeuvres in 2026 (OSPO). The catalog rows above may therefore reflect processing holds rather than lost sensors.

## Replacements and backups for failed inputs

- **Microwave sensors:** for POES MHS and SSMIS, the remaining GPROF streams are Metop-B MHS, NOAA-20 ATMS, GMI, AMSR2 (still processed in V08) and F16 SSMIS. Their successors are MWS on Metop-SG-A1, which is degraded at 183 GHz ([ECMWF/EUMETSAT](https://www.ecmwf.int/en/elibrary/81742-nwp-assessment-eps-sg-mws-ecmwf)), and AMSR3 from JAXA ([NASA Earthdata, 2025](https://www.earthdata.nasa.gov/data/alerts-outages/updates-amsr2-nrt-datasets-end-sept-1-2025)). No source says the CDR has added any of them.
- **Sounder retrievals:** STAR names MiRS as MSPPS's successor for CMORPH ([NOAA STAR](https://www.star.nesdis.noaa.gov/portfolio/detail_MSPPS.php)), but the CDR switched to GPROF instead.
- **Ocean reference:** none is named. Candidates on the record are GPCP V2.3 monthly at NCEI (final through Aug 2026; [NCEI](https://www.ncei.noaa.gov/data/global-precipitation-climatology-project-gpcp-monthly/access/2026/)) and GPCP 1DD v1.3 (through 31 Aug 2026). GPCP V3.3 monthly stops at Dec 2025 ([GES DISC](https://measures.gesdisc.eosdis.nasa.gov/data/GPCP/GPCPMON.3.3/2025/)).

## Substitutes for CMORPH-CDR (status on 6 Dec 2026)

| Product | Coverage | Latest data | Shares with CMORPH-CDR | Independent? |
|---|---|---|---|---|
| IMERG Final | 0.1°, 30 min, 1998– | V07 Final ended 30 Sep 2025; V08 Final expected "fall of 2026", not found by 6 Dec | GPROF sensors; CPC 4-km merged IR | No |
| GSMaP v8 | 0.1°, hourly, 1998– | 5 Dec 2026 per a WebFetch extract of Earth Engine; a search snippet says 30 Apr 2026 and that a v9 exists (unresolved) | Same microwave constellation; gauge product uses "NOAA/CPC gauge measurement" | No |
| PERSIANN-CDR | 0.25°, daily, 1983– | 31 Jul 2026 | Adjusted to GPCP monthly v2.3 (IR from GridSat-B1, not CPC) | Partly |
| GPCP daily 1DD v1.3 | 1°, daily, 1996– | 31 Aug 2026 | GPCP itself; SSMIS and geostationary IR | No |
| CHIRPS | land, 50°S–50°N, 0.05° | v2 ends after Dec 2026; v3 continues | v3 uses CPC infrared | Partly |
| MSWEP V3 | 0.1°, 1979–present | current (2–3 h latency), CC BY-NC 4.0 | Inputs not named on the producer page | Unknown |
| ERA5 | reanalysis, 0.25°, 1940– | about 5 days behind; C3S agreement to 2028 | No satellite precipitation retrievals | Yes (different method) |

Sources by row: [NASA Earthdata IMERG V08](https://www.earthdata.nasa.gov/data/alerts-outages/transition-gpm-imerg-products-v08), [GPM V08 schedule](https://gpm.nasa.gov/data/news/update-imerg-v08-transition-schedule-aug-2026); [Earth Engine GSMaP v8](https://developers.google.com/earth-engine/datasets/catalog/JAXA_GPM_L3_GSMaP_v8_operational); [NCEI PERSIANN-CDR 2026](https://www.ncei.noaa.gov/data/precipitation-persiann/access/2026/) and the PERSIANN-CDR earlier run ([NCEI ERDDAP](https://www.ncei.noaa.gov/erddap/griddap/cdr_persiann_by_time_lon_lat.html)); [NCEI GPCP daily 2026](https://www.ncei.noaa.gov/data/global-precipitation-climatology-project-gpcp-daily/access/2026/); [CHC CHIRPS](https://chc.ucsb.edu/data/chirps), [CHC CHIRPS v3](https://www.chc.ucsb.edu/data/chirps3); [GloH2O MSWEP](https://www.gloh2o.org/mswep/); ERA5 from the CHIRPS v3 earlier run. Read through WebFetch only: GSMaP, CHIRPS, MSWEP and the GPM schedule page.

**For a CDR-quality, 8-km, 30-minute record back to 1998, only IMERG Final comes close, and its Final run has had no new months since Sep 2025.** For 0.25° daily climate use, PERSIANN-CDR and GPCP daily are current to mid-2026. **Moderate.**

## Against the DIRS criteria

- **DIRS-1 (external calibration service): partly supported.** No outside calibration service is used (Part 2), but the ocean bias correction rests on an experimental CPC pentad product, itself adjusted to provisional GPCP monthly, and that product stopped in mid-2025.
- **DIRS-2 (platforms aging out or losing funding): supported.** POES has ended, DMSP is uncertain, Suomi NPP is ending, FY-3B is off, the GPM funding gap is proposed, and the MHS successor is degraded.
- **DIRS-3 (upstream feeds vulnerable): supported.** The GPCP real-time pentads stopped, F17/F18 GPROF is missing from Mar 2026, NASA's AMSR2 NRT ended, and NCEI and AWS lack 18 of June's 30-minute days.
- **DIRS-5 (no alternative supplier): mixed.** It is contradicted for the dataset, since several substitutes are current. It is partly supported for independence, since most share its sensors, IR, CPC gauges or GPCP, and IMERG Final is between versions.

## Gaps

- **Not published:** which sensors, GPROF stream and version the CDR uses since 2021, and what replaced the GPCP pentads after June 2025. CPC holds both. Ask `cdr-ipt-cmorph@noaa.gov` or CPC (P. Xie); the answer would settle q1 and the pentad question.
- **Not explained:** why F17/F18 GPROF stops after 28 Feb 2026. PPS holds the answer (server listings or a notice).
- **Not found:** EUMETSAT's own Metop-B end-of-life date (its 2021 page was cut off in the browser); GSMaP details from JAXA (EORC site down on 6 Dec); MSWEP V3's input list.

## Sources

- [NCEI, CMORPH-CDR technical note 01B-23](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Precipitation-CMORPH/TechnicalNote_01B-23.pdf)
- [NCEI, CMORPH-CDR C-ATBD 01B-23](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Precipitation-CMORPH/AlgorithmDescription_01B-23.pdf)
- [NCEI, CMORPH-CDR daily 0.25° files and listings](https://www.ncei.noaa.gov/data/cmorph-high-resolution-global-precipitation-estimates/access/daily/0.25deg/)
- [NCEI, CMORPH-CDR 30-min 8-km June 2026 listing](https://www.ncei.noaa.gov/data/cmorph-high-resolution-global-precipitation-estimates/access/30min/8km/2026/06/)
- [NOAA NODD on AWS, CMORPH-CDR June 2026 listing](https://noaa-cdr-precip-cmorph-pds.s3.amazonaws.com/?list-type=2&prefix=data/30min/8km/2026/06/&delimiter=/)
- [NOAA CPC, CDR_CMORPH hand-off folder](https://ftp.cpc.ncep.noaa.gov/precip/CDR_CMORPH/)
- [NOAA CPC, GPCP_PEN_RT data listing](https://ftp.cpc.ncep.noaa.gov/precip/GPCP_PEN_RT/data/)
- [NOAA CPC, GPCP_PEN_RT README](https://ftp.cpc.ncep.noaa.gov/precip/GPCP_PEN_RT/gpcp_pen_rt.README)
- [NOAA CPC, CPC Unified RT 2026 listing](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/RT/2026/)
- [NOAA OSPO, MSPPS retirement, 2021](https://ospo.noaa.gov/data/messages/2021/03/MSG_20210303_1824.html)
- [NOAA STAR, MSPPS portfolio](https://www.star.nesdis.noaa.gov/portfolio/detail_MSPPS.php)
- [NASA CMR, GPROF F17 newest granules](https://cmr.earthdata.nasa.gov/search/granules.json?short_name=GPM_2AGPROFF17SSMIS&sort_key=-start_date&page_size=3)
- [NASA CMR, GPROF F18 newest granules](https://cmr.earthdata.nasa.gov/search/granules.json?short_name=GPM_2AGPROFF18SSMIS&sort_key=-start_date&page_size=3)
- [NASA CMR, SSMIS F17 L1C newest granules](https://cmr.earthdata.nasa.gov/search/granules.json?short_name=GPM_1CF17SSMIS&sort_key=-start_date&page_size=2)
- [NASA CMR, GPROF collections](https://cmr.earthdata.nasa.gov/search/collections.json?short_name[]=GPM_2AGPROFF17SSMIS&short_name[]=GPM_2AGPROFF16SSMIS&short_name[]=GPM_2AGPROFMETOPCMHS&short_name[]=GPM_2AGPROFNOAA19MHS&short_name[]=GPM_2AGPROFGCOMWAMSR2&short_name[]=GPM_2AGPROFNPPATMS&short_name[]=GPM_2AGPROFNOAA20ATMS&short_name[]=GPM_2AGPROFGPMGMI&page_size=50)
- [NASA CMR, GPROF AMSR2 collections](https://cmr.earthdata.nasa.gov/search/collections.json?short_name[]=GPM_2AGPROFGCOMW1AMSR2&short_name[]=GPM_2AGPROFNOAA21ATMS&short_name[]=GPM_2AGPROFF19SSMIS&page_size=50)
- [NASA Earthdata, AMSR2 NRT datasets end 1 Sep 2025](https://www.earthdata.nasa.gov/data/alerts-outages/updates-amsr2-nrt-datasets-end-sept-1-2025)
- [NASA GES DISC, GPM_MERGIR catalog page](https://www.earthdata.nasa.gov/data/catalog/ges-disc-gpm-mergir-1)
- [NASA Earthdata, Transition of IMERG to V08, 2026](https://www.earthdata.nasa.gov/data/alerts-outages/transition-gpm-imerg-products-v08)
- [NASA GPM, IMERG V08 schedule update, Aug 2026](https://gpm.nasa.gov/data/news/update-imerg-v08-transition-schedule-aug-2026)
- [ECMWF/EUMETSAT, NWP assessment of EPS-SG MWS](https://www.ecmwf.int/en/elibrary/81742-nwp-assessment-eps-sg-mws-ecmwf) (abstract)
- [NSMC, MWRI service ends on FY-3B](https://nsmc.org.cn/nsmc/en/news/100334.html)
- [NCEI, GPCP monthly 2026 listing](https://www.ncei.noaa.gov/data/global-precipitation-climatology-project-gpcp-monthly/access/2026/)
- [NASA GES DISC, GPCP V3.3 monthly 2025 listing](https://measures.gesdisc.eosdis.nasa.gov/data/GPCP/GPCPMON.3.3/2025/)
- [NCEI, GPCP daily 2026 listing](https://www.ncei.noaa.gov/data/global-precipitation-climatology-project-gpcp-daily/access/2026/)
- [NCEI, PERSIANN-CDR 2026 listing](https://www.ncei.noaa.gov/data/precipitation-persiann/access/2026/)
- [NCEI ERDDAP, PERSIANN-CDR](https://www.ncei.noaa.gov/erddap/griddap/cdr_persiann_by_time_lon_lat.html) (via the PERSIANN-CDR earlier run)
- [Google Earth Engine, GSMaP v8 operational](https://developers.google.com/earth-engine/datasets/catalog/JAXA_GPM_L3_GSMaP_v8_operational)
- [UCSB CHC, CHIRPS](https://chc.ucsb.edu/data/chirps)
- [UCSB CHC, CHIRPS v3](https://www.chc.ucsb.edu/data/chirps3) (via the CHIRPS v3 earlier run)
- [GloH2O, MSWEP](https://www.gloh2o.org/mswep/)
