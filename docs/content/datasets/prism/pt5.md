**Overall rating: emerging, with an imminent strain on the radar network and on two federal station networks.**
No PRISM input was terminated or lost between January 2024 and December 2026. The real pressure is on people and
equipment:
- the NEXRAD radars behind Stage IV and MRMS (aging hardware, and 2025 cuts to the technicians who repair them);
- ASOS and SNOTEL (2025 staffing; carried forward from earlier runs);
- proposals, so far reversed or pending, to eliminate MRMS's developers.

PRISM's own record shows no effect. It has no network or radar change notice, and the 1 December 2026 grids were made
on 2 December. Stations feeding a July daily grid rose from 23,179 (2024) to 26,416 (2026), while COOP fell 6%. Most
high-resolution substitutes are not independent of PRISM: gridMET, AORC, MRMS and western Stage IV all build in PRISM
grids or normals. nClimGrid and Daymet are independent but share PRISM's core stations. **Confidence: moderate.**

## Which inputs feed the current grids (daily, monthly or both)

- **Radar: Stage IV plus MRMS, for daily grids and, east of the Rockies, monthly grids too.** From 1 January 2002, the
  daily grid in the central and eastern US blends CAI (interpolation guided by the normals) with the NWS Stage IV 4 km
  radar-gauge grid.
  - Stage II (ST2un), used only to weigh radar against CAI, "was discontinued in July 2020". PRISM replaced it with
    NCEP's 24-hour radar-only MRMS.
  - PRISM has archived MRMS since late 2014 "in anticipation of eventually also replacing" Stage IV. It hasn't yet
    ([PRISM, datasets document, Feb 2026](https://prism.oregonstate.edu/documents/PRISM_datasets.pdf); [NCEP SCN 20-45, 2020](https://www.weather.gov/media/notification/pdf2/scn20-45rtma_2.8_aab.pdf)).
  - East of the Rockies, monthly M3 values (1981–present) are forced to equal the sum of the daily grids, so monthly
    grids carry radar there from 2002. West of the Rockies, monthly grids use CAI only (same document). **High.**
- **Stations: 68 network codes** in PRISM's network table (Table A3). PRISM publishes no share by network: only about
  26,600 stations for the 1991–2020 normals, 15,000–20,000 a day in its 2021 paper, and "nearly 90 percent" run by
  community scientists ([Daly et al. 2021](https://prism.oregonstate.edu/pubs/link/2021_daly-etal_jtech.pdf); [Daly and Newman 2023](https://prism.oregonstate.edu/pubs/link/2023_daly-newman_occri-osu-pub.pdf)).
- **Normals and elevation: PRISM's own.** The 1991–2020 normals are modelled in-house with a DEM as predictor. The
  only DEM source PRISM documents is a grid derived from USGS NED ([Daly et al. 2008](https://prism.oregonstate.edu/pubs/link/2008_daly-etal_ijoc.pdf)).

### Counted from PRISM's own station lists (daily grid, 1 July each year)

| Network | 2024 | 2025 | 2026 | 2026 share |
|---|---|---|---|---|
| CoCoRaHS | 13,394 | 13,901 | 14,143 | 53.5% |
| COOP | 4,222 | 4,089 | 3,966 | 15.0% |
| MESOWEST (mesonet aggregator) | 139 | 834 | 3,261 | 12.3% |
| RAWS | 1,290 | 1,285 | 1,276 | 4.8% |
| SNOTEL | 787 | 803 | 800 | 3.0% |
| CDEC | 105 | 164 | 138 | 0.5% |
| USCRN | 89 | 85 | 96 | 0.4% |
| AgriMet | 0 | 92 | 89 | 0.3% |
| ASOS | 60 | 66 | 44 | 0.2% |
| All networks (35 codes) | 23,179 | 24,480 | 26,416 | 100% |

Sources by column: the `.stn.csv` station list inside PRISM's 4 km daily precipitation zip for each date ([2024](https://services.nacse.org/prism/data/get/us/4km/ppt/20240701), [2025](https://services.nacse.org/prism/data/get/us/4km/ppt/20250701), [2026](https://services.nacse.org/prism/data/get/us/4km/ppt/20260701)). These are station counts on one summer day, not weights in the grid. Labels change between years: AGWXNET (125, 221,
0) and SD_MESONET (64, 0, 0) disappear while MESOWEST and SYNOPTIC grow, which looks like relabelling. No station is
labelled EC (Environment Canada); Canadian points appear under COCORAHS and HYD. The 2026 grid is still being revised.

## Ratings by input

| Input | What happened (2024–2026) | Status | Rating | Label |
|---|---|---|---|---|
| NEXRAD radar | Past design life; life-extension program done 2015–2024; OIG: over 4,000 parts face obsolescence, higher failure risk by the early 2030s; replacement installs through 2040. Bills would make Radar Next law; NOAA requested $20.5M for it (FY2026) and $21.2M (FY2027). NWS lost about 13% of staff Jan–Apr 2025, including radar technicians (down at least 16%); 126 posts reopened June 2025. Several radars down in July 2026 (one newsletter) | enacted (staff); happening | **imminent** (operations); aging emerging | daily; monthly east |
| Stage IV | No discontinuation notice 2023–2026; Northwest RFC had 4 of 8 hydrologist posts vacant (Mar 2025) | none on product | **emerging** | daily; monthly east |
| MRMS | Upgrades v12.3 (Aug 2025), v12.3.1 (Feb 2026). Eliminating OAR/NSSL and OU's CIWRO proposed for FY2026: reversed (OAR cut nearly 10%). CIWRO renewed to 2031 (up to $220M). Proposed again for FY2027; House and Senate committees reject it | proposed; reversed | **emerging** | daily (weights) |
| Stage II | Ended July 2020, before the window; already replaced by MRMS | ended | no current threat found | — |
| COOP | Earlier run: NWS "right-size" request for comments (7 May 2026), no decision; down 6% in PRISM's July lists | proposed | **emerging** | both |
| ASOS | Earlier run: FAA site conversions, technician shortages, long outages | happening | **imminent** | both |
| USCRN | Earlier run: lab closure proposed, rejected for FY2026 | proposed | **emerging** | both |
| SNOTEL | Earlier run: 2025 staffing cuts. New: NRCS–OSU FY2026 QC agreement ($400,000, PI Daly); one same-day web-service outage (27 Mar 2026) | enacted, partly offset | **imminent** | both |
| CoCoRaHS | Earlier run: none; still rising in PRISM's lists | — | no current threat found | both |
| AgriMet | None found; Oregon added 30 stations in 2024, 14 more planned for 2027 | — | no current threat found | both |
| CDEC (CA DWR) | No outage. Federal cuts hit snow surveys (federal staff measure 47% of ~260 courses); the enacted 2026–27 state budget funds a $9.5M backfill | enacted; backfilled | no current threat found | both |
| Mesonets (group) | National Mesonet Program continues (NOAA, Mar 2026). DHS cancelled a $3M NY Mesonet grant (Jul 2025), and New York gave $2M in operating funds (May 2026). Nebraska grew to 104 stations | mixed | no current threat found (grant-dependent) | both |
| RAWS | Nothing found | — | no current threat found | both |
| Environment Canada | Department-wide cuts: C$236.8M in 2026–27, rising to C$282.6M; about 840 FTE fewer. Weatheradio ended 16 Mar 2026, and the radar research team was disbanded (reported from late May 2026). No station closures found | enacted (dept.) | **emerging** | both |
| Normals, DEM | PRISM's own. USGS 3DEP: the FY2026 cut wasn't enacted; FY2027 request cuts $32.67M | proposed (3DEP) | no current threat found | both |

Sources: NEXRAD ([CRS R49027, 2026](https://www.everycrsreport.com/files/2026-07-10_R49027_317178ef6f024fe3a5b817f988bede22791cfea2.html); [Commerce OIG, 2025](https://www.oig.doc.gov/wp-content/OIGPublications/OIG-26-003_TMC_FY_2026_SECURED-1.pdf); [CBS Chicago, 2025](https://www.cbsnews.com/chicago/news/national-weather-service-staffing-shortages-making-forecasts-worse); [LAist, 2025](https://laist.com/news/stabilizing-operations-national-weather-service-hires-again-after-trump-cuts); [Balanced Weather, 2026](https://balancedweather.substack.com/p/recent-nexrad-outages-show-the-importance), low confidence). Stage IV ([NWS notice index](https://www.weather.gov/notification/); [KUOW, 2025](https://www.kuow.org/stories/snow-or-no-northwest-s-water-outlook-gets-murky-with-federal-cuts)). MRMS ([SCN 25-46](https://www.weather.gov/media/notification/pdf_2025/scn25-46_Updated_MRMS_v12.3.pdf); [CRS IF13024](https://www.everycrsreport.com/files/2026-03-12_IF13024_eb7ce330a93e719e4ae88b7880d3a76d47b0721b.html); [CRS IF13275](https://www.everycrsreport.com/files/2026-07-28_IF13275_f48bb12a25db1d3445b31a62ef4a7b6069697bf3.html); [OU, 2026](https://ou.edu/news/articles/2026/october/ciwro-continues-life-saving-research-with-five-year-renewal); [Senate Appropriations, FY2027](https://www.appropriations.senate.gov/imo/media/doc/cjs_explanatory_stmt.pdf)). COOP, ASOS, USCRN, SNOTEL, CoCoRaHS ([earlier run](archive.html?id=noaa-rain-gauges&page=threats); [UW CESU record](https://depts.washington.edu/pnwcesu/project/qc-portal-snotel-scan-data-estimation-2/); [Synoptic status](https://status.synopticdata.com/incidents/pwy6clq17p2m)). AgriMet ([OWRD, Sept 2026](https://www.oregon.gov/owrd/programs/Research/WaterBudgetInfo/Shared%20Documents/OWRD%20Water%20Use%20Bi-annual%20Update_Ed2_Sept%202026.pdf)). CDEC ([Assembly Sub 4, 2026](https://abgt.assembly.ca.gov/system/files/2026-03/march-4-sub-4-agenda-cnra-pt-1_0.pdf); [Enacted Budget Summary 2026–27](https://ebudget.ca.gov/2026-27/pdf/Enacted/BudgetSummary/NaturalResourcesandEnvironment.pdf)). Mesonets ([NOAA testimony, 2026](https://docs.house.gov/meetings/AP/AP19/20260325/119094/HHRG-119-AP19-Wstate-JordanT-20260325.pdf); [Schumer, 2025](https://www.schumer.senate.gov/newsroom/press-releases/schumer-demands-trump-admin-immediately-reverse-ripping-away-funding-for-ualbanys-mesonet-new-yorks-state-of-the-art-weather-tracking-system-that-helps-keep-upstate-ny-communities-prepared-and-safe-during-storms); [UAlbany, 2026](https://www.albany.edu/news-center/news/2026-landmark-state-funding-boosts-new-york-state-mesonet); [UNL, 2026](https://research.unl.edu/blog/mesonet-crosses-100-station-mark-serves-wide-range-of-nebraska-needs/)). ECCC ([Departmental plan 2026–27](https://www.canada.ca/en/environment-climate-change/corporate/transparency/priorities-management/departmental-plans/2026-2027.html); [Canadian Underwriter, 2026](https://canadianunderwriter.ca/2026/02/13/will-feds-science-cuts-threaten-canadas-ability-to-confront-climate-crises/); [CP24, 2026](https://www.cp24.com/news/canada/2026/06/11/wake-up-call-weather-experts-express-concern-following-environment-canadas-cuts-to-radar-research-team/)). 3DEP ([CRS IF13025, 2026](https://www.everycrsreport.com/files/2026-02-23_IF13025_53d2429f09d2cb39df4425e86b347f120aa33e5d.pdf); [NSGIC, 2026](https://nsgic.org/wp-content/uploads/2026/05/Core-Science-National-Geospatial-Programs.pdf)).

**Does PRISM's own record show an effect? No.**
- **What's New, 2024–2026:** lists only product and format changes ([What's New](https://prism.oregonstate.edu/whatsnew/)).
- **Known Issues:** lists only internal faults. A database error dropped stations from January–August 2025
  precipitation, and the 15 September 2025 update fixed it
  ([notice](https://prism.oregonstate.edu/notices/notice_20250915.php); [Known Issues](https://prism.oregonstate.edu/issues/)).
- **Update calendar:** grids are on schedule ([calendar](https://prism.oregonstate.edu/calendar/list.php)). **High.**

## Substitutes for PRISM

| Product | Coverage, resolution, period | Status (Dec 2026) | Radar | Mountains | Independent of PRISM? |
|---|---|---|---|---|---|
| [nClimGrid-Daily](https://www.ncei.noaa.gov/products/land-based-station/nclimgrid-daily) | CONUS, 1/24° (~4 km), 1951– | Preliminary Nov 2026 file; FTP retired 30 Jun 2025; lead author left NCEI 30 Apr 2025 | no | elevation and slope-aspect predictors | **Yes** for grids. Shares stations (COOP, ASOS, SNOTEL; no CoCoRaHS) |
| [nClimGrid monthly](https://www.ncei.noaa.gov/monitoring-content/monitoring-references/docs/vose-et-al-2014.pdf) | CONUS, 5 km, 1895– | current (not rechecked) | no | its own station normals | **Yes**. Shares stations |
| [Daymet V4 R1](https://daac.ornl.gov/DAYMET/guides/Daymet_Daily_V4R1.html) | N. America, 1 km, 1980–2025 | Yearly. 2025 published 22 May 2026, after slipping from March. THREDDS shut 5 Aug 2025 | no (radar used only to check timing) | own SRTM DEM | **Yes**. Shares GHCN-Daily stations |
| [gridMET](https://www.climatologylab.org/gridmet.html) | CONUS, ~4 km, 1979– | updated daily (pr_2026.nc, 2 Dec 2026) | via NLDAS-2 (not checked) | from PRISM | **No**: daily PRISM anomalies and PRISM monthly corrections |
| [AORC v1.1](https://www.weather.gov/media/owp/operations/aorc_v1_1_methods.pdf) | CONUS, ~800 m hourly, 1979–2025 | update frequency "To be determined" | Stage II/IV | from PRISM | **No**: bias-corrected to PRISM's 1981–2010 normals |
| [Stage IV](https://gdex.ucar.edu/datasets/d507005/) | CONUS, ~4 km, 2002– | NCAR archive to Dec 2025, quarterly | yes | western RFCs use Mountain Mapper (PRISM climatology) | **Partly** |
| [MRMS](https://vlab.noaa.gov/web/wdtd/-/qpe-mountain-mapper) | CONUS, 1 km, Oct 2014– | operational (v12.3.1); Iowa State archive cut to 30 days (Aug 2026), full archive on AWS | yes | Mountain Mapper uses PRISM monthly climatology | **Partly** |

Sources by row, beyond the linked pages:
- nClimGrid-Daily: [NESDIS notice, 2025](https://www.nesdis.noaa.gov/news/nclimgrid-daily); [NCEI 2026 directory](https://www.ncei.noaa.gov/data/nclimgrid-daily/access/grids/2026/); [Durre et al. 2022](https://repository.library.noaa.gov/view/noaa/49305/noaa_49305_DS1.pdf); [ORCID](https://pub.orcid.org/v3.0/0000-0001-5689-3846/employments).
- Daymet: [Thornton et al. 2021](https://daymet.ornl.gov/files/Thornton_Daymet_V4_submitted_2021-01-20.pdf); [Earthdata Forum, 2026](https://forum.earthdata.nasa.gov/viewtopic.php?p=25394); [Earthdata Forum, 2025](https://forum.earthdata.nasa.gov/viewtopic.php?p=23795).
- gridMET: [data directory](https://www.northwestknowledge.net/metdata/data/).
- AORC: [AWS registry](https://registry.opendata.aws/noaa-nws-aorc/); [1-km bucket](https://noaa-nws-aorc-v1-1-1km.s3.amazonaws.com/?list-type=2&delimiter=/).
- Stage IV: [NCEP Q&A](https://www.emc.ncep.noaa.gov/mmb/SREF/pcpanl/QandA/); [CNRFC](https://www.cnrfc.noaa.gov/has_training/prism.html).
- MRMS: [WDTD Multi-Sensor QPE](https://vlab.noaa.gov/web/wdtd/-/multi-sensor-qpe); [IEM](https://mesonet.agron.iastate.edu/archive/mrms.php).

The July–September 2026 nClimGrid-Daily files all appeared on 6 October 2026. That may mean a production gap; this is
an inference from file dates only.

## The four risks

- **DIRS-1 (external calibration service): partly supports.** The daily grids (and monthly grids east of the Rockies
  from 2002) need Stage IV, made by RFCs and NCEP, and MRMS for the radar weight. Both run normally, but the RFCs lost
  staff in 2025. The normals and DEM are in-house, which contradicts the risk for them. The dependence also runs the
  other way: Stage IV in the West and MRMS use PRISM's normals.
- **DIRS-2 (aging out or losing funding): supports for radar, COOP, ASOS and SNOTEL.**
  - Supports: NEXRAD is past its design life; MRMS's developers were threatened (reversed for FY2026, pending for
    FY2027); COOP and ASOS are under strain.
  - Contradicts: AgriMet, the mesonets and CDEC are growing or were backfilled by states, and SNOTEL's QC link to PRISM
    is funded for FY2026.
- **DIRS-3 (upstream feeds vulnerable): supports moderately.**
  - Supports: radar outages and staffing losses are real; COOP fell 6% in PRISM's July lists; the one PRISM data
    incident (2025) was internal.
  - Contradicts: total stations rose 14% and grids are on time.
- **DIRS-5 (no alternative supplier): contradicted for the dataset, supported for its high-resolution niche.**
  - Contradicts: nClimGrid-Daily and Daymet are independent, current replacements, though coarser in the mountains
    (Daymet) or longer-lagged (Daymet yearly).
  - Supports: the substitutes nearest PRISM in detail (gridMET, AORC, western Stage IV, MRMS) use PRISM, so losing
    PRISM would weaken them too.
  - For radar inputs: MRMS is PRISM's planned replacement for Stage IV.

## Gaps

- **Station counts:** for three days only, not by year or season. A full count needs every daily `.stn.csv` (one per
  grid zip; PRISM's web service limits repeat downloads).
- **Stage IV status from NCEP itself:** not read.
- **Radar outages:** no official count or duration. NWS's per-site status pages hold them.
- **FY2027 appropriations for OAR/NSSL and 3DEP:** not enacted. The checker found no full-year law. The earlier run
  and the checker's search both name a continuing resolution to 11 December 2026 (not read here). The next law or
  continuing resolution settles them.
- **Carried forward:** the COOP, ASOS, USCRN and CoCoRaHS ratings come from the earlier run
  [NOAA Rain Gauges: Threat assessment](archive.html?id=noaa-rain-gauges&page=threats). Only SNOTEL got new searches.
- **Not read:** Abatzoglou 2013 (gridMET) and Fall et al. 2023 (AORC).

## Sources

**PRISM's own documents and data**
- [PRISM Group, Descriptions of PRISM Spatial Datasets, Feb 2026](https://prism.oregonstate.edu/documents/PRISM_datasets.pdf)
- [PRISM Group, What's New](https://prism.oregonstate.edu/whatsnew/)
- [PRISM Group, Known Issues](https://prism.oregonstate.edu/issues/)
- [PRISM Group, Data Alert 15 Sep 2025](https://prism.oregonstate.edu/notices/notice_20250915.php)
- [PRISM Group, Data Announcement 1 Oct 2025](https://prism.oregonstate.edu/notices/notice_20251001.php)
- [PRISM Group, update calendar](https://prism.oregonstate.edu/calendar/list.php)
- Station lists for 1 July [2024](https://services.nacse.org/prism/data/get/us/4km/ppt/20240701), [2025](https://services.nacse.org/prism/data/get/us/4km/ppt/20250701) and [2026](https://services.nacse.org/prism/data/get/us/4km/ppt/20260701)
- Papers: [Daly et al., 2021](https://prism.oregonstate.edu/pubs/link/2021_daly-etal_jtech.pdf); [Daly and Newman, 2023](https://prism.oregonstate.edu/pubs/link/2023_daly-newman_occri-osu-pub.pdf); [Daly et al., 2008](https://prism.oregonstate.edu/pubs/link/2008_daly-etal_ijoc.pdf)

**Radar and NOAA budgets**
- NWS notices: [SCN 20-45, 2020](https://www.weather.gov/media/notification/pdf2/scn20-45rtma_2.8_aab.pdf); [SCN 25-46, 2025](https://www.weather.gov/media/notification/pdf_2025/scn25-46_Updated_MRMS_v12.3.pdf); [Service Change Notices index](https://www.weather.gov/notification/)
- CRS: [R49027, 2026](https://www.everycrsreport.com/files/2026-07-10_R49027_317178ef6f024fe3a5b817f988bede22791cfea2.html); [IF13024, 2026](https://www.everycrsreport.com/files/2026-03-12_IF13024_eb7ce330a93e719e4ae88b7880d3a76d47b0721b.html); [IF13275, 2026](https://www.everycrsreport.com/files/2026-07-28_IF13275_f48bb12a25db1d3445b31a62ef4a7b6069697bf3.html) (read via mirror)
- [Commerce OIG, OIG-26-003, 2025](https://www.oig.doc.gov/wp-content/OIGPublications/OIG-26-003_TMC_FY_2026_SECURED-1.pdf)
- [Senate Appropriations, CJS FY2027 explanatory statement](https://www.appropriations.senate.gov/imo/media/doc/cjs_explanatory_stmt.pdf)
- [University of Oklahoma, CIWRO renewal, 2026](https://ou.edu/news/articles/2026/october/ciwro-continues-life-saving-research-with-five-year-renewal)
- News (all read via WebFetch extracts): [KGOU, 2025](https://www.kgou.org/weather-and-climate/2025-07-01/latest-noaa-budget-plan-would-eliminate-severe-storms-lab-ou-institute); [CBS Chicago, 2025](https://www.cbsnews.com/chicago/news/national-weather-service-staffing-shortages-making-forecasts-worse); [LAist, 2025](https://laist.com/news/stabilizing-operations-national-weather-service-hires-again-after-trump-cuts); [KUOW, 2025](https://www.kuow.org/stories/snow-or-no-northwest-s-water-outlook-gets-murky-with-federal-cuts); [Balanced Weather, 2026](https://balancedweather.substack.com/p/recent-nexrad-outages-show-the-importance)
- [NPR, 2025](https://www.npr.org/2025/05/16/nx-s1-5387725/cuts-to-the-federal-government-may-impact-nations-weather-forecasts)

**Station networks**
- SNOTEL: [UW CESU, NRCS–OSU agreement FY2026](https://depts.washington.edu/pnwcesu/project/qc-portal-snotel-scan-data-estimation-2/); [NRCS Nevada, 2025](https://www.nrcs.usda.gov/state-offices/nevada/news/nevada-snow-survey-whats-new-for-2026); [Synoptic status, 2026](https://status.synopticdata.com/incidents/pwy6clq17p2m)
- AgriMet: [Oregon WRD, Sept 2026](https://www.oregon.gov/owrd/programs/Research/WaterBudgetInfo/Shared%20Documents/OWRD%20Water%20Use%20Bi-annual%20Update_Ed2_Sept%202026.pdf); [Reclamation, AgriMet News](https://www.usbr.gov/pn/agrimet/news.html)
- CDEC and California: [Assembly Sub 4, Mar 2026](https://abgt.assembly.ca.gov/system/files/2026-03/march-4-sub-4-agenda-cnra-pt-1_0.pdf); [Senate Sub 2, May 2026](https://sbud.senate.ca.gov/system/files/2026-05/05.07.2026-agenda-cnra-iii-water-pdf.pdf); [California Enacted Budget Summary 2026–27](https://ebudget.ca.gov/2026-27/pdf/Enacted/BudgetSummary/NaturalResourcesandEnvironment.pdf); [Sen. Padilla letter, Dec 2025](https://www.padilla.senate.gov/wp-content/uploads/12.22.25-Letter-to-USDA-DOC-on-Diminished-Water_Weather-Forecasting-and-Snowpack-Survey-Capacity.pdf)
- Mesonets: [NOAA testimony, Mar 2026](https://docs.house.gov/meetings/AP/AP19/20260325/119094/HHRG-119-AP19-Wstate-JordanT-20260325.pdf); [S. Rept. 119-83](https://www.govinfo.gov/content/pkg/CRPT-119srpt83/html/CRPT-119srpt83.htm); [Sen. Schumer, 2025](https://www.schumer.senate.gov/newsroom/press-releases/schumer-demands-trump-admin-immediately-reverse-ripping-away-funding-for-ualbanys-mesonet-new-yorks-state-of-the-art-weather-tracking-system-that-helps-keep-upstate-ny-communities-prepared-and-safe-during-storms); [UAlbany, 2026](https://www.albany.edu/news-center/news/2026-landmark-state-funding-boosts-new-york-state-mesonet); [UNL, 2026](https://research.unl.edu/blog/mesonet-crosses-100-station-mark-serves-wide-range-of-nebraska-needs/)
- ECCC: [Departmental Plan 2026–27](https://www.canada.ca/en/environment-climate-change/corporate/transparency/priorities-management/departmental-plans/2026-2027.html); [QP note, 2025](https://search.open.canada.ca/qpnotes/record/ec%2CECCC-QP-000010); [Canadian Underwriter, 2026](https://canadianunderwriter.ca/2026/02/13/will-feds-science-cuts-threaten-canadas-ability-to-confront-climate-crises/); [CP24, Feb 2026](https://www.cp24.com/news/canada/2026/02/26/it-saves-lives-plan-to-nix-some-federal-weather-services-draws-heat/); [CP24, Jun 2026](https://www.cp24.com/news/canada/2026/06/11/wake-up-call-weather-experts-express-concern-following-environment-canadas-cuts-to-radar-research-team/)
- Elevation: [CRS IF13079, 2025](https://www.everycrsreport.com/files/2025-08-06_IF13079_cdf8b4a198271c3c190f15ffa338a08525edf551.pdf); [CRS IF13025, 2026](https://www.everycrsreport.com/files/2026-02-23_IF13025_53d2429f09d2cb39df4425e86b347f120aa33e5d.pdf); [NSGIC, 2026](https://nsgic.org/wp-content/uploads/2026/05/Core-Science-National-Geospatial-Programs.pdf)

**Substitutes**
- nClimGrid: [NCEI, nClimGrid-Daily](https://www.ncei.noaa.gov/products/land-based-station/nclimgrid-daily); [NESDIS notice, 2025](https://www.nesdis.noaa.gov/news/nclimgrid-daily); [NCEI 2026 directory](https://www.ncei.noaa.gov/data/nclimgrid-daily/access/grids/2026/); [Durre et al., 2022](https://repository.library.noaa.gov/view/noaa/49305/noaa_49305_DS1.pdf); [Vose et al., 2014](https://www.ncei.noaa.gov/monitoring-content/monitoring-references/docs/vose-et-al-2014.pdf); [ORCID record](https://pub.orcid.org/v3.0/0000-0001-5689-3846/employments)
- Daymet: [ORNL DAAC, Daymet V4 R1 guide](https://daac.ornl.gov/DAYMET/guides/Daymet_Daily_V4R1.html); [Thornton et al., 2021](https://daymet.ornl.gov/files/Thornton_Daymet_V4_submitted_2021-01-20.pdf); [Earthdata Forum, 2026](https://forum.earthdata.nasa.gov/viewtopic.php?p=25394); [Earthdata Forum, 2025](https://forum.earthdata.nasa.gov/viewtopic.php?p=23795)
- gridMET: [Climatology Lab, gridMET](https://www.climatologylab.org/gridmet.html); [gridMET data directory](https://www.northwestknowledge.net/metdata/data/)
- AORC: [NWS OWP, AORC v1.1 methods](https://www.weather.gov/media/owp/operations/aorc_v1_1_methods.pdf); [AWS registry](https://registry.opendata.aws/noaa-nws-aorc/); [AORC 1-km bucket listing](https://noaa-nws-aorc-v1-1-1km.s3.amazonaws.com/?list-type=2&delimiter=/)
- Stage IV: [NCAR GDEX d507005](https://gdex.ucar.edu/datasets/d507005/); [NCEP Stage II/IV Q&A](https://www.emc.ncep.noaa.gov/mmb/SREF/pcpanl/QandA/); [CNRFC](https://www.cnrfc.noaa.gov/has_training/prism.html)
- MRMS: [WDTD, Mountain Mapper](https://vlab.noaa.gov/web/wdtd/-/qpe-mountain-mapper); [WDTD, Multi-Sensor QPE](https://vlab.noaa.gov/web/wdtd/-/multi-sensor-qpe); [Iowa State IEM, MRMS archive](https://mesonet.agron.iastate.edu/archive/mrms.php)
