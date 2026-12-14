**Overall: imminent.** Three of CMAP's six inputs have already changed or are already disrupted:

- NESDIS stopped the AVHRR OLR behind OPI.
- NCEP stopped CDAS, the public source of the enhanced version's model field.
- DMSP SSMIS has had repeated outages, and its feed moved to NOAA's NCCF on 1 Oct 2026. The DMSP shutdown planned for September 2026 has been pushed back to no earlier than 2028.

Even so, CMAP's own files show no break: monthly v2611 runs to Oct 2026, and the real-time (RT) pentad to about 6 Dec 2026. CPC has posted no note on any input change, so it isn't known what now replaces each lost input. **Confidence: moderate.** The operators' notices are firm, but no source links them to CMAP's processing.

## Inputs, one by one

| Input (products) | What happened, 2024–2026 | Status | Rating | DIRS |
|---|---|---|---|---|
| **DMSP SSMIS** (monthly std/enh, RT pentad; "SSM/I" in CPC's docs) | Outages: F-17 out 21–25 Mar 2026, with F-16/F-18 outages "upstream" ([OSPO, Mar 2026](https://ospo.noaa.gov/data/messages/2026/03/MSG_20260326_1733.html)); FNMOC down 12 h on 9 Sep 2026 ([OSPO, Sep 2026](https://www.ospo.noaa.gov/data/messages/2026/09/MSG_20260908_1709.html)). From 1 Oct 2026 FNMOC sends the F-16/17/18 data records directly to NCCF, and the F-17/F-18 scan products are discontinued ([OSPO, 1 Sep 2026](https://www.ospo.noaa.gov/data/messages/2026/09/MSG_20260901_1930.html)). The 30 Sep date was OSPO's shutdown of PolarProd, which carried only orbit and schedule files ([OSPO, 29 Sep 2026](https://www.ospo.noaa.gov/data/messages/2026/09/MSG_20260929_1356.html)). There is no DMSP notice after 1 Sep as of 7 Dec ([OSPO 2026 index](https://www.ospo.noaa.gov/data/messages/2026/2026_include.html)). The Space Force will now fly DMSP "no earlier than 2028" ([Air & Space Forces, Aug 2026](https://airandspaceforces.com/space-force-legacy-weather-sats-2028-replacements)). | Re-routing enacted; Sept 2026 end reversed | **Imminent** for outages; **emerging** for end of supply | DIRS-2 supports; DIRS-3 supports; DIRS-5 contradicts (WSF-M) |
| **Sounder (MSU) estimate** (monthly, pentad) | CPC's Nov 2026 doc still lists "MSU" ([CPC v2611 doc](https://ftp.cpc.ncep.noaa.gov/precip/cmap/monthly/cmap_mon_v2611.doc)). No source says whether any sounder estimate still enters. | Not established | No current threat found (use unconfirmed) | none |
| **Polar-orbiter OLR → OPI** (all) | NESDIS ended the AVHRR OLR Level-2 data feeding CPC's gridded OLR by the end of Sep 2023 ([CPC slides, 2023](https://ftp.cpc.ncep.noaa.gov/precip/CBO_V1/READ_ME/CPC_New_OLR_20230907.pdf)). HIRS on NOAA-18/19 ended in 2025 ([NCEI OLR CDR guide](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Outgoing%20Longwave%20Radiation%20-%20Daily/UserGuide_01B-21.pdf)). CPC's replacement is the CPC Blended OLR (CBO: CERES backbone with AIRS/IASI/CrIS), updated 7 Dec 2026 ([CPC CBO readme](https://ftp.cpc.ncep.noaa.gov/precip/CBO_V1/READ_ME/CBO_V1_Readme.txt); [CPC OLR page](https://beta.cpc.noaa.gov/observations/global-precipitation/real-time-monitoring/outgoing-longwave-radiation)). No CPC document says OPI now uses CBO, and [CPC's old OLR page](https://www.cpc.ncep.noaa.gov/products/global_precip/html/wpage.olr.shtml) still says AVHRR. | Enacted (input ended) | **Imminent** (already happened) | DIRS-2 supports; DIRS-3 supports; DIRS-5 contradicts (CBO) |
| **Geostationary IR → GPI** (all) | CPC's 4-km merged IR is complete for every month of 2026 through December ([CPC merged IR](https://ftp.cpc.ncep.noaa.gov/precip/global_full_res_IR/)). Which IR file GPI reads isn't stated. | No disruption found | **No current threat found** | DIRS-3 contradicts |
| **Gauge analysis and station feeds** (all) | GTS land SYNOP reports received at NCEP were 15,218 in Nov 2026 ([NCO counts](https://www.nco.ncep.noaa.gov/sib/counts/November_2026.html)). WMO is migrating to WIS2 over 2025–2030 and will retire the GTS by 2033, with gateways both ways until then ([WMO, Oct 2026](https://community.wmo.int/site/knowledge-hub/programmes-and-initiatives/wmo-information-system-wis/guidance-transition-from-gtswis1-wis2)). GPCC merged its Monitoring Product into Monthly V2025 ([DWD, EGU26-12777](https://meetingorganizer.copernicus.org/EGU26/EGU26-12777.html)), but DWD still posts Monitoring v2022 (to Sep 2026) and First Guess (to Nov 2026) ([DWD GPCC listings](https://opendata.dwd.de/climate_environment/GPCC/); [DWD download page](https://opendata.dwd.de/climate_environment/GPCC/html/download_gate.html)). No funding notice was found. Which gauge analysis CMAP uses isn't stated. | Report drop happening; GTS retirement planned | **Imminent** (feeds); **emerging** (GTS 2033) | DIRS-3 supports; DIRS-1 contradicted for GPCC; DIRS-5 contradicts |
| **Reanalysis → enhanced** (monthly enh; pentad enh frozen since 2017) | CORe replaced CDAS in March 2026. NWS first planned the change for on or about 9 Mar ([NWS SCN 26-12 AAA](https://www.weather.gov/media/notification/pdf_2026/scn26-12_Updated_CDAS_COReUpdate_aaa.pdf)), then moved it to 18 Mar, when "data files for CDAS will no longer be available" ([NWS SCN 26-12 AAB](https://www.weather.gov/media/notification/pdf_2026/scn26-12_Updated_CDAS_CORe_upgrade_aab.pdf)). PSL also gives 18 Mar; CPC gives 19 Mar as its own start. CPC says CDAS runs one more year internally ([CPC CORe](https://www.cpc.ncep.noaa.gov/products/CORe/index.html)). PSL "can no longer update" R1 ([PSL, 2026](https://psl.noaa.gov/news/2026/r1datanotice.html)). Enhanced v2611 still fills 88.75°N every month to Oct 2026, where the standard file is missing ([PSL data](https://psl.noaa.gov/thredds/dodsC/Datasets/cmap/enh/precip.mon.mean.nc.ascii?precip%5B562:1:573%5D%5B0:1:1%5D%5B0:1:3%5D)), and it is still titled as including NCEP Reanalysis ([PSL attributes](https://psl.noaa.gov/thredds/dodsC/Datasets/cmap/enh/precip.mon.mean.nc.das)). | Enacted | **Imminent**; end of internal CDAS (about Mar 2027) **emerging** | DIRS-2 supports; DIRS-3 supports; DIRS-5 neither |

**Share of the dataset:** none is published. CMAP's files carry no per-input weight or count. The only figures found are for other products: SSMIS is about 25% of IMERG's microwave data ([NASA GPM, 2025](https://gpm.nasa.gov/sites/default/files/2025-08/SSMIS-MWI_transition.pdf)), and senators wrote that DMSP gives half of forecasters' microwave scans ([Hickenlooper and Murkowski, 2025](https://www.hickenlooper.senate.gov/wp-content/uploads/2025/07/07-28-25-Hickenlooper-Murkowski-DMSP-Letter.pdf)).

**What the dataset's own record shows** ([CPC monthly listing](https://ftp.cpc.ncep.noaa.gov/precip/cmap/monthly/); [RT pentad](https://ftp.cpc.ncep.noaa.gov/precip/cmap/pentad_rt/cmap_pen_rt_v0011_out.lnx.ctl); [pentad](https://ftp.cpc.ncep.noaa.gov/precip/cmap/pentad/cmap_pen_v1708.announcement)):

- **Monthly:** CPC posted a new version every month of 2026, between the 6th and 10th. v2611 (10 Nov) covers Jan 1979–Oct 2026; v2612 wasn't out on 7 Dec.
- **RT pentad:** rewritten on 7 Dec 2026, running to pentad 68 of 2026.
- **Standard and enhanced pentad:** stopped in 2017 (v1708, pentad 36), before this period.
- **Gaps and documentation:** no gap or late month in 2026. The documentation's input list is unchanged boilerplate.
- **Unexplained oddities:** the 2024 RT pentad file was rewritten on 8 Jun 2025, and PSL's monthly files carry a maximum of 1170.24 mm/day.

**High confidence** for the record itself (CPC's own files).

## Replacements for failed inputs

- **SSMIS:** WSF-M01, whose data have been on NCCF since 16 Jul 2026 and on PDA since 22 Jul ([OSPO, Jul 2026](https://ospo.noaa.gov/data/messages/2026/07/MSG_20260720_1313.html)). WSF-M's full operational capability has slipped to early 2027. Sources differ on the second satellite's launch: early 2027 per the Space Force ([Air & Space Forces, Aug 2026](https://airandspaceforces.com/space-force-legacy-weather-sats-2028-replacements)), 2028 in a news snippet that wasn't read. I rely on the former. NSIDC suggested AMSR2 as an alternative ([NSIDC, 2025](https://nsidc.org/data/user-resources/data-announcements/user-notice-ssmis-processing-will-now-continue-through-september-2026)).
- **AVHRR OLR:** CPC's own CBO, which is live.
- **R1/CDAS:** CORe (CPC/EMC/PSL), from 1950 with 1-day latency; internal CDAS is approved for one year.

CPC hasn't said CMAP uses any of these (**moderate**).

## Substitutes for CMAP

| Product | Period, latest | Status | Shares with CMAP |
|---|---|---|---|
| [GPCP monthly v2.3 (NCEI)](https://www.ncei.noaa.gov/data/global-precipitation-climatology-project-gpcp-monthly/access/2026/) | 1979–; final to Aug 2026, preliminary to Oct 2026 | Updated monthly | Same input family (GPCC gauges, SSMIS, geo IR, sounder); not independent |
| [GPCP V3.3 monthly (GES DISC)](https://disc.gsfc.nasa.gov/datasets/GPCPMON_3.3/summary) | 1983–Dec 2025 | Paused at Sep 2024 for NCEI's IR recalibration, then extended to 2025. Sources differ on the update interval: six-monthly per the [C3S forum, Oct 2026](https://forum.ecmwf.int/t/new-gpcp-v3-3-dataset-now-available-on-cds/14469); "quarterly" in GES DISC's older pause note | DMSP SSMI/SSMIS, geo IR, TOVS/AIRS sounder, GPCC gauges ([V3.3 ATBD](https://docserver.gesdisc.eosdis.nasa.gov/public/project/MEaSUREs/GPCP/GPCP_ATBD_V3.3_Daily.pdf)) |
| [GPCP pentad v2.2](https://www.ncei.noaa.gov/data/global-precipitation-climatology-project-gpcp-pentad/access/) | Files end 2015 | Stopped | — |
| [PREC/L (CPC)](https://ftp.cpc.ncep.noaa.gov/precip/50yr/gauge/1.0deg/format_txt/) | 1948–; 2026 file updated 5 Dec 2026 | Updated | Land gauges only, from CPC; the gauge feed may overlap |
| GPCC Monthly V2025 / Monitoring v2022 / First Guess ([DWD](https://opendata.dwd.de/climate_environment/GPCC/)) | from 1891 / 1982 / 2004; to Sep, Sep and Nov 2026 | Updated | Likely CMAP's gauge source (not stated) |
| [ERA5](https://cds.climate.copernicus.eu/datasets/reanalysis-era5-single-levels-monthly-means?tab=overview) | 1940–; about 5 days latency | Kept "as long as necessary"; ERA6 from late 2027 ([C3S, 2026](https://climate.copernicus.eu/copernicus-climates-era6-reanalysis-production-starts)) | Assimilates SSMIS radiances ([ERA5 docs](https://confluence.ecmwf.int/spaces/CKB/pages/76414402/ERA5+data+documentation)) and Stage IV radar–gauge data over the USA ([Hersbach et al., 2020](https://rmets.onlinelibrary.wiley.com/doi/full/10.1002/qj.3803)) |
| MERRA-2 | 1980–; Oct 2026 ([CMR](https://cmr.earthdata.nasa.gov/search/granules.json?short_name=M2TMNXLFO&sort_key=-start_date&page_size=1)) | Produced | **Uses CMAP itself:** the CMAP pentad over Africa in its corrected precipitation, PRECTOTCORR (standard v0905 to 2006, RT v0011 after) ([GMAO ON-9](https://gmao.gsfc.nasa.gov/pubs/docs/Bosilovich785.pdf); [Reichle and Liu, 2014](https://ntrs.nasa.gov/api/citations/20150000725/downloads/20150000725.pdf)) |

No substitute is a full replacement. Only GPCP v2.3 matches CMAP's 1979 start, monthly step and gauge–satellite design, and it shares CMAP's input family. No pentad gauge–satellite record from 1979 is still updated. MERRA-2's use of CMAP is confirmed from GMAO's own documents (**high**). If CMAP's RT pentad stopped, MERRA-2's Africa precipitation would lose its input, unless GMAO has changed it since; no source says.

## Against the DIRS criteria

- **DIRS-1 (external calibration service):** contradicted for now (moderate). GPCC's gauge analyses, which calibrate satellite estimates, are still posted monthly, and no funding notice was found. GPCP V3.3's stall over NCEI's IR recalibration shows how such a dependency can halt a merged product.
- **DIRS-2 (platforms aging out):** supported (high). POES has ended. The DMSP satellites are aging: IMERG's Aug 2026 table marks their end dates as estimates ([IMERG ATBD](https://gpm.nasa.gov/sites/default/files/2026-08/IMERG_V07_ATBD_final_260813.pdf)). CDAS/R1 has ended.
- **DIRS-3 (feeds vulnerable):** supported (high). Evidence: SSMIS outages, the SSMIS move to NCCF, falling GTS report counts, and the removal of public CDAS files.
- **DIRS-5 (no alternative supplier):** mostly contradicted (moderate). WSF-M, CBO, CORe and several gauge products exist, though CPC hasn't said it uses any of them, and no independent pentad substitute exists.

## Gaps

- **Which inputs CMAP uses now:** the gauge product, the OLR, the microwave satellites, any MSU estimate, and the enhanced version's model after March 2026. Only CPC holds this; ask the contact in its docs (Pingping Xie, CPC).
- **SSMIS receipt at CPC after 1 Oct 2026:** not confirmed by CPC or NCCF.
- **The ftpprd CMAP path** named in the v2611 announcement returned 502 through the proxy; NCEP ended public FTPPRD for model data on 23 Feb 2026 ([SCN 25-82](https://www.weather.gov/media/notification/pdf_2025/scn25-82_FTPPRD_end_ftp.pdf)). Untested.
- **Next month:** whether v2612 posts by about 10 Dec 2026.
- **Seen only in snippets:** an EGU26 abstract reportedly gives GPCP V3.3 monthly as 1983–2024, against GES DISC's Dec 2025. WMO's GTS page reportedly gives WIS2 migration as 2025–2033, against the guidance's 2025–2030; the 2033 GTS end is the same in both. Neither page was read.
- **Limit:** the token budget ended the research (275k research stop reached at 09:37), not a lack of leads.

## Sources

**CPC and CMAP files:**
[CPC, CMAP monthly listing, 2026](https://ftp.cpc.ncep.noaa.gov/precip/cmap/monthly/) ·
[CPC, cmap_mon_v2611.doc, 2026](https://ftp.cpc.ncep.noaa.gov/precip/cmap/monthly/cmap_mon_v2611.doc) ·
[CPC, v2611 announcement, 2026](https://ftp.cpc.ncep.noaa.gov/precip/cmap/monthly/cmap_mon_v2611_announcement) ·
[CPC, RT pentad ctl, 2026](https://ftp.cpc.ncep.noaa.gov/precip/cmap/pentad_rt/cmap_pen_rt_v0011_out.lnx.ctl) ·
[CPC, pentad v1708 announcement, 2017](https://ftp.cpc.ncep.noaa.gov/precip/cmap/pentad/cmap_pen_v1708.announcement) ·
[PSL, CMAP enhanced attributes, 2026](https://psl.noaa.gov/thredds/dodsC/Datasets/cmap/enh/precip.mon.mean.nc.das) ·
[PSL, CMAP enhanced 88.75°N subset, 2026](https://psl.noaa.gov/thredds/dodsC/Datasets/cmap/enh/precip.mon.mean.nc.ascii?precip%5B562:1:573%5D%5B0:1:1%5D%5B0:1:3%5D)

**Microwave:**
[OSPO, DMSP SSMI/S filename changes, 2026](https://www.ospo.noaa.gov/data/messages/2026/09/MSG_20260901_1930.html) ·
[OSPO, PolarProd termination, 2026](https://www.ospo.noaa.gov/data/messages/2026/09/MSG_20260929_1356.html) ·
[OSPO, 2026 message index](https://www.ospo.noaa.gov/data/messages/2026/2026_include.html) ·
[OSPO, F-17 outage, 2026](https://ospo.noaa.gov/data/messages/2026/03/MSG_20260326_1733.html) ·
[OSPO, FNMOC power maintenance, 2026](https://www.ospo.noaa.gov/data/messages/2026/09/MSG_20260908_1709.html) ·
[OSPO, WSF-M01 release, 2026](https://ospo.noaa.gov/data/messages/2026/07/MSG_20260720_1313.html) ·
[Air & Space Forces Magazine, 2026](https://airandspaceforces.com/space-force-legacy-weather-sats-2028-replacements) ·
[NSIDC, SSMIS user notice, 2025](https://nsidc.org/data/user-resources/data-announcements/user-notice-ssmis-processing-will-now-continue-through-september-2026) ·
[NASA GPM, SSMIS to MWI transition, 2025](https://gpm.nasa.gov/sites/default/files/2025-08/SSMIS-MWI_transition.pdf) ·
[NASA, IMERG V07 ATBD, 2026](https://gpm.nasa.gov/sites/default/files/2026-08/IMERG_V07_ATBD_final_260813.pdf) ·
[Hickenlooper and Murkowski, DMSP letter, 2025](https://www.hickenlooper.senate.gov/wp-content/uploads/2025/07/07-28-25-Hickenlooper-Murkowski-DMSP-Letter.pdf)

**OLR and IR:**
[CPC, New OLR slides, 2023](https://ftp.cpc.ncep.noaa.gov/precip/CBO_V1/READ_ME/CPC_New_OLR_20230907.pdf) ·
[CPC, CBO V1 readme, 2023](https://ftp.cpc.ncep.noaa.gov/precip/CBO_V1/READ_ME/CBO_V1_Readme.txt) ·
[CPC, CBO daily listing, 2026](https://ftp.cpc.ncep.noaa.gov/precip/CBO_V1/2.5deg-DLY/) ·
[CPC, OLR page (beta), 2026](https://beta.cpc.noaa.gov/observations/global-precipitation/real-time-monitoring/outgoing-longwave-radiation) ·
[CPC, OLR page, 2006](https://www.cpc.ncep.noaa.gov/products/global_precip/html/wpage.olr.shtml) ·
[NCEI, OLR Daily CDR user guide, 2025](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Outgoing%20Longwave%20Radiation%20-%20Daily/UserGuide_01B-21.pdf) ·
[CPC, merged IR listing, 2026](https://ftp.cpc.ncep.noaa.gov/precip/global_full_res_IR/)

**Gauges and reanalysis:**
[NCO, GDAS counts Nov 2026](https://www.nco.ncep.noaa.gov/sib/counts/November_2026.html) ·
[WMO, GTS to WIS2 guidance, 2026](https://community.wmo.int/site/knowledge-hub/programmes-and-initiatives/wmo-information-system-wis/guidance-transition-from-gtswis1-wis2) ·
[DWD, EGU26-12777, 2026](https://meetingorganizer.copernicus.org/EGU26/EGU26-12777.html) (abstract) ·
[DWD, GPCC download page](https://opendata.dwd.de/climate_environment/GPCC/html/download_gate.html) ·
[DWD, GPCC listings, 2026](https://opendata.dwd.de/climate_environment/GPCC/) ·
[NWS, SCN 26-12 AAA, 2026](https://www.weather.gov/media/notification/pdf_2026/scn26-12_Updated_CDAS_COReUpdate_aaa.pdf) ·
[NWS, SCN 26-12 AAB, 2026](https://www.weather.gov/media/notification/pdf_2026/scn26-12_Updated_CDAS_CORe_upgrade_aab.pdf) ·
[NWS, SCN 25-82, 2025](https://www.weather.gov/media/notification/pdf_2025/scn25-82_FTPPRD_end_ftp.pdf) ·
[CPC, CORe, 2026](https://www.cpc.ncep.noaa.gov/products/CORe/index.html) ·
[PSL, R1 data notice, 2026](https://psl.noaa.gov/news/2026/r1datanotice.html)

**Substitutes:**
[NCEI, GPCP monthly 2026 listing](https://www.ncei.noaa.gov/data/global-precipitation-climatology-project-gpcp-monthly/access/2026/) ·
[NASA GES DISC, GPCPMON 3.3](https://disc.gsfc.nasa.gov/datasets/GPCPMON_3.3/summary) ·
[NASA CMR, GPCPMON 3.3 granules](https://cmr.earthdata.nasa.gov/search/granules.json?short_name=GPCPMON&version=3.3&sort_key=-start_date&page_size=2) ·
[C3S forum, GPCP v3.3, 2025–2026](https://forum.ecmwf.int/t/new-gpcp-v3-3-dataset-now-available-on-cds/14469) ·
[NASA, GPCP V3.3 ATBD](https://docserver.gesdisc.eosdis.nasa.gov/public/project/MEaSUREs/GPCP/GPCP_ATBD_V3.3_Daily.pdf) ·
[NCEI, GPCP pentad listing](https://www.ncei.noaa.gov/data/global-precipitation-climatology-project-gpcp-pentad/access/) ·
[CPC, PREC/L listing, 2026](https://ftp.cpc.ncep.noaa.gov/precip/50yr/gauge/1.0deg/format_txt/) ·
[C3S, ERA5 monthly overview](https://cds.climate.copernicus.eu/datasets/reanalysis-era5-single-levels-monthly-means?tab=overview) ·
[ECMWF, ERA5 data documentation](https://confluence.ecmwf.int/spaces/CKB/pages/76414402/ERA5+data+documentation) ·
[Hersbach et al., 2020](https://rmets.onlinelibrary.wiley.com/doi/full/10.1002/qj.3803) (read via Wayback copy) ·
[C3S, ERA6 production starts, 2026](https://climate.copernicus.eu/copernicus-climates-era6-reanalysis-production-starts) ·
[GMAO, MERRA-2 File Specification](https://gmao.gsfc.nasa.gov/pubs/docs/Bosilovich785.pdf) ·
[Reichle and Liu, 2014](https://ntrs.nasa.gov/api/citations/20150000725/downloads/20150000725.pdf) ·
[NASA CMR, MERRA-2 M2TMNXLFO](https://cmr.earthdata.nasa.gov/search/granules.json?short_name=M2TMNXLFO&sort_key=-start_date&page_size=1)
