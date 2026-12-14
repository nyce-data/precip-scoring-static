**Direct answer.** Stage IV is a two-stage radar-and-gauge analysis. Each NWS River Forecast Center (RFC) makes and hand-checks its own regional precipitation estimate (QPE), and NCEP's Environmental Modeling Center (EMC) code, run by NCEP Central Operations (NCO) on the NWS's WCOSS supercomputer, mosaics them hourly onto the national ~4.76 km HRAP grid ([EMC Q&A](https://www.emc.ncep.noaa.gov/mmb/SREF/pcpanl/QandA/); [NCEP PcpAnl release notes, 2020](https://vlab.noaa.gov/documents/portlet_file_entry/715073/PublicReleaseNotes_RTMA_URMAv2.8_PCPANLv4.0.pdf/bc0cb020-c73a-0c72-4d84-9579c469aba6?download=true)). **NSF NCAR GDEX's d507005 is the archive of record and the only public host with the full record from 2002.** EMC sends each month to NSF NCAR EOL, which loads it by hand and passes it to GDEX. NOMADS keeps 14 days, NWPS keeps daily files from 2016, USGS keeps hourly CONUS data only, and NCEI keeps 2008–2013 offline. Confidence: **high** on the method and the main hosts; **moderate** on how current each NCAR copy is (their dates disagree).

## Where it is stored and served

| Host | What it holds | Dates | Current? | Kind |
|---|---|---|---|---|
| [GDEX d507005](https://gdex.ucar.edu/datasets/d507005/) (DOI 10.5065/D69Z93M3) | Stage IV 1h/6h/24h: GRIB1 2002–20 Jul 2020, then GRIB2. Also Stage II, the pre-2002 4 km analysis and GIFs; 185 GB | listed 1995-01 to 2025-12 | "Quarterly" updates; latest file not seen | Shared archive; **archive of record** |
| [EOL 21.093](https://data.eol.ucar.edu/dataset/21.093) (DOI 10.5065/D6PG1QDD) | Same stream, loaded monthly by hand from EMC's files | page: 31 Dec 2001 to **31 May 2026**; DASH: to 31 Aug 2023 | Ordering "not currently available"; users sent to GDEX ("same data") or NWPS | Relay into GDEX. Whether EOL keeps its own files is not stated |
| [NOMADS pcpanl](https://nomads.ncep.noaa.gov/pub/data/nccf/com/pcpanl/prod/) | st4_conus 1h/6h/24h, st4_ak 6h/24h, st4_pr 1h/6h/24h (GRIB2, GIF) | rolling 14 days (27 Nov to 10 Dec 2026 when read) | Yes, real time | Producer's own site |
| NCEP HPSS tape | Daily pcpanl tars, for NCEP users only | not stated | not stated | Producer's internal copy |
| [NWPS water.noaa.gov](https://water.noaa.gov/about/precipitation-data-access) | Daily tars of the **24-hour** GRIB2 files only (12Z–12Z; no 1h or 6h, checked after the run), plus NWPS's own derived NetCDF/GeoTIFF sums and hourly "latest" sums | tars: CONUS 2016 on (1 Jul 2016 tar exists), AK 3/2017, PR 4/2017 | Yes: the 9 Dec tar was posted 10 Dec 13:06 | NWS's own data site; "not certified" |
| [USGS Stage IV archive](https://water.usgs.gov/catalog/datasets/8e72f0f7-f97c-4b39-8bcf-3a7ff1d772a8) | CONUS **1-hour totals only**, Zarr on an Open Storage Network pod | 1 Jan 2002 on, no end | Appended every 4 h (latest step not checked) | Partial copy |
| [NCEI C00714](https://www.ncei.noaa.gov/access/metadata/landing-page/bin/iso?id=gov.noaa.ncdc:C00714) | Offline, by request; "non-public" | 5 May 2008 to 25 Jul 2013 | No | Old partial copy |

**Sources by row:** GDEX's Description and Data Access tabs; EOL's dataset page and [UCAR DASH](https://data.ucar.edu/dataset/ncep-emc-4km-gridded-data-grib-stage-iv-data); NOMADS listings read 10 Dec 2026; EMC Q&A ("Is there an archive?"); the NWPS page, its directory listings and the [NWPS user guide](https://www.weather.gov/media/owp/operations/nwps_user_guide.pdf); the USGS catalog and [STAC record](https://api.water.usgs.gov/gdp/pygeoapi/stac/stac-collection/stageiv_combined); NCEI's record via [data.gov](https://catalog.data.gov/dataset/national-centers-for-environmental-prediction-ncep-national-stage-iv-multi-sensor-precipit).

- **Who sends files to NCAR, and how often:** "The data for each month are received from NCEP/EMC around the second week of the following month," and EOL loads them by hand ([EOL](https://data.eol.ucar.edu/dataset/21.093)). GDEX says it receives the data "through UCAR/EOL" and updates quarterly ([GDEX](https://gdex.ucar.edu/datasets/d507005/)). EMC puts the NCAR lag at "up to 45 days or so", and calls NCEP's own daily tars "space-available" ([EMC Q&A](https://www.emc.ncep.noaa.gov/mmb/SREF/pcpanl/QandA/)). **High.**
- **Does any host besides GDEX hold the full record?** No public one. The full record is the 1h, 6h and 24h analyses for CONUS, Alaska and Puerto Rico from 2002. USGS has the CONUS hourlies from 2002 but not the 6h or 24h analyses, Alaska or Puerto Rico. NWPS has the 24h analyses from 2016 only. Its tar for 26 Sep 2019, a day EOL lists as all missing, exists. EOL's own holdings are unknown, and EOL sits at the same institution in any case. NCEP's HPSS retention is unstated. **Moderate.**
- **The NCAR copies disagree on their end dates:** GDEX gives 2025-12, EOL's page 31 May 2026, and DASH 31 Aug 2023.

## What goes into it

- **Two stages, confirmed.** EMC defines Stage IV as "RFC QPEs mosaicked/quilted into a national product at NCEP". The RFCs use "MPE … for most RFCs, Mountain Mapper for the Western RFCs and P1 for ABRFC" ([EMC Q&A](https://www.emc.ncep.noaa.gov/mmb/SREF/pcpanl/QandA/)). [Nelson et al. 2016](https://repository.library.noaa.gov/view/noaa/15745/noaa_15745_DS1.pdf) calls ABRFC's method "P3", a naming conflict not settled here. MPE replaced Stages II/III at most RFCs in 2002 and came from the NWS Hydrology Lab ([NWS MPE workshop](https://www.weather.gov/media/owp/oh/hrl/docs/MPE_workshop_NWSTC_lecture2_121305.pdf)). **High.**
- **Radar:** WSR-88D hourly estimates (DPAs), bias-corrected with gauges ([NWPS guide, App. A](https://www.weather.gov/media/owp/operations/nwps_user_guide.pdf)). Some RFCs now start from MRMS radar fields: LMRFC from fall 2013 ([LMRFC 2018](https://www.weather.gov/media/lmrfc/tech/2018_Analysis_QPE_Techniques.pdf)) and SERFC by 2020 ([SERFC](https://www.weather.gov/media/serfc/qpeOnePager.pdf)). NWRFC's and CNRFC's QPEs are gauge-only.
- **Gauges and feeds:** HADS collects GOES DCP data for "over 18,500 locations" and runs within MADIS ([HADS](https://hads.ncep.noaa.gov/WhatIsHADS.shtml)). NCEP's own Stage II used about 1,450 ASOS and 5,500 HADS gauges ([Lin and Mitchell 2005](https://ams.confex.com/ams/pdfpapers/83847.pdf)). No gauge count is published for the RFCs' own analyses.
- **Mountain Mapper with PRISM:** CNRFC, NWRFC and CBRFC divide gauge values by the PRISM monthly normal, interpolate that ratio, and multiply it back onto the HRAP grid ([CNRFC](https://www.cnrfc.noaa.gov/products/rfcprismuse.pdf); [Nelson et al. 2016](https://repository.library.noaa.gov/view/noaa/15745/noaa_15745_DS1.pdf)).
- **Satellite and MRMS at NCEP:** MPE can blend Hydro-Estimator satellite estimates, used since 2006, most notably at WGRFC ([NOAA IR 21618](https://repository.library.noaa.gov/view/noaa/21618/noaa_21618_DS1.pdf)). Since 13 Dec 2017, NCEP uses gauge-corrected MRMS to split NWRFC's and CNRFC's 6-hourly QPEs into hourlies in the hourly Stage IV ([SCN 17-105](https://www.weather.gov/media/notification/pdfs/scn17-105rtma_urma_nam_aae.pdf)). The 2020 release notes list "RFC regional QPEs and MRMS" as inputs. **Moderate:** no current per-RFC input table or shares were found.
- **Alaska and Puerto Rico:** both entered Stage IV on 2 May 2017, Alaska as 6h/24h and Puerto Rico as 1h/6h/24h (EMC). NCEP builds Puerto Rico's 6h and 24h totals itself ([NCO code](https://www.nco.ncep.noaa.gov/pmb/codes/nwprod/pcpanl.v4.1.4/sorc/st4_oconus_convert.fd/st4_oconus_convert.f)). APRFC made an Alaska 6h series for 2010–2017 that is not part of NCEP's record ([OWP AORC](https://www.weather.gov/media/owp/operations/aorc_v1_1_methods.pdf)). EMC calls Alaska "qualitative".

## Method

- **At the RFCs:** each makes an automated run, then a manually QC'd run. The hourly files NCEP receives are not hand-checked; the 6-hourly files are. NWRFC sends 6-hourly files only ([Nelson et al. 2016](https://repository.library.noaa.gov/view/noaa/15745/noaa_15745_DS1.pdf)).
- **At NCEP:** each HRAP point takes its own RFC's value; neighbours' values fill gaps (EMC Q&A).
- **The 6-hour and 24-hour totals:** the 6-hourly is the mosaic of the RFCs' 6-hourlies. Since 14 Apr 2015, the eight eastern and central RFCs' hourlies are summed instead. "The 24h-hour Stage IV totals are the sum of four 6-hourly Stage IV analyses" for 12Z–12Z.
- **Measured and computed values:** gauge and radar values are measured. Every grid value is computed: by the RFC analysis, the mosaic, and the sums.
- **Update cycle and latency:** runs are hourly, at hh:35 until July 2020 and at hh:55 since. Hourly QPEs arrive 20 minutes to 12 hours late, and the 6-hourlies by 15Z (automated) and 21Z (hand-checked). Files are re-made for 23 hours (47 for the 6-hourlies), then at 1/3/5/7 days, and SCN 20-45 added a 30-hour rerun ([SCN 20-45](https://www.weather.gov/media/notification/pdf2/scn20-45rtma_2.8_aab.pdf); [NCO ecFlow](https://www.nco.ncep.noaa.gov/pmb/codes/nwprod/pcpanl.v4.1.4/ecf/prod00.def)). **High.**
- **Version boundaries users should know:**
  - From 1 Jan 2002 to 10 May 2004, Stage IV sat "on a slightly shifted grid" (EMC Q&A).
  - Files were `.Z`-compressed until 24 Jul 2013 and gzip from 25 Jul 2013.
  - NCEP's code moved the Alaska and Puerto Rico output to GRIB2 on 2019-07-12 ([NCO code](https://www.nco.ncep.noaa.gov/pmb/codes/nwprod/pcpanl.v4.1.4/sorc/st4_oconus_convert.fd/st4_oconus_convert.f)); CONUS followed in July 2020 (SCN 20-45).
- **How the others differ:**
  - **NCEP Stage II** was NCEP's automated analysis, with no manual QC and about 3,000 gauges; it was discontinued on 28 Jul 2020.
  - **The pre-2002 4 km analysis** is Stage II on the old HRAP grid (GDEX's "ending Dec 2001" group).
  - **NWPS's daily sums** are NWPS's own derived 12Z–12Z NetCDF/GeoTIFF files, "not certified"; official data come "exclusively" from NCEP.

## Organizations

- **The 13 RFCs** (12 CONUS plus APRFC) produce and hand-check the regional QPEs; SERFC covers Puerto Rico.
- **EMC** developed and maintains the PcpAnl code. EMC says the whole operation is "about 25% of one person's time".
- **NCO** runs PcpAnl on WCOSS, posts to NOMADS, and takes data-flow questions.
- **The Office of Hydrology / OWP** developed MPE, runs NWPS, and publishes the user guide.
- **NSF NCAR:** EOL receives the monthly files and GDEX (CISL) hosts the archive.
- **USGS** keeps its own hourly copy, from NWS-provided archives plus the RFC feed it saves.
- **Contractors:** none is named in any source. Who pays for the NCAR and USGS copies was not researched.

## The four statements

| Statement | Verdict | Evidence |
|---|---|---|
| RRS-1 "two or more geographically independent copies" | **Contradicted for the full record**, partly supported for parts | Only GDEX holds the full record publicly; EOL is the same institution and its holdings are unknown. Partial copies exist in other places: USGS (CONUS hourlies), NWPS (from 2016), NCEP HPSS (internal) |
| D-2 "storage is a single point of failure" | **Supported** (moderate) | GDEX alone; NCEP's daily tars are "space-available", and EMC says missing files "will not be available from NCEP" |
| DIRS-3 "depends on external data feeds" | **Supported** (high) | 13 RFC QPE feeds, WSR-88D, HADS/GOES DCP and ASOS gauges, PRISM, MRMS. Missing hours come from "outage of input data streams"; Northwest gauges were left out 9–30 Dec 2024 (EOL) |
| DIRS-4 "needs outside processing infrastructure" | **Supported** (high) | RFC AWIPS/MPE, NCO's WCOSS production and NOMADS, then a by-hand monthly transfer to EOL and GDEX |

## Gaps and conflicts

- **GDEX's latest Stage IV file:** not seen, because the file list would not load. GDEX holds the answer (its file list, or `datahelp@ucar.edu`).
- **EOL's own files:** whether EOL keeps them is unknown. Its API needs a key; ask `datahelp@eol.ucar.edu`.
- **USGS:** the latest time step was not checked.
- **NCEI:** no pending archive project was found.
- **RFC inputs:** no per-RFC table of current methods or input shares was found.
- **Unresolved conflicts:**
  - ABRFC's method: P1 (EMC) or P3 (Nelson).
  - The NCAR end dates (above).
  - NWPS's daily sums: the page says they start on 28 Jun 2016, the guide 28 Jun 2017.
- **Settled conflict:** when Alaska and Puerto Rico entered. EMC gives 2 May 2017; EOL says April 2017; NWPS says 3/2017 for Alaska and 4/2017 for Puerto Rico. EMC's date is used.
- **Run limits:** the time limit, not the evidence, ended the research.

## Sources

- [NCEP EMC, Q&A about NCEP Stage II/Stage IV](https://www.emc.ncep.noaa.gov/mmb/SREF/pcpanl/QandA/)
- [NCEP, RTMA/URMA v2.8.2 and PcpAnl v4.0.1 release notes, 2020](https://vlab.noaa.gov/documents/portlet_file_entry/715073/PublicReleaseNotes_RTMA_URMAv2.8_PCPANLv4.0.pdf/bc0cb020-c73a-0c72-4d84-9579c469aba6?download=true)
- [NWS, SCN 20-45, 2020](https://www.weather.gov/media/notification/pdf2/scn20-45rtma_2.8_aab.pdf)
- [NWS, SCN 17-105, 2017](https://www.weather.gov/media/notification/pdfs/scn17-105rtma_urma_nam_aae.pdf)
- [NCO, pcpanl v4.1.4 st4_oconus_convert.f](https://www.nco.ncep.noaa.gov/pmb/codes/nwprod/pcpanl.v4.1.4/sorc/st4_oconus_convert.fd/st4_oconus_convert.f)
- [NCO, pcpanl v4.1.4 ecFlow prod00.def](https://www.nco.ncep.noaa.gov/pmb/codes/nwprod/pcpanl.v4.1.4/ecf/prod00.def)
- [NCEP NOMADS, pcpanl/prod listing, read 10 Dec 2026](https://nomads.ncep.noaa.gov/pub/data/nccf/com/pcpanl/prod/)
- [NSF NCAR GDEX, d507005](https://gdex.ucar.edu/datasets/d507005/) and [Data Access](https://gdex.ucar.edu/datasets/d507005/dataaccess/)
- [NSF NCAR EOL, dataset 21.093](https://data.eol.ucar.edu/dataset/21.093); [UCAR DASH record](https://data.ucar.edu/dataset/ncep-emc-4km-gridded-data-grib-stage-iv-data)
- [NWPS, Precipitation Data Access](https://water.noaa.gov/about/precipitation-data-access); [NWPS stageIV 2016/07/01 listing](https://water.noaa.gov/resources/downloads/precip/stageIV/2016/07/01/); [2026/12/09 listing](https://water.noaa.gov/resources/downloads/precip/stageIV/2026/12/09/)
- [NWS OWP, NWPS Product and Users Guide](https://www.weather.gov/media/owp/operations/nwps_user_guide.pdf)
- [USGS, Stage IV QPE Archive catalog entry](https://water.usgs.gov/catalog/datasets/8e72f0f7-f97c-4b39-8bcf-3a7ff1d772a8); [USGS STAC stageiv_combined](https://api.water.usgs.gov/gdp/pygeoapi/stac/stac-collection/stageiv_combined)
- [NOAA NCEI, C00714 record](https://www.ncei.noaa.gov/access/metadata/landing-page/bin/iso?id=gov.noaa.ncdc:C00714) (read via data.gov)
- [Nelson et al. 2016, Weather and Forecasting](https://repository.library.noaa.gov/view/noaa/15745/noaa_15745_DS1.pdf)
- [Lin and Mitchell 2005, AMS](https://ams.confex.com/ams/pdfpapers/83847.pdf)
- [NWS Hydrology Lab, MPE workshop lecture](https://www.weather.gov/media/owp/oh/hrl/docs/MPE_workshop_NWSTC_lecture2_121305.pdf)
- [CNRFC, RFC Use of PRISM Data](https://www.cnrfc.noaa.gov/products/rfcprismuse.pdf)
- [NOAA IR 21618, satellite QPE in MPE](https://repository.library.noaa.gov/view/noaa/21618/noaa_21618_DS1.pdf)
- [LMRFC, 2018 Analysis of QPE Techniques](https://www.weather.gov/media/lmrfc/tech/2018_Analysis_QPE_Techniques.pdf)
- [SERFC, QPE one-pager](https://www.weather.gov/media/serfc/qpeOnePager.pdf)
- [NCEP NCO, What is HADS](https://hads.ncep.noaa.gov/WhatIsHADS.shtml)
- [NWS OWP, AORC v1.1 methods](https://www.weather.gov/media/owp/operations/aorc_v1_1_methods.pdf)
