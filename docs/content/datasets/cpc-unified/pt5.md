**Answer.** The input with a documented, measurable loss is the GTS synoptic feed:
- **France (enacted):** when Météo-France stopped sending its SYNOP reports in the old text format (TAC) on 13 January 2025, about 80 0.5° boxes over France and Corsica lost all their gauges in CPC Unified's own files from that month.
- **Other step losses, cause not found:** the files show similar drops over Switzerland, Austria, Czechia and Slovakia (April 2026), Indonesia (March 2025) and Iraq (2026).

The overall rating is **imminent** (already happening), and the evidence supports DIRS-3 (upstream feeds vulnerable). Confidence is moderate: the losses are counted directly from the dataset's files, but linking them to the TAC-to-BUFR change is my inference, because CPC hasn't said why.

Brazil's INMET network is also failing in places: only 16 of 98 stations in Rio Grande do Sul were working in July 2026 (imminent, supports DIRS-2). The other inputs checked show no current threat (NWS gateway, US feeds other than those earlier runs rated, Mexico, India, Australia, Russia) or only emerging ones (China's new data-export rules, the satellites behind CMORPH). Substitutes exist and are current. But none matches CPC Unified's mix of global coverage, 0.5° grid, gauges only, and 2-day latency. Most also draw on the same GTS reports or on CPC's own gauges, so they aren't independent (DIRS-5 partly supported).

## What the dataset's own files show

CPC Unified's real-time files hold two fields per day: precipitation, and the number of gauges in each 0.5° box. CPC states this in its [README](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/PRCP_CU_GAUGE_V1.0GLB_0.50deg_README.txt) and [control file](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/RT/PRCP_CU_GAUGE_V1.0GLB_0.50deg.lnx.RT.ctl), and the README gives "~17K gauges" for 2006–present. I summed the gauge field on the 15th of every month from January 2023 to November 2026 (47 files from [CPC's FTP site](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/RT/)). I then listed the boxes that had gauges on most days before each drop and on no day after it.

| Region box | 2023 | 2024 | 2025 | 2026 (Jan–Nov) | What changed |
|---|---|---|---|---|---|
| Global | 20,022 | 19,801 | 18,525 | 19,067 | 2025 dip is mostly CONUS |
| Outside CONUS | 8,866 | 8,905 | 8,706 | 8,892 | losses offset by Mexico's gain |
| CONUS | 11,156 | 10,896 | 9,818 | 10,175 | low days Jan–Mar and Jun 2025 (7,327–8,903) |
| Europe | 1,794 | 1,779 | 1,667 | 1,572 | steps in Jan 2025 (France) and Apr 2026 (Central Europe) |
| SE Asia | 278 | 274 | 231 | 220 | step in Mar 2025 (Indonesia) |
| Africa box (incl. Iraq/Arabia) | 650 | 683 | 627 | 571 | 2026 losses mostly Iraq |
| Mexico/Central America | 548 | 750 | 993 | 1,030 | 26–30 on four days in 2023–24; then up |
| South America | 2,378 | 2,205 | 2,013 | 2,341 | single-day dropouts to 381–1,094 |
| Canada | 357 | 348 | 323 | 323 | small fall, cause not found |
| China / Russia–N Asia / India–S Asia / Australia | 879 / 637 / 162 / 310 | 881 / 633 / 163 / 308 | 885 / 630 / 162 / 306 | 883 / 630 / 159 / 306 | flat |

*Sources:* computed from [CPC Unified RT files](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/RT/). Each figure is the mean, over the sampled days, of the gauge counts summed over the boxes in a region (`work/raw/main/cpc_rt_monthly_gnum.csv`; script `work/code/main_monthly_gnum.py`). The region boxes are rough and cross borders. These are entries in the real-time files, not CPC's published station counts; CPC publishes no per-country share.

**Shares.** CPC publishes none by country. Its 2008 slides name "special CPC collections over US, Mexico, S. America, and Australia" and "GTS gauge network elsewhere from ~5,000 stations" ([CPC, Chen et al. 2008](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/Chen_et_al_2008_Daily_Gauge_Anal.pdf)). From the files, the identified losses come to about 110 gauges each for the France and Central Europe steps, about 50 for Indonesia, and about 110 for the Africa/Iraq box. Together that is roughly 1.5–2% of the global count, or 3–4% outside CONUS (my computation from the table).

