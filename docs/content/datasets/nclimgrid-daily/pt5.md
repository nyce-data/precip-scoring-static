**No input to nClimGrid-Daily's precipitation was terminated between January 2024 and December 2026, and no month is missing. But its station pool is shrinking, and mostly at COOP: like-for-like, the dataset's own observation density fell 7.9% from 2022–23 to 2026, and GHCN-Daily's contiguous-US precipitation reports from its three input networks fell 7.5%, nine-tenths of that from COOP (reporting COOP stations down from about 5,330 to 4,908). ASOS reports fell 5.2% and SNOTEL held steady. Around that, NWS has proposed "right-sizing" the ~6,700-site COOP network and ended a COOP reporting route, and the FAA is replacing about 206 ASOS sites with AWOS-C for budget reasons. Overall rating: imminent (the loss is already in the data), with the larger COOP and NCEI cuts still emerging.** Confidence: moderate overall, high for the counts. Helene (2024) and the 2025 shutdown caused delays, not lost months. Every substitute is operating, but Daymet, PRISM and gridMET draw on the same COOP/GHCN-Daily stations, so they are not independent.

## Rating by input

| Input (operator) | What happened, Jan 2024–Dec 2026 | Status | Rating | DIRS |
|---|---|---|---|---|
| GHCN-Daily (NCEI): the only feed; all stations arrive through it | Berkeley Earth reports it "broken or … degraded" since late Aug 2025, its global intake falling from ~20,000 stations a month to ~15,000 in late 2025 and ~6,700 for March 2026; NCEI's cloud-migration alert warns of "delayed data archival and slower update cycles" to 31 Dec 2026; Environment Canada feed lost Apr 2024 (not a CONUS input). Still updating on 2 Dec 2026, but the observations it passes to nClimGrid-Daily fell about 8% by 2026 (below). | reported; alert in effect; decline seen in the dataset | imminent | DIRS-3 supports; DIRS-5 supports (single feed) |
| COOP (NWS; volunteers): 72% of input-network reports in 2022–23 | Reporting stations fell from about 5,330 (2022–23) to 4,908 (2026, Jan–Jul mean) and reports by 9.2%. Request for comment, 7 May 2026: "Right-sizing … the existing ~6,700-site COOP network", commercial sensors, mesonets as alternatives; no decision found. IV-ROCS phone reporting (the backup during WxCoder outages) ended by 30 Apr 2026. | decline under way; right-sizing proposed; IV-ROCS ordered | imminent (station loss); emerging (right-sizing) | DIRS-2 supports; DIRS-3 supports |
| ASOS and other first-order (WBAN): 17% of input-network reports | Reports fell 5.2% by 2026 while reporting stations fell only 1.8%, so more missing days per station. FAA moving 207 ASOS (NWS FAQ; 206 on FAA's page) to AWOS-C, 2025–2029, "a budgetary decision"; NWS: AWOS "cannot serve as a direct replacement for official NWS climate archiving"; NWS observations procurement line 36,200 (FY2025 actual) → 16,200 (FY2026 enacted), $ thousands. | enacted; decline under way | imminent | DIRS-2 supports; DIRS-3 supports |
| SNOTEL (USDA NRCS): 11% of input-network reports | Reports and reporting stations unchanged in 2026 against 2022–23 (a 1.6% dip in 2025). 2025: Portland office 12 → 5 staff, 23% NRCS RIF expected, sites offline longer. 2026: full maintenance seasons; Nevada 95 of 96 sites upgraded (30 Nov 2026). | staff cuts enacted 2025; no loss in the data | no current threat in the data; staffing risk emerging | DIRS-2 supports (2025 staffing), contradicted by the 2026 counts |
| nClimGrid-Monthly (NCEI), the scaling target | Current (Oct 2026 files written 4–5 Nov 2026); built from GHCN-Daily, not an independent input. Only 2025 change: Hawaii added. | operating | no current threat found | DIRS-2 contradicts; DIRS-5 supports (same upstream) |
| ANUSPLIN (ANU Fenner School) | Still sold (overseas government $1200 new); 4.4 posted free on Zenodo, CC-BY-4.0, 1 Aug 2026; author Hutchinson is Emeritus; no end of support. | in effect | no current threat found | DIRS-5 contradicts; DIRS-2 weakly supports (key person) |
| Ancillary fields | Elevation from USGS GTOPO30 and slope-aspect indices from it: a fixed grid, not a feed. | static | no current threat found | none |
| Calibration facility | None: the only adjustment is NCEI's own scaling to nClimGrid-Monthly. | n/a | no current threat found | DIRS-1 contradicts |
| Producer (NCEI) | Helene shut Asheville systems (Oct 2024); 2025 shutdown paused climate products; FY2026 request $52.0M vs $69.0M enacted; FY2027 request $52.0M, House $60.0M, Senate $70.0M (pending). | past disruptions; cuts proposed | emerging | DIRS-2 supports (requests), contradicts (enacted); DIRS-3 supports |

Sources by row: GHCN-Daily [Berkeley Earth, 2026](https://berkeleyearth.org/march-2026-temperature-update/), [NCEI Alerts](https://www.ncei.noaa.gov/alerts), [GHCN-Daily status.txt](https://www.ncei.noaa.gov/pub/data/ghcn/daily/status.txt), [ghcnd-version.txt](https://www.ncei.noaa.gov/pub/data/ghcn/daily/ghcnd-version.txt); COOP [Federal Register 2026-09099](https://public-inspection.federalregister.gov/2026-09099.pdf), [NWS Indianapolis, IV-ROCS](https://www.weather.gov/ind/ivrocs); ASOS [NWS ASOS FAQ](https://www.weather.gov/asos/FAQ.html), [FAA ASWON](https://www.faa.gov/air_traffic/weather/aswon), [NWS Louisville, 2026](https://www.weather.gov/lmk/FrankfortASOSRetiringasOfficialNWSClimateSite), [NOAA FY2027 CJ](https://www.noaa.gov/sites/default/files/2026-04/FY2027-NOAA-CJ-Submission.pdf); SNOTEL [OPB, 2025](https://www.opb.org/article/2025/03/11/snow-or-no-northwests-water-outlook-gets-murky-with-federal-cuts/), [coalition letter, 2025](https://www.mountaineers.org/conservation/advocacy/comment-letters/2025-comment-letters/04-17-25-outdoor-recreation-snotel-support-letter-to-usda-nrcs.pdf), [NRCS Nevada, Nov 2026](https://www.nrcs.usda.gov/programs-initiatives/sswsf-snow-survey-and-water-supply-forecasting-program/news/nevada-snow-survey), [NRCS Idaho, Jan 2026](https://content.govdelivery.com/accounts/USDAFARMERS/bulletins/4003651); nClimGrid-Monthly [C00332 metadata](https://www.ncei.noaa.gov/metadata/geoportal/rest/metadata/item/gov.noaa.ncdc:C00332/html), [listing](https://www.ncei.noaa.gov/data/nclimgrid-monthly/access/); ANUSPLIN [ANU prices](https://fennerschool.anu.edu.au/research/products/prices), [Zenodo](https://zenodo.org/records/21732217), [ANU profile](https://fennerschool.anu.edu.au/people/michael-hutchinson); ancillary and calibration [Durre et al., 2022](https://repository.library.noaa.gov/view/noaa/49305/noaa_49305_DS1.pdf), [Vose et al., 2014](https://www.ncei.noaa.gov/monitoring-content/monitoring-references/docs/vose-et-al-2014.pdf); NCEI [FY2026 CJ](https://www.noaa.gov/sites/default/files/2025-06/NOAA%20FY26%20Congressional%20Justification.pdf), [FY2026 enacted statement](https://www.appropriations.senate.gov/imo/media/doc/fy26_cjs_jes.pdf), [House Report 119-652](https://www.govinfo.gov/content/pkg/CRPT-119hrpt652/html/CRPT-119hrpt652.htm), [Senate FY2027 statement](https://www.appropriations.senate.gov/imo/media/doc/cjs_explanatory_stmt.pdf).

**Share of the dataset:** NCEI doesn't publish one. Counted from GHCN-Daily, the pool nClimGrid-Daily draws on (contiguous-US precipitation reports that passed GHCN-Daily's QC, January–July 2022–23): COOP 72.2%, WBAN/ASOS 16.6%, SNOTEL 11.2% (table below). These are shares of the reports available, not of the stations used on a given day. A 2026 study of the Southeast found nClimGrid "consistently relied more on COOP than first-order gauges", and linked its growing dry bias to more reliance on ASOS gauges as COOP declined ([HESS, 2026](https://hess.copernicus.org/articles/30/1999/2026/hess-30-1999-2026.pdf); moderate confidence, one regional study).

## What the dataset's own record shows

- **No gaps or version changes (high).** Every month from January 2023 to October 2026 has a scaled grid and a version file reading "v1-0-0 complete"; the version is still v1.0.0. One software build change came with the February 2025 data (vv1-0-0-20221002 → vv1-0-0-20250416), recorded nowhere else. No status, readme or guide file has changed since 23 September 2022 ([NCEI version files](https://www.ncei.noaa.gov/data/nclimgrid-daily/access/grids/2025/ncdd-202502-version.txt); [aux status](https://www.ncei.noaa.gov/data/nclimgrid-daily-auxiliary/doc/nclimgrid-daily_aux_status-web.txt); [doc folder](https://www.ncei.noaa.gov/data/nclimgrid-daily-auxiliary/doc/)).
- **Late files (moderate).** Scaled files normally appear 64–68 days after the month. July 2024 came 80 days after (19 Oct 2024), weeks after Helene shut NCEI's Asheville systems, when NCEI said "all archived data" was inaccessible and recovery could take three months ([NCEI, 4 Oct 2024](https://www.ncei.noaa.gov/news/helene-devastates-southeast-impacts-noaa-ncei-headquarters); [NOAA, 17 Oct 2024](https://www.noaa.gov/news-release/update-hurricane-helenes-impacts-on-noaas-national-centers-for-environmental-information)). NCEI gives no cause for the delay; the link is inferred from the dates. No file was written between 4 Sept and 4 Dec 2025, across the 1 Oct–12 Nov shutdown, when NCEI's climate products paused ([NC State Climate Office, 2025](https://climate.ncsu.edu/blog/2025/11/unwrapping-our-weather-tricks-and-treats-from-october/); [Commerce lapse plan](https://www.commerce.gov/sites/default/files/2025-09/DOC-Lapse-Plan-2025.pdf)); September and October 2025 then came on schedule ([2024 listing](https://www.ncei.noaa.gov/data/nclimgrid-daily/access/grids/2024/), [2025 listing](https://www.ncei.noaa.gov/data/nclimgrid-daily/access/grids/2025/)).
- **Still fed (high).** The November 2026 preliminary grid (1–27 Nov) was built on 29 Nov from GHCN-Daily 3.35 files of that day ([version file](https://www.ncei.noaa.gov/data/nclimgrid-daily/access/grids/2026/ncdd-202611-version.txt)).
- **Observation density is falling (high for the figures, computed by this run).** The auxiliary files give, for every grid point and day, the "Count of precipitation observations within 30 miles of each gridpoint" (`cntp`). This run averaged it over all 469,758 grid cells for each of the 59 months from January 2022 to November 2026 ([auxiliary files](https://www.ncei.noaa.gov/data/nclimgrid-daily-auxiliary/access/)). Two patterns:
  - **A steady decline.** Every normally timed month from September 2025 to July 2026 is 7–9% below the same month in 2022–23. The decline started in 2024 and deepened through 2025, the period of the ASOS, COOP and SNOTEL pressures above and of Berkeley Earth's GHCN-Daily report. The files hold no station IDs, so the loss can't be pinned on a network.
  - **Early builds stay thin.** Some months were built only days after the month ended, yet are marked "complete" and haven't been rebuilt: August 2025 is 28% below normal, September and October 2026 are 29–30% below. Since August 2026 NCEI has posted scaled files within about a week instead of about 65 days, so recent "complete" months rest on far fewer reports. NCEI gives no reason.

| Period (Jan–Jul, normally timed builds) | Mean `cntp` per cell-day | Change vs 2022–23 |
|---|---|---|
| 2022 | 4.189 | (baseline) |
| 2023 | 4.196 (Jun excluded: early build) | (baseline) |
| 2024 | 4.139 | −1.3% |
| 2025 | 3.997 (Jul excluded: early build) | −4.7% |
| 2026 | 3.861 | −7.9% |

| Early-built month | Days after month end | Mean `cntp` | Change vs same month 2022–23 |
|---|---|---|---|
| Aug 2025 | 4 | 3.077 | −27.7% |
| Sep 2026 | 6 | 3.018 | −28.8% |
| Oct 2026 | 5 | 2.961 | −30.2% |
| Nov 2026 (prelim, 1–27 Nov) | 0 | 2.719 | −35.1% |

Sources: computed by this run from NCEI's [auxiliary obcounts files](https://www.ncei.noaa.gov/data/nclimgrid-daily-auxiliary/access/) (`work/raw/main/obc_counts_by_month.txt`, scripts in `work/code/`); posting lags from the grid listings and version files. Normally timed builds are those posted 60 or more days after month end (usual range 64–74). "Change" compares with the mean of the same months in 2022 and 2023, leaving out early builds.

**Which network lost the reports.** Contiguous-US precipitation reports in GHCN-Daily that passed its QC, January–July monthly means (counted by this run from NCEI's [yearly GHCN-Daily files](https://www.ncei.noaa.gov/pub/data/ghcn/daily/by_year/) and [station list](https://www.ncei.noaa.gov/pub/data/ghcn/daily/ghcnd-stations.txt), as of 3 Dec 2026):

| Network (ID prefix) | Reports/month 2022–23 | Reports/month 2026 | Change | Reporting stations 2022–23 → 2026 | Change |
|---|---|---|---|---|---|
| COOP (USC) | 152,455 | 138,407 | −9.2% | 5,329 → 4,908 | −7.9% |
| WBAN: ASOS, other first-order, USCRN (USW) | 34,989 | 33,179 | −5.2% | 1,191 → 1,169 | −1.8% |
| SNOTEL/SCAN (USS) | 23,656 | 23,646 | 0.0% | 783 → 782 | −0.1% |
| **Three input networks** | 211,099 | 195,232 | **−7.5%** | | |
| CoCoRaHS (US1), not an input | 428,351 | 444,791 | +3.8% | 18,524 → 19,078 | +3.0% |

COOP accounts for 14,047 of the 15,866 reports a month lost (89%). The drop deepened year by year: COOP reports were −1.9% in 2024, −5.9% in 2025 and −9.2% in 2026. CoCoRaHS grew over the same years but isn't used by nClimGrid-Daily. Late reports for earlier months are included, so 2026 could still rise a little.

## Replacements for inputs that failed

None replaces a lost COOP or ASOS station inside nClimGrid-Daily itself. Around the inputs:
- **COOP:** WxCoder replaces IV-ROCS; NWS proposes commercial sensors and mesonet data "as a key network augmentation tool" ([Federal Register 2026-09099](https://public-inspection.federalregister.gov/2026-09099.pdf); [NWS Twin Cities](https://www.weather.gov/mpx/NWS_COOP_Program_Request_For_Comment)).
- **ASOS:** AWOS-C replaces FAA sites; at Frankfort, KY a Kentucky Mesonet site fills in for climate records ([NWS Louisville](https://www.weather.gov/media/lmk/2026/KFFT%20Press%20Release.docx.pdf)).
- **GHCN-Daily:** version 3.32 (25 Mar 2025) added "short time delay updates of Daily Summary Messages (DSMs) from U.S. Airports" via the High Plains Regional Climate Center, a second route for airport data ([GHCN-Daily status.txt](https://www.ncei.noaa.gov/pub/data/ghcn/daily/status.txt)). NCEI also built an "alternative approach" after Environment Canada's feed stopped, and Daymet took Canadian data directly from ECCC for 2024–2025 "Due to technical issues with Environment Canada's daily update feed" ([Daymet V4R1 guide](https://daac.ornl.gov/DAYMET/guides/Daymet_Daily_V4R1.html)). These show workarounds exist, not that any is used for US stations.

## Substitutes for nClimGrid-Daily

| Product (producer) | Period | Resolution | Status, Dec 2026 | Update lag | Stations shared with nClimGrid-Daily? |
|---|---|---|---|---|---|
| [PRISM AN daily](https://prism.oregonstate.edu/documents/PRISM_datasets.pdf) (Oregon State) | 1981– | 800 m and 4 km | operating; 800 m free since Mar 2025; formats changed Oct 2025 | next day, re-modeled for 6 months ([calendar](https://prism.oregonstate.edu/calendar/list.php)) | yes: COOP in all datasets ("part of the GHCN-D database"), plus CoCoRaHS and radar |
| [gridMET](https://www.climatologylab.org/gridmet.html) (Climatology Lab) | 1979– | ~4 km | "semi-operational", "pro-bono"; Earth Engine copy to 30 Nov 2026 | ~1 day | yes: PRISM anomalies plus NLDAS-2, itself built on CPC's COOP-based gauge analysis |
| [CPC CONUS daily](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_CONUS/DOCU/PRCP_CU_GAUGE_V1.0CONUS_0.25deg.README) (NOAA CPC) | 1979– | 0.25° | operating; CPC to merge into WPC (announced Feb 2026), nothing said about this analysis | real time, later reprocessed | partly: River Forecast Center and HADS reports (about 8000), a separate feed from GHCN-Daily but largely the same COOP observers |
| [Daymet V4R1](https://daac.ornl.gov/cgi-bin/dsviewer.pl?ds_id=2129) (ORNL DAAC) | 1980–2025 | 1 km | operating; 2025 data slipped from end of March to end of April 2026 | yearly; provisional monthly product | yes: all station data from GHCN-Daily |
| [AORC v1.1](https://registry.opendata.aws/noaa-nws-aorc/) (NWS OWP) | 1979–2025 (stores) | hourly; 30 arc-seconds ("~800 m" on AWS, "~1 km" in OWP's name) | operating; rows regenerated Apr 2026; update frequency "To be determined" | 10-day lag; public stores yearly | least: Stage IV radar-gauge analyses since 2002, uncorrected after 2015; earlier years tie to NLDAS-2 and gauge climatologies, including nClimGrid's monthly paper |

Sources by row: PRISM [datasets document](https://prism.oregonstate.edu/documents/PRISM_datasets.pdf), [FAQ](https://prism.oregonstate.edu/faq/); gridMET [Climatology Lab](https://www.climatologylab.org/gridmet.html), [Earth Engine](https://developers.google.com/earth-engine/datasets/catalog/IDAHO_EPSCOR_GRIDMET), [NLDAS-2](https://ldas.gsfc.nasa.gov/nldas/v2/forcing), [CPC Atlas 7](https://www.cpc.ncep.noaa.gov/research_papers/ncep_cpc_atlas/7/atlas_7.html); CPC [README](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_CONUS/DOCU/PRCP_CU_GAUGE_V1.0CONUS_0.25deg.README), [Chen et al., 2008](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/Chen_et_al_2008_JGR_Gauge_Algo.pdf), [Higgins et al., 2000](https://www.cpc.ncep.noaa.gov/products/outreach/research_papers/ncep_cpc_atlas/7/atlas_7.html), [Bloomberg via Spokesman-Review, 2026](https://www.spokesman.com/stories/2026/feb/27/us-climate-forecaster-to-be-absorbed-in-weather-ag/); Daymet [V4R1 guide](https://daac.ornl.gov/DAYMET/guides/Daymet_Daily_V4R1.html), [landing page](https://daac.ornl.gov/cgi-bin/dsviewer.pl?ds_id=2129), [Monthly Latency guide](https://daac.ornl.gov/DAYMET/guides/Daymet_V4_Daily_MonthlyLatency.html), [Earthdata Forum](https://forum.earthdata.nasa.gov/viewtopic.php?p=25779); AORC [AWS registry](https://registry.opendata.aws/noaa-nws-aorc/), [methods v1.1](https://www.weather.gov/media/owp/operations/aorc_v1_1_methods.pdf), [S3 listing](https://noaa-nws-aorc-v1-1-1km.s3.amazonaws.com/?delimiter=/), [Stage IV Q&A](https://www.emc.ncep.noaa.gov/mmb/SREF/pcpanl/QandA/).

The closest like-for-like replacement is PRISM AN daily (next-day, finer grid, more networks), but losing COOP stations would hit it too. AORC is the most independent of GHCN-Daily but is hourly, model-oriented, and not extended past 2025 in its public stores.

## The four risks

- **DIRS-1 (external calibration service): contradicted.** No outside calibration facility; scaling is to NCEI's own monthly product (high).
- **DIRS-2 (upstream networks aging out or losing funding): supported.** COOP, the largest input (72% of reports), has lost about 420 reporting stations (−7.9%) since 2022–23, and ASOS reports fell 5.2%. The ASOS-to-AWOS-C switch, the cut NWS observations line and the COOP right-sizing proposal are funding-driven. Against: SNOTEL's counts are unchanged despite its 2025 staff losses, Congress restored NCEI's FY2026 funding, and no network was ended. Why COOP stations stopped reporting isn't stated by NWS (high for the counts, moderate for cause).
- **DIRS-3 (upstream data feeds vulnerable): supported.** Helene, the shutdown, the cloud-migration alert and the IV-ROCS shutdown all touched the feed. In the dataset these show as late files and as "complete" months built early with 28–30% fewer observations, not as lost months (high for events and figures, moderate for cause).
- **DIRS-5 (no alternative supplier): mixed.** For the inputs, supported: GHCN-Daily is the only feed, and nClimGrid-Monthly comes from it too. For the dataset, contradicted: five substitutes operate, though three share its stations (moderate).

## Gaps

- **Why COOP stations stopped reporting:** not published. NWS holds station closures in its COOP records (the right-sizing RFC gives no closure count); NCEI's station inventory (`ghcnd-inventory.txt`) would show which stations ended.
- **Decisions pending:** the COOP right-sizing outcome (NWS; comments closed 8 Jun 2026, sources-sought 1305M2-COOP closed 13 Jul 2026), FY2027 NCEI appropriations (on a continuing resolution) and what WPC does with CPC's CONUS analysis.
- **Not read:** the monthly nClimGrid THREDDS catalog (timed out), the 2026 USDA NRCS explanatory notes, NRCS's national SNOTEL count report (behind a form), The Water Desk Q&A (403).
- **Prelim behavior during Helene and the shutdown:** not checkable from today's listings, since prelim files are deleted once scaled files exist.

## Sources

**Operators and producers (official)**

- [NOAA NCEI, GHCN-Daily by_year files 2022-2026 and ghcnd-stations.txt (contiguous-US PRCP reports and stations by network, counted by this run), files dated 2026-12-03](https://www.ncei.noaa.gov/pub/data/ghcn/daily/by_year/)
- [NOAA National Weather Service, Federal Register 2026-09099: NWS Cooperative Observer Program request for comment, 2026-05-07](https://public-inspection.federalregister.gov/2026-09099.pdf)
- [NOAA NWS Louisville, NWS Louisville: Frankfort (KFFT) ASOS retired as official climate site, 2026-07-17](https://www.weather.gov/media/lmk/2026/KFFT%20Press%20Release.docx.pdf)
- [NOAA NCEI, GHCN-Daily status.txt, 2026-09-30](https://www.ncei.noaa.gov/pub/data/ghcn/daily/status.txt)
- [NOAA NWS Indianapolis, Information on IV-ROCS (NWS Indianapolis), undated (2026)](https://www.weather.gov/ind/ivrocs)
- [NOAA, NOAA FY2027 Congressional Justification (NWS PAC, Observations), 2026](https://www.noaa.gov/sites/default/files/2026-04/FY2027-NOAA-CJ-Submission.pdf)
- [NOAA NCEI, Index of /data/nclimgrid-daily/access/grids/2024/, listing as retrieved 2026-12-03](https://www.ncei.noaa.gov/data/nclimgrid-daily/access/grids/2024/)
- [NOAA NCEI, Index of /data/nclimgrid-daily/access/grids/2025/, listing as retrieved 2026-12-03](https://www.ncei.noaa.gov/data/nclimgrid-daily/access/grids/2025/)
- [NOAA NCEI, ncdd-202611-version.txt, 2026-11-29](https://www.ncei.noaa.gov/data/nclimgrid-daily/access/grids/2026/ncdd-202611-version.txt)
- [NOAA NCEI, Monthly version files ncdd-YYYYMM-version.txt, Jan 2023-Nov 2026 (47 files), 2023-2026](https://www.ncei.noaa.gov/data/nclimgrid-daily/access/grids/2025/ncdd-202502-version.txt)
- [NOAA NCEI, Index of /data/nclimgrid-daily-auxiliary/doc/ and /data/nclimgrid-daily/doc/, listing as retrieved 2026-12-03](https://www.ncei.noaa.gov/data/nclimgrid-daily-auxiliary/doc/)
- [NOAA NCEI, Status of the Web-Accessible Folder for nClimGrid-Daily v1.0.0's Auxiliary Information, 2022-09-23](https://www.ncei.noaa.gov/data/nclimgrid-daily-auxiliary/doc/nclimgrid-daily_aux_status-web.txt)
- [NOAA NCEI, Index of /data/nclimgrid-daily-auxiliary/access/2022/ to /2026/, listings as retrieved 2026-12-03](https://www.ncei.noaa.gov/data/nclimgrid-daily-auxiliary/access/2025/)
- [PRISM Group, Oregon State University, Descriptions of PRISM Spatial Datasets for the Conterminous United States (last revised February 2026), 2026-02](https://prism.oregonstate.edu/documents/PRISM_datasets.pdf)
- [PRISM Group, Oregon State University, Updates to PRISM Daily Data since June 2026, live page, read 2026-12-03](https://prism.oregonstate.edu/calendar/list.php)
- [PRISM Group, Oregon State University, PRISM Frequently Asked Questions, live page, read 2026-12-03](https://prism.oregonstate.edu/faq/)
- [ORNL DAAC, Daymet: Monthly Latency Daily Surface Weather Data on a 1-km Grid for North America, Version 4 (user guide), not stated in quoted lines](https://daac.ornl.gov/DAYMET/guides/Daymet_V4_Daily_MonthlyLatency.html)
- [ORNL DAAC, Daymet: Daily Surface Weather Data on a 1-km Grid for North America, Version 4 R1 (ORNL DAAC landing page), live page, read 2026-12-03](https://daac.ornl.gov/cgi-bin/dsviewer.pl?ds_id=2129)
- [NASA Earthdata Forum, Expected Daymet 2025 Release Schedule - Earthdata Forum, 2026-02-16 to 2026](https://forum.earthdata.nasa.gov/viewtopic.php?p=25779)
- [NOAA Climate Prediction Center, CPC Unified Gauge-Based Analysis of Daily Precipitation over CONUS (README), not stated](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_CONUS/DOCU/PRCP_CU_GAUGE_V1.0CONUS_0.25deg.README)
- [NOAA CPC, Higgins et al. 2000, Improved United States Precipitation Quality Control System and Analysis (NCEP/CPC Atlas 7), 2000](https://www.cpc.ncep.noaa.gov/products/outreach/research_papers/ncep_cpc_atlas/7/atlas_7.html)
- [USDA NRCS Nevada, Nevada Snow Survey - What's New for 2026?, 2025-12-22](https://www.nrcs.usda.gov/state-offices/nevada/news/nevada-snow-survey-whats-new-for-2026)
- [NOAA NCEI, ghcnd-version.txt (GHCN-Daily current version), 2026-12-02](https://www.ncei.noaa.gov/pub/data/ghcn/daily/ghcnd-version.txt)
- [NOAA National Weather Service, ASOS Frequently Asked Questions (NWS ASOS program), undated (retrieved 2026-12-03)](https://www.weather.gov/asos/FAQ.html)
- [NOAA NWS Louisville, KY, Frankfort ASOS Retiring as Official NWS Climate Site, 2026 (undated on page; WKYT reported 2026-07-17)](https://www.weather.gov/lmk/FrankfortASOSRetiringasOfficialNWSClimateSite)
- [USDA NRCS Idaho, Snow Survey Newsletter - January 2026, 2026-01-13](https://content.govdelivery.com/accounts/USDAFARMERS/bulletins/4003651)
- [NOAA NWS, Opportunity for Comment: Modernization of the NWS Cooperative Observing Program (COOP), 2026 (May-June, undated on page)](https://www.weather.gov/mpx/NWS_COOP_Program_Request_For_Comment)
- [USDA NRCS Soil and Plant Science Division, Northwest Soil Survey Region, Oregon Snow Telemetry (SNOTEL) Sites Get Upgraded With Newly Added Soil Moisture and Temperature Sensors, 2026-08](https://nrcs-prod.azureedge.us/sites/default/files/2026-08/2026-NWSSR-Oregon-SNOTEL-Sites-Get-Upgraded-With-Newly-Added-Soil-Moisture-and-Temperature-Sensors.pdf)
- [Federal Aviation Administration, Aviation Surface Weather Observation Network (ASWON), 2025-09-16 (last updated)](https://www.faa.gov/air_traffic/weather/aswon)
- [USDA NRCS Nevada Snow Survey, Nevada Snow Survey - What's New for 2027?, 2026-11-30](https://www.nrcs.usda.gov/programs-initiatives/sswsf-snow-survey-and-water-supply-forecasting-program/news/nevada-snow-survey)
- [Climatology Lab, gridMET - Climatology Lab, undated](https://www.climatologylab.org/gridmet.html)
- [NOAA NWS Office of Water Prediction, NOAA Analysis of Record for Calibration (AORC) Dataset - Registry of Open Data on AWS, undated](https://registry.opendata.aws/noaa-nws-aorc/)
- [NOAA NWS Office of Water Prediction, Analysis of Record for Calibration: Version 1.1 Sources, Methods, and Verification, 2021-10](https://www.weather.gov/media/owp/operations/aorc_v1_1_methods.pdf)
- [NASA GSFC Hydrological Sciences Laboratory, NLDAS-2 Forcing Dataset Information, undated](https://ldas.gsfc.nasa.gov/nldas/v2/forcing)
- [NOAA NWS Office of Water Prediction, noaa-nws-aorc-v1-1-1km S3 bucket listing, undated](https://noaa-nws-aorc-v1-1-1km.s3.amazonaws.com/?delimiter=/)
- [NOAA NCEP Climate Prediction Center, NCEP/CPC Atlas No. 7: Improved United States Precipitation Quality Control System and Analysis (section 5.1 gauge data), undated](https://www.cpc.ncep.noaa.gov/research_papers/ncep_cpc_atlas/7/atlas_7.html)
- [NOAA NCEP Environmental Modeling Center, Q&A about NCEP Stage II/Stage IV, undated](https://www.emc.ncep.noaa.gov/mmb/SREF/pcpanl/QandA/)
- [NOAA NCEI, Helene Devastates Southeast, Impacts NOAA NCEI Headquarters, 2024-10-04](https://www.ncei.noaa.gov/news/helene-devastates-southeast-impacts-noaa-ncei-headquarters)
- [NOAA, Update on Hurricane Helene's impacts on NOAA's National Centers for Environmental Information, 2024-10-17](https://www.noaa.gov/news-release/update-hurricane-helenes-impacts-on-noaas-national-centers-for-environmental-information)
- [NOAA Physical Sciences Laboratory, PSL datasets and data products impacted by NCEI outage due to Hurricane Helene, undated (2024-2025)](https://psl.noaa.gov/data/ncei_impacted_data/)
- [NOAA NCEI, NOAA Monthly U.S. Climate Gridded Dataset (NClimGrid), metadata record C00332, Last Modified 2025-12-03](https://www.ncei.noaa.gov/metadata/geoportal/rest/metadata/item/gov.noaa.ncdc:C00332/html)
- [NOAA NCEI, Index of /data/nclimgrid-monthly/access/, listing as of 2026-12-03](https://www.ncei.noaa.gov/data/nclimgrid-monthly/access/)
- [NOAA NCEI, Index of /data/us/climdiv/monthly/current/ (nClimDiv files), listing as of 2026-12-03](https://www.ncei.noaa.gov/pub/data/cirs/climdiv/)
- [NOAA NESDIS, Notice of Changes: nClimGrid-Daily, 2025-04-28](https://www.nesdis.noaa.gov/about/documents-reports/notice-of-changes/2025-notice-of-changes/nclimgrid-daily)
- [NOAA NESDIS, 2025 Notice of Changes (pages 1-3), 2025 (list as of 2026-12-03)](https://www.nesdis.noaa.gov/about/documents-reports/notice-of-changes/2025-notice-of-changes)
- [NOAA NCEI, ncdd-202509-version.txt (with 202407, 202408, 202506-202510, 202608-202611 version files), 2025-12-04](https://www.ncei.noaa.gov/data/nclimgrid-daily/access/grids/2025/ncdd-202509-version.txt)
- [NOAA NCEI, NCEI Alerts, as of 2026-12-03](https://www.ncei.noaa.gov/alerts)
- [NOAA / Department of Commerce, NOAA Budget Estimates Fiscal Year 2026, Congressional Justification, 2025-06](https://www.noaa.gov/sites/default/files/2025-06/NOAA%20FY26%20Congressional%20Justification.pdf)
- [NOAA / Department of Commerce, NOAA Budget Estimates Fiscal Year 2027, Congressional Justification, 2026-04](https://www.noaa.gov/sites/default/files/2026-04/FY2027-NOAA-CJ-Submission.pdf)
- [House and Senate Committees on Appropriations, Division A - Commerce, Justice, Science Appropriations Act, 2026 (joint explanatory statement), 2026-01](https://www.appropriations.senate.gov/imo/media/doc/fy26_cjs_jes.pdf)
- [House Committee on Appropriations, House Report 119-652, CJS Appropriations Bill, 2027, 2026-05-15](https://www.govinfo.gov/content/pkg/CRPT-119hrpt652/html/CRPT-119hrpt652.htm)
- [Senate Committee on Appropriations, Explanatory Statement for CJS Appropriations Bill, 2027 (Senate), 2026-11-12](https://www.appropriations.senate.gov/imo/media/doc/cjs_explanatory_stmt.pdf)
- [Hutchinson, Michael Frank, ANUSPLIN 4.4 (Zenodo record, API JSON), record created 2026-08-01; publication_date 2013-08-23](https://zenodo.org/records/21732217)
- [ANU Fenner School of Environment & Society, ANUSPLIN (Version 4.4), undated](https://fennerschool.anu.edu.au/research/products/anusplin-version-4-4)
- [ANU Fenner School of Environment & Society, Prices (Fenner School software), undated](https://fennerschool.anu.edu.au/research/products/prices)
- [ANU Fenner School of Environment & Society, Michael Hutchinson (staff profile), undated](https://fennerschool.anu.edu.au/people/michael-hutchinson)
- [NOAA NCEI, Gridded 5km GHCN-Daily Temperature and Precipitation Dataset (nClimGrid/CLIMGRID) readme, 2015-07-15 (file name)](https://www.ncei.noaa.gov/pub/data/metadata/documents/C00332_nClimGrid_v1.0_readme_c20150715.txt)
- [NOAA NCEI, Status of the Web-Accessible Folder for nClimGrid-Daily v1.0.0, 2022-09-23 (last modified)](https://www.ncei.noaa.gov/data/nclimgrid-daily/doc/nclimgrid-daily_status-web.txt)
- [U.S. Department of Commerce, Department of Commerce Plan for Orderly Shutdown Due to Lapse of Congressional Appropriations (2025), 2025-09](https://www.commerce.gov/sites/default/files/2025-09/DOC-Lapse-Plan-2025.pdf)
- [NOAA NCEI, nClimGrid-Daily auxiliary obcounts files, cntp summarized by month (computed by this run), 2022-09 to 2026-11-30 (file dates)](https://www.ncei.noaa.gov/data/nclimgrid-daily-auxiliary/access/)
- [ORNL DAAC, Daymet: Daily Surface Weather Data on a 1-km Grid for North America, Version 4 R1 (user guide), 2026 (covers data to 2025)](https://daac.ornl.gov/DAYMET/guides/Daymet_Daily_V4R1.html) (copy saved by an earlier run)

**Studies**

- [NOAA CPC, Chen et al. 2008, Assessing objective techniques for gauge-based analyses of global daily precipitation, JGR 113, D04110, 2008](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/Chen_et_al_2008_JGR_Gauge_Algo.pdf)
- [HESS, HESS 30, 1999, 2026: temporal inhomogeneities in six gridded precipitation datasets, southeastern US 1980-2024, 2026](https://hess.copernicus.org/articles/30/1999/2026/hess-30-1999-2026.pdf)
- [NOAA NCEI / NC State CISESS, Durre et al., Daily High-Resolution Temperature and Precipitation Fields for the Contiguous United States from 1951 to Present, JTECH 39(12), 2022 (NOAA IR copy), 2022](https://repository.library.noaa.gov/view/noaa/49305/noaa_49305_DS1.pdf)
- [NOAA NCDC/NCEI, Vose et al., Improved Historical Temperature and Precipitation Time Series for U.S. Climate Divisions, JAMC 53(5), 2014, 2014](https://www.ncei.noaa.gov/monitoring-content/monitoring-references/docs/vose-et-al-2014.pdf)

**News and other**

- [OPB, Snow or no? Northwest's water outlook gets murky with federal cuts, 2025-03-11](https://www.opb.org/article/2025/03/11/snow-or-no-northwests-water-outlook-gets-murky-with-federal-cuts/)
- [Berkeley Earth, March 2026 Temperature Update - Berkeley Earth, 2026-04](https://berkeleyearth.org/march-2026-temperature-update/)
- [Bloomberg, U.S. climate forecaster to be absorbed in weather agency reshuffle, 2026-02-27](https://www.spokesman.com/stories/2026/feb/27/us-climate-forecaster-to-be-absorbed-in-weather-ag/)
- [The Mountaineers and outdoor recreation coalition, Request to Exempt the SNOTEL Program from Reduction in Force cuts (outdoor recreation coalition letter to USDA NRCS), 2025-04-17](https://www.mountaineers.org/conservation/advocacy/comment-letters/2025-comment-letters/04-17-25-outdoor-recreation-snotel-support-letter-to-usda-nrcs.pdf)
- [Boise State Public Radio, Outdoor groups plead with feds not to cut SNOTEL jobs, 2025-04-18](https://www.boisestatepublicradio.org/politics-government/2025-04-18/snotel-federal-jobs-rafting-guides)
- [Google Earth Engine catalog, GRIDMET: University of Idaho Gridded Surface Meteorological Dataset (Earth Engine catalog), undated](https://developers.google.com/earth-engine/datasets/catalog/IDAHO_EPSCOR_GRIDMET)
- [North Carolina State Climate Office, Unwrapping Our Weather Tricks and Treats from October, 2025-11-03](https://climate.ncsu.edu/blog/2025/11/unwrapping-our-weather-tricks-and-treats-from-october/)
- [Iowa Environmental Mesonet, IEM Daily Bulletin for Oct 23 2025, 2025-10-23](https://groups.google.com/g/iem-dailyb/c/QKGNriZAiZY)
- [Farms.com, Shutdown affected long-term weather data, 2025-11-13](https://www.farms.com/news/shutdown-affected-long-term-weather-data-234833.aspx)