**Missing and late days.** No day is missing in 2023–2026 (365, 366, 365, and 334 to 30 Nov). Files usually appear 2 days after the data date. Three batches were posted late: Jun 11–19, 2025 (written Jun 25), Jul 11–Aug 3, 2025 (written Aug 7, up to 27 days late) and Oct 22–27, 2025 (written Oct 30, during the federal shutdown). The same batches appear in the CONUS product ([CPC 2025 global listing](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/RT/2025/); [CONUS listing](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_CONUS/RT/2025/)). No cause was found. NCEP Central Operations' duty messages for those windows report only events lasting hours: Boulder gateway degradation on Jun 17, supercomputer network slowness on Jun 20, NOAAPORT delays on Jul 18 and gateway FTP delays on Jul 21 ([NCO messages, Jun 2025](https://web.archive.org/web/20250622020348/https://www.nco.ncep.noaa.gov/status/messages/); [Jul 2025](https://web.archive.org/web/20250726015707/https://www.nco.ncep.noaa.gov/status/messages/); [Oct 2025](https://web.archive.org/web/20251030031443/https://www.nco.ncep.noaa.gov/status/messages/)). **High** confidence on the dates; the cause is unknown. The timestamps might also be reruns rather than first postings.

## Inputs, one by one

| Input | What happened (status) | Rating | DIRS |
|---|---|---|---|
| **GTS SYNOP feed: France** | TAC SYNOP ended 13 Jan 2025, BUFR only ([WMO Operational Newsletter 2025](https://public.wmo.int/media/news/operational-newsletter-2025); confirmed by [ECMWF](https://confluence.ecmwf.int/spaces/TCBUF/pages/28317022/Data+availability)) (enacted). 83 boxes lost from Jan 2025, nearly all over France and Corsica | imminent | supports DIRS-3 |
| **GTS feed: Central Europe, Indonesia, Iraq** | Step losses in the files (Apr 2026, Mar 2025, 2026); no notice found in WMO's newsletters or by search | imminent (happening; cause unknown) | supports DIRS-3 |
| **GTS → WIS2** | 115 Members on WIS 2.0; Chile switched off the GTS, with gateways relaying its data ([WMO, 27 Nov 2026](https://wmo.int/media/news/wmo-members-strengthen-rules-behind-global-data-exchange)) (enacted). Whether CPC's ingest takes relayed or WIS2-only data isn't published | emerging | supports DIRS-3 (risk; no loss seen for Chile) |
| **NWS Telecommunication Gateway** | Outages of hours only (NCO messages above). Retirement of the RA-IV GTS Internet File Service website proposed in June 2025; outcome not found ([NWS PNS 25-35](https://www.weather.gov/media/notification/pdf_2025/pns25-35_updated_ra4-gifs_aaa.pdf)) | no current threat found | contradicts DIRS-3 |
| **Mexico (SMN/CONAGUA)** | 234 of 300 SMN stations operating in Dec 2024 ([ASF audit](https://www.asf.gob.mx/Trans/Informes/IR2024b/Documentos/Auditorias/2024_0103_a.pdf)); CPC's Mexico box rose to about 1,000 | no current threat found | contradicts DIRS-2 |
| **Brazil (INMET)** | Staff union: 2024 budget the lowest ever, stations closing ([Brasil de Fato, Oct 2024](https://www.brasildefato.com.br/?p=608888)). A researchers' survey found only 16 of INMET's 98 stations in Rio Grande do Sul working before the July 2026 storms, unexplained by INMET ([Jornal da Band, Jul 2026](https://www.band.com.br/noticias/jornal-da-band/ultimas/falha-em-83-das-estacoes-do-inmet-afeta-previsao-de-chuvas-no-rs-202607252106)). South America box has dropouts to 381–1,713 on several sampled days, including Jul 15, 2026, but no lasting trend | imminent (operational failures happening) | supports DIRS-2 |
| **China (CMA)** | New Meteorological Data Management Measures with security assessment for data sent abroad ([CMA explanation, Oct 2026](https://hi.cma.gov.cn/xwzx/mtjj/202610/t20261002_8078616.html)) (enacted; GTS exemption not stated); China box flat through Nov 15, 2026 | emerging | supports DIRS-3 (risk only) |
| **India (IMD)** | Public AWS/ARG portal closed around May 2025 ([Down To Earth](https://www.downtoearth.org.in/climate-change/imd-locking-up-its-awsarg-data-portal-hampers-public-weather-alerts-experts)); India box flat | no current threat found | contradicts DIRS-3 |
| **Australia, Russia** | Nothing found; boxes flat | no current threat found | — |
| **WMO observing system** | WMO says about $10 billion of observations are at risk ([Bloomberg via Insurance Journal, Nov 2026](https://www.insurancejournal.com/news/international/2026/11/17/892834.htm)) | emerging | supports DIRS-2 |
| **US feeds beyond COOP/ASOS/USCRN/SNOTEL/CoCoRaHS** | MADIS (carries HADS) dropped FTP on about 21 Apr 2026, same data on HTTPS ([NWS SCN 26-03](https://www.weather.gov/media/notification/pdf_2026/scn26-03_Termination_FTP_on_madis-data.ncep.noaa.gov.pdf)); no HADS notice; RFC hydrologist losses in 2025 not tied to CPC ([Padilla letter](https://www.padilla.senate.gov/wp-content/uploads/12.22.25-Letter-to-USDA-DOC-on-Diminished-Water_Weather-Forecasting-and-Snowpack-Survey-Capacity.pdf), snippet) | no current threat found | contradicts DIRS-2/3 |
| **NCEP/CPC production** | Late batches in 2025, including during the shutdown (above); a NESDIS upgrade was postponed by the shutdown ([OSPO](https://ospo.noaa.gov/data/messages/2025/11/MSG_20251113_1507.html)) | imminent (disruptions happened; no data lost) | supports DIRS-3 |
| **QC satellite field (CMORPH)** | POES data ended 16 Jun 2025 and S-NPP data on 2 Nov 2026 ([NESDIS](https://www.nesdis.noaa.gov/news/suspension-of-poes-data-users-after-june-16-2025-and-decommissioning)) (enacted). The DMSP cutoff was reversed; DMSP continues "best effort" ([OSPO, 30 Jul 2025](https://www.ospo.noaa.gov/data/messages/2025/07/MSG_20250730_0015.html)). No notice ending CMORPH | emerging | supports DIRS-2 |
| **QC radar (MRMS/Stage IV)** | MRMS upgraded to v12.3 on 5 Aug 2025 ([NWS SCN 25-46](https://www.weather.gov/media/notification/pdf_2025/scn25-46_Updated_MRMS_v12.3.pdf)); no Stage IV notice | no current threat found | — |
| **Calibration facility** | Part 2 found none outside CPC; nothing here contradicts that | no current threat found | contradicts DIRS-1 |

**Overall: imminent**, carried by the GTS feed. The losses are real but small (about 2% of gauges). They fall on regions with few other gauges in CPC Unified, such as France's boxes, and the cause is a format or feed change rather than a network closing. Mexico's gain hides them in the total outside CONUS.

**Why France points to the format.** NCEP's model observation dumps take BUFR ahead of TAC ([NWS SCN 25-51](https://www.weather.gov/media/notification/pdf_2025/scn25-51_obsproc.v1.2.6_aaa.pdf)). ECMWF notes that China's BUFR-only SYNOPs are "reformatted to TAC in Washington" ([ECMWF](https://confluence.ecmwf.int/spaces/TCBUF/pages/28317022/Data+availability)), and China's box is flat. One reading fits both: CPC's gauge ingest reads TAC (or Washington's TAC copies), and France's BUFR-only reports aren't converted. That is an inference; neither CPC nor NCEP has said so, and the checker found no such statement. ECMWF also reports that BUFR coverage for Europe is complete except Bulgaria, Moldova and North Macedonia, so more European services could drop TAC the way France did.

## Replacements

- **France:** no replacement was found in the files (no box regained gauges). The data still exist, as BUFR on the GTS, so the fix is on CPC's side (decoding BUFR), not a new supplier.
- **Chile:** WMO's gateways relay its WIS2 data onto the GTS.
- **MADIS:** the HTTPS service replaces FTP.
- **DMSP:** its continuation, rather than a replacement.

## Substitutes for CPC Unified

| Product | Coverage and status | Independent of CPC Unified's gauges? |
|---|---|---|
| GPCC First Guess Daily | 1.0°, 2009–present; monthly files through Oct 2026, posted early the next month ([DWD](https://opendata.dwd.de/climate_environment/GPCC/first_guess_daily/2026/)) | No: also GTS SYNOP-based |
| GPCC Daily Version 2025 | 0.5° and 1.0°, 1982–2025, posted 4 Sep 2026 ([DWD](https://opendata.dwd.de/climate_environment/GPCC/GPCC_Precipitation_Analysis_Daily/Version_2025/050_degree/); [GPCC download page](https://opendata.dwd.de/climate_environment/GPCC/html/download_gate.html)) | Partly: GPCC's own gauge archive, plus GTS |
| GHCN-Daily | Station data, not gridded; lost its GSOD/ISD synoptic stream on 29 Aug 2025, partly restored from Jan 2026 (earlier run, [NCEI status](https://www.ncei.noaa.gov/pub/data/ghcn/daily/ghcnd-status.txt)) | No: shares GTS-derived reports |
| IMERG | Gauge-adjusted Final (V07B) ends at 30 Sep 2025; V08 Final projected for fall 2026, release not confirmed ([Earthdata forum](https://forum.earthdata.nasa.gov/viewtopic.php?t=7895); [GPM, Aug 2026](https://gpm.nasa.gov/data/news/update-imerg-v08-transition-schedule-aug-2026)) | Largely: adjusted to GPCC monthly, not CPC |
| MSWEP | V2 onward replaced "the coarse 0.5° CPC Unified" with GSOD, GHCN-D, GPCC and national gauges; NRT about 2 h latency ([GloH2O](https://www.gloh2o.org/data/GloH2O_MSWEP_Documentation.pdf)) | No: shares GTS-derived gauges |
| CMORPH-CDR | 8 km, 30 min; bias-corrected over land by PDF matching "against the CPC daily gauge analysis" ([Xie et al. 2017](https://repository.library.noaa.gov/view/noaa/55106/noaa_55106_DS1.pdf); [NCEI](https://www.ncei.noaa.gov/products/climate-data-records/precipitation-cmorph)) | No: uses CPC's gauges |
| ERA5 | ERA5T about 5 days behind; ERA6's first streams expected by end of 2027 ([ECMWF](https://www.ecmwf.int/en/newsletter/188/news/era6-reanalysis-production)) | A model reanalysis; what precipitation data it assimilates wasn't checked here |

**DIRS-5 (no alternative supplier): partly supported.** Gridded daily gauge products exist and are current: GPCC's daily analysis now reaches 2025, and First Guess Daily lags by about a month. None is a near-real-time, 0.5°, gauge-only global daily analysis like CPC's. Most of them share CPC's GTS reports, and CMORPH-CDR depends on CPC Unified itself. **Moderate** confidence.

## Gaps

- **Causes not found:** the April 2026 Central Europe, March 2025 Indonesia and 2026 Iraq losses (no WMO 2026 Operational Newsletter page exists; searches found nothing), and the 2025 late batches (NCO messages for Jul 9–17 and Aug 3–7, 2025 unread). CPC and NCEP Central Operations hold the answer; a question to CPC's precipitation team would settle both.
- **Sampling:** the counts use one day a month and real-time files only, not the reprocessed record. A daily series and CPC's station list would confirm the steps and name the stations.
- **Not read:** the text of China's new rules (whether GTS exchange is exempt); ECCC cuts (snippet only). The Canada box fell from 357 to 323. GHCN-Daily's Canada feed was down from 28 Apr 2024 to 1 Oct 2026 (per an earlier run, [NCEI status](https://www.ncei.noaa.gov/pub/data/ghcn/daily/ghcnd-status.txt)), but CPC's box didn't track that outage, so it isn't the cause; BoM's 2024–25 annual report (network counts); whether IMERG V08 Final was released by December 2026.
- **Run limits:** the research ended at the clock's research stop, not because the evidence was saturated.

## Sources

- **Dataset files (NOAA CPC):**
  - [CPC Unified RT files and gauge counts](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/RT/)
  - [README](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/PRCP_CU_GAUGE_V1.0GLB_0.50deg_README.txt)
  - [RT control file](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/RT/PRCP_CU_GAUGE_V1.0GLB_0.50deg.lnx.RT.ctl)
  - [2025 global listing](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/RT/2025/)
  - [2025 CONUS listing](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_CONUS/RT/2025/)
  - [Chen et al. 2008 slides](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/Chen_et_al_2008_Daily_Gauge_Anal.pdf)
- **WMO, ECMWF and other weather services:**
  - [WMO Operational Newsletter 2025](https://public.wmo.int/media/news/operational-newsletter-2025)
  - [WMO, WIS 2.0 rules, Nov 2026](https://wmo.int/media/news/wmo-members-strengthen-rules-behind-global-data-exchange)
  - [ECMWF, TAC2BUFR data availability, 2026](https://confluence.ecmwf.int/spaces/TCBUF/pages/28317022/Data+availability)
  - [CMA, Meteorological Data Management Measures explained, Oct 2026](https://hi.cma.gov.cn/xwzx/mtjj/202610/t20261002_8078616.html)
  - [ASF, CONAGUA audit 2024](https://www.asf.gob.mx/Trans/Informes/IR2024b/Documentos/Auditorias/2024_0103_a.pdf)
- **NOAA and NWS notices:**
  - [NWS SCN 25-51 ObsProc, 2025](https://www.weather.gov/media/notification/pdf_2025/scn25-51_obsproc.v1.2.6_aaa.pdf)
  - [NWS PNS 25-35 RA-IV GIFS, 2025](https://www.weather.gov/media/notification/pdf_2025/pns25-35_updated_ra4-gifs_aaa.pdf)
  - [NWS SCN 26-03 MADIS FTP, 2026](https://www.weather.gov/media/notification/pdf_2026/scn26-03_Termination_FTP_on_madis-data.ncep.noaa.gov.pdf)
  - [NWS SCN 25-46 MRMS v12.3, 2025](https://www.weather.gov/media/notification/pdf_2025/scn25-46_Updated_MRMS_v12.3.pdf)
  - [NESDIS, POES suspension, 2025](https://www.nesdis.noaa.gov/news/suspension-of-poes-data-users-after-june-16-2025-and-decommissioning)
  - [OSPO, DMSP continuation, Jul 2025](https://www.ospo.noaa.gov/data/messages/2025/07/MSG_20250730_0015.html)
  - [OSPO, NCCF upgrade postponed, Nov 2025](https://ospo.noaa.gov/data/messages/2025/11/MSG_20251113_1507.html)
  - [NCO duty messages, Jun 2025 (Wayback)](https://web.archive.org/web/20250622020348/https://www.nco.ncep.noaa.gov/status/messages/)
  - [NCO duty messages, Jul 2025 (Wayback)](https://web.archive.org/web/20250726015707/https://www.nco.ncep.noaa.gov/status/messages/)
  - [NCO duty messages, Oct 2025 (Wayback)](https://web.archive.org/web/20251030031443/https://www.nco.ncep.noaa.gov/status/messages/)
- **Substitute products:**
  - [DWD, GPCC First Guess Daily 2026 listing](https://opendata.dwd.de/climate_environment/GPCC/first_guess_daily/2026/)
  - [DWD, GPCC Daily V2025 listing](https://opendata.dwd.de/climate_environment/GPCC/GPCC_Precipitation_Analysis_Daily/Version_2025/050_degree/)
  - [GPCC download page](https://opendata.dwd.de/climate_environment/GPCC/html/download_gate.html)
  - [NCEI, GHCN-Daily status](https://www.ncei.noaa.gov/pub/data/ghcn/daily/ghcnd-status.txt) (via an earlier run)
  - [Earthdata forum, IMERG V07 Final, 2026](https://forum.earthdata.nasa.gov/viewtopic.php?t=7895)
  - [NASA GPM, IMERG V08 schedule, Aug 2026](https://gpm.nasa.gov/data/news/update-imerg-v08-transition-schedule-aug-2026)
  - [GloH2O, MSWEP documentation](https://www.gloh2o.org/data/GloH2O_MSWEP_Documentation.pdf)
  - [Xie et al. 2017, CMORPH-CDR](https://repository.library.noaa.gov/view/noaa/55106/noaa_55106_DS1.pdf)
  - [NCEI, CMORPH CDR](https://www.ncei.noaa.gov/products/climate-data-records/precipitation-cmorph)
  - [ECMWF Newsletter 188, ERA6](https://www.ecmwf.int/en/newsletter/188/news/era6-reanalysis-production)
- **News and others:**
  - [Brasil de Fato, INMET, Oct 2024](https://www.brasildefato.com.br/?p=608888)
  - [Jornal da Band, INMET stations in Rio Grande do Sul, Jul 2026](https://www.band.com.br/noticias/jornal-da-band/ultimas/falha-em-83-das-estacoes-do-inmet-afeta-previsao-de-chuvas-no-rs-202607252106)
  - [Down To Earth, IMD portal, Oct 2025](https://www.downtoearth.org.in/climate-change/imd-locking-up-its-awsarg-data-portal-hampers-public-weather-alerts-experts)
  - [Insurance Journal / Bloomberg, Nov 2026](https://www.insurancejournal.com/news/international/2026/11/17/892834.htm)
  - [Senator Padilla letter, Dec 2025](https://www.padilla.senate.gov/wp-content/uploads/12.22.25-Letter-to-USDA-DOC-on-Diminished-Water_Weather-Forecasting-and-Snowpack-Survey-Capacity.pdf) (snippet only)
