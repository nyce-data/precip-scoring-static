**Direct answer.** None of MRMS QPE's inputs was cut, terminated or lost between January 2024 and December 2026, and no MRMS notice shows a missing radar, missing gauges or a change of model input. The threats are **emerging**, not imminent:
- the WSR-88D network's end of life and its unfunded replacement (Radar Next);
- the planned retirement of HRRR and RAP, possibly from 2028;
- changes in how gauge and radar feeds are delivered (MADIS FTP turned off, the USGS API move, the TDWR feed path);
- a gap: nothing documents what fills gaps outside CONUS.

Overall rating: **emerging** (moderate confidence). The substitutes mostly aren't independent. Stage IV, AORC and CaPA share MRMS's NEXRAD radars, its gauges or its PRISM climatology. Only the satellite and gauge-only products (IMERG, CPC Unified, nClimGrid-Daily) are independent of the radars, and they are coarser.

This adds to the earlier runs; it doesn't repeat them. NEXRAD's aging and NWS staffing, Environment Canada's cuts, the PRISM and CoCoRaHS threats, and MRMS's own inputs and processing are covered there.

## Inputs, rated

| Input | What happened, 2024–2026 | Status | Effect in MRMS's notices | Rating | DIRS |
|---|---|---|---|---|---|
| WSR-88D (NEXRAD) and ROC maintenance | SLEP finished 19 Aug 2024: $150M over nine years, 159 radars, keeps them running "beyond 2035". In Dec 2025 the OIG said over 4,000 components outside SLEP face obsolescence. Radar Next asked for $20.5M in FY2026; CRS couldn't tell what, if anything, was provided. The House FY2027 report recommends $25M. | SLEP enacted and done; replacement proposed, not funded through to completion | None. v12.3 (Aug 2025) and v12.3.1 (Feb 2026) are processing fixes. | Emerging | DIRS-2 supported |
| ECCC radars and the Canadian feed | Replacement finished in 2023 (33 radars, $180.4M). No 2024–2026 interruption found. Canadian data were added to NOAAPort's SBN in Dec 2024 and moved to its EXP channel in Aug 2025. | No change to the input | None | No current threat found | DIRS-3 contradicted for 2024–26 |
| FAA TDWR | Kept in service, with Sustainment 3 through 2030, until NSWRC replaces it. Since 2026, data from 45 TDWRs reach NWS through ITWS and SWIM, and a whole cut can be missed. Whether TDWRs feed MRMS QPE wasn't established. | Delivery path changed (enacted) | None | Emerging (feed path) | DIRS-3 partly supported |
| HADS and MADIS gauge feeds | No cut or shutdown. FTP turned off on madis-data around 21 Apr 2026 (HTTPS kept). HADS's USGS ingest moved to the new USGS API in Aug 2026; the legacy USGS APIs are decommissioned on 22 Feb 2027. | Operational changes, enacted | None | Emerging | DIRS-3 supported (weakly) |
| USGS, state and local networks behind HADS | The FY2026 request cut USGS Water Resources 22%. Congress kept it at $288.8M, with $31.0M for priority streamgages. Local gauges close when cost-share partners pull out (two Illinois gauges, 1 Oct 2026). PEER reported more than 20 Water Science Center leases terminated (Apr 2025). The Kentucky Mesonet kept $1.75M a year. | Federal cut proposed and reversed; local closures happening | None | Emerging | DIRS-2 partly supported |
| CoCoRaHS | MADIS carries 87,936 CoCoRaHS sites, 1,900 active in the last 2 h. MRMS ingested CoCoRaHS 24-h data in a 2013–14 study. Whether it feeds the operational bias correction is unsettled. | — | — | No current threat found (see the CoCoRaHS runs) | — |
| PRISM climatology (Mountain Mapper) | Normals are still 1991–2020; nothing new beyond the PRISM runs. | — | — | No current threat found | DIRS-2 not supported here |
| External calibration service | None found. Bias correction uses HADS and MADIS gauges with MRMS's own QC. | — | — | — | DIRS-1 contradicted |
| HRRR and RAP; RRFS | RRFS v1/REFS took effect 3 Nov 2026 (after slipping from 31 Aug), replacing NAM, SREF, HREF and HiresW. HRRR and RAP are kept but frozen; a later RRFS may retire them "possibly as soon as 2028". No MRMS notice names RRFS. | RRFS enacted; HRRR/RAP retirement proposed | None | Emerging | DIRS-3 supported (future) |
| Gap filling outside CONUS | MRMS makes MultiSensor QPE for Alaska, the Caribbean, Guam and Hawaii, but no official source found names the inputs. Guam's only radar was out from Nov 2023 to at least Aug 2024. | Guam outage happened | Not shown | Emerging (Guam) | DIRS-2/3 partly supported |

**Sources by row:**
- NEXRAD: [NWS 2024](https://www.weather.gov/news/241908-weather-radars), [Commerce OIG 2025](https://www.oig.doc.gov/wp-content/OIGPublications/OIG-26-003_TMC_FY_2026_SECURED-1.pdf), [CRS R49027, 2026](https://www.congress.gov/crs_external_products/R/PDF/R49027/R49027.1.pdf) (text lines 107, 117), [H. Rept. 119-652](https://www.govinfo.gov/content/pkg/CRPT-119hrpt652/html/CRPT-119hrpt652.htm), [SCN 25-46](https://www.weather.gov/media/notification/pdf_2025/scn25-46_MRMS_v12.3.pdf), [SCN 26-07](https://www.weather.gov/media/notification/pdf_2026/scn26-07_MRMS_patch_v12.3.1_Upated_aaa.pdf).
- ECCC: [ECCC](https://www.canada.ca/en/environment-climate-change/services/weather-general-tools-resources/radar-overview/radar-replacement-project.html), [NSSL MRMS news](https://inside.nssl.noaa.gov/mrms/?p=594), [SCN 24-100](https://www.weather.gov/media/notification/pdf_2023_24/scn24-100_channel_realignment_to_SBN_2.pdf), [SCN 25-59](https://www.weather.gov/media/notification/pdf_2025/scn25-59_channel_realignment_to_SBN_no3.pdf).
- TDWR: [FAA TDWR](https://www.faa.gov/air_traffic/weather/tdwr), [FAA roadmap](https://www.faa.gov/sites/faa.gov/files/NAS-Infrastructure-Roadmaps-v20-Weather.pdf), [ROC SPG overview 2026](https://www.roc.noaa.gov/public-documents/spg/SPG_High_Level_Overview_2020_update_2026.pdf), [NWS CTP MRMS slides](https://www.weather.gov/media/ctp/Advanced%20Radar%20Class%20Material/MRMS%20Deeper%20Dive.pdf).
- Gauge feeds: [SCN 26-03](https://www.weather.gov/media/notification/pdf_2026/scn26-03_Termination_FTP_on_madis-data.ncep.noaa.gov.pdf), [MADIS release notes](https://madis.ncep.noaa.gov/madis_recent.shtml), [USGS blog](https://waterdata.usgs.gov/blog/wdfn-waterservices-degradation).
- Networks: [CRS IF13025 (Feb 2026)](https://www.everycrsreport.com/files/2026-02-23_IF13025_f4af094cee8c3650b1587ac95d8cf986a9337d02.html), [WCIA via AOL](https://www.aol.com/articles/two-usgs-river-monitors-lose-010142000.html), [PEER 2025](https://peer.org/crippling-water-quality-flow-monitoring-cuts-slated/), [WKU 2026](https://www.wku.edu/govrelations/news/index.php?view=article&articleid=13048).
- CoCoRaHS: [MADIS providers](https://madis.ncep.noaa.gov/hydro_providers.shtml), [Cocks et al. 2015](https://ams.confex.com/ams/95Annual/webprogram/Manuscript/Paper268098/ExtendedAbstract_Cocks_etal_ConfHydro_2.5.pdf).
- PRISM: [PRISM normals](https://prism.oregonstate.edu/normals/).
- Calibration: [WDTD](https://vlab.noaa.gov/web/wdtd/-/qpe-w-gauge-bias-correcti-1).
- Models: [SCN 26-48 (Oct 2026)](https://www.weather.gov/media/notification/pdf_2026/scn26-048_Updated_RRFS_and_REFS_Implementation.aaf.pdf), [NWS RRFS webinar slides](https://www.weather.gov/media/wrn/calendar/RRFS_webinar_20260625.pdf) (slide 10).
- Outside CONUS: [MRMS v12.2](https://www.weather.gov/idp/MRMS_v12.2_Supplemental), [NWS Guam 2024](https://www.weather.gov/media/gum/Radar_Outage_Update_25_July_2024.pdf).

## Key findings

**Radars: end of life and funding (emerging; high confidence on the facts).**
- ROC finished the NEXRAD Service Life Extension Program in August 2024. NWS says it keeps the radars running "beyond 2035" ([NWS, 2024](https://www.weather.gov/news/241908-weather-radars)).
- Commerce's Inspector General still names NEXRAD a top FY2026 challenge. Over 4,000 components outside SLEP face obsolescence, "posing a growing risk of prolonged or even permanent failures", and there is "growing uncertainty around its planned replacement" ([Commerce OIG, 2025](https://www.oig.doc.gov/wp-content/OIGPublications/OIG-26-003_TMC_FY_2026_SECURED-1.pdf)).
- NOAA's Radar Next schedule is "notional and subject to change based on the availability of funds", with full capability by the early 2040s ([NOAA, 2025](https://www.noaa.gov/sites/default/files/2025-02/NOAA_Radar%20Next_%20One%20Pager_%20Revised_Final%20pdf.pdf)).
- **FY2026 money (CRS):**
  - Radar Next asked for $20.5M in FY2026 and $21.2M in FY2027; it had $9.9M from the Inflation Reduction Act in FY2024–25. CRS could not tell how much Congress provided in FY2026, "if any".
  - Congress gave NWS up to $12.6M to buy commercial radar data where coverage is inadequate, and ordered a Radar Program Office set up ([CRS R49027, 2026](https://www.congress.gov/crs_external_products/R/PDF/R49027/R49027.1.pdf)).
- **FY2027 (House committee):** it calls NEXRAD "at end-of-life" and recommends up to $25M for gap-filling radar integration plus $25M for Radar Next. These are proposals ([H. Rept. 119-652](https://www.govinfo.gov/content/pkg/CRPT-119hrpt652/html/CRPT-119hrpt652.htm)).
- **Bills:** S.3923 and the Radar Next Program Act would require a replacement by 30 Sept 2040. Both are introduced only ([S.3923](https://www.govinfo.gov/content/pkg/BILLS-119s3923is/html/BILLS-119s3923is.htm); [Senate Commerce, 2026](https://www.commerce.senate.gov/press/dem/release/as-communities-face-increasing-weather-threats-cantwell-budd-introduce-bill-to-deploy-nations-next-generation-weather-radar/)).
- **NSSL:** the proposal to close OAR, including NSSL (MRMS's developer), was not enacted for FY2026 and has been requested again for FY2027 ([CRS R49027](https://www.congress.gov/crs_external_products/R/PDF/R49027/R49027.1.pdf)). This bears on MRMS itself, which is Part 4's topic.
- This **supports DIRS-2**.
- **What MRMS's notices show:** the two MRMS releases in the period, v12.3 (5 Aug 2025) and v12.3.1 (4 Feb 2026), change processing (VCP 34, dealiasing, melting layer, QC) and report no lost radars ([SCN 25-46](https://www.weather.gov/media/notification/pdf_2025/scn25-46_MRMS_v12.3.pdf); [SCN 26-07](https://www.weather.gov/media/notification/pdf_2026/scn26-07_MRMS_patch_v12.3.1_Upated_aaa.pdf)).
- **Share:** MRMS's QPE is built on the radar mosaic; no published figure splits it by input.

**Canadian radars and TDWRs (no current threat found / emerging; moderate).**
- ECCC finished replacing its network in 2023 ([ECCC](https://www.canada.ca/en/environment-climate-change/services/weather-general-tools-resources/radar-overview/radar-replacement-project.html)). NSSL reported all Canadian radars back in MRMS after the 2023 scan-strategy outage ([NSSL](https://inside.nssl.noaa.gov/mrms/?p=594)).
- The 2024 and 2025 SBN notices only change how the Canadian data are broadcast ([SCN 24-100](https://www.weather.gov/media/notification/pdf_2023_24/scn24-100_channel_realignment_to_SBN_2.pdf); [SCN 25-59](https://www.weather.gov/media/notification/pdf_2025/scn25-59_channel_realignment_to_SBN_no3.pdf)).
- **TDWR:** the FAA has no divestiture planned. Its January 2026 radar contracts replace up to 612 *surveillance* radars and don't mention TDWR ([FAA, 2026](https://www.faa.gov/newsroom/trumps-transportation-secretary-duffy-faa-administrator-bedford-announce-radar-contracts)).
- **The new TDWR delivery path** (ITWS to SWIM to the new NWS servers) carries a stated risk of missing whole cuts ([ROC, 2026](https://www.roc.noaa.gov/public-documents/spg/SPG_High_Level_Overview_2020_update_2026.pdf)). That is a **DIRS-3** concern only if TDWRs feed MRMS QPE. This run, like Part 1, couldn't confirm that. CRS says that "as of 2023" NOAA was "incorporating information from the FAA's 45 Terminal Doppler Weather Radars", but it doesn't name MRMS ([CRS R49027](https://www.congress.gov/crs_external_products/R/PDF/R49027/R49027.1.pdf)).

**Gauge feeds (emerging; moderate).**
- No funding cut or shutdown of HADS or MADIS was found.
- **The changes were in delivery:**
  - FTP turned off on madis-data, HTTPS kept with no added latency ([SCN 26-03](https://www.weather.gov/media/notification/pdf_2026/scn26-03_Termination_FTP_on_madis-data.ncep.noaa.gov.pdf));
  - HADS's USGS ingest switched to the new USGS API in August 2026 ([MADIS](https://madis.ncep.noaa.gov/madis_recent.shtml));
  - USGS degrades its legacy APIs from 16 Nov 2026 and decommissions them on 22 Feb 2027 ([USGS](https://waterdata.usgs.gov/blog/wdfn-waterservices-degradation)).
- These are **DIRS-3** risks of a feed break; none has shown up in MRMS.
- **Behind the feeds:**
  - Federal streamgage money survived FY2026 ([CRS IF13025](https://www.everycrsreport.com/files/2026-02-23_IF13025_f4af094cee8c3650b1587ac95d8cf986a9337d02.html)).
  - Gauges still close when local partners stop paying ([WCIA via AOL, 2026](https://www.aol.com/articles/two-usgs-river-monitors-lose-010142000.html)).
  - The 2025 lease terminations PEER reported may affect gauge upkeep; the outcome wasn't traced (low confidence) ([PEER, 2025](https://peer.org/crippling-water-quality-flow-monitoring-cuts-slated/)).
- **Share:** MADIS lists 9,539 HADS sites, 5,606 active in the last 2 hours ([MADIS](https://madis.ncep.noaa.gov/hydro_providers.shtml)). There are two MRMS gauge counts, both older:
  - "approximately 12,000" gauges in 2013–14 ([Cocks et al., 2015](https://ams.confex.com/ams/95Annual/webprogram/Manuscript/Paper268098/ExtendedAbstract_Cocks_etal_ConfHydro_2.5.pdf));
  - for the v12.0 build, about 18,000–20,000 unique hourly gauge observations per hour before QC, of which HADS supplied about 7,000 ([Martinaitis et al., 2021](https://repository.library.noaa.gov/view/noaa/32245/noaa_32245_DS1.pdf)).

  These measure different things (gauges against hourly observations) at different dates. NSSL's Oct 2022 slides say "over 20,000 hourly automated gauge observations per hour across all MRMS domains" ([NWS CTP MRMS slides](https://www.weather.gov/media/ctp/Advanced%20Radar%20Class%20Material/MRMS%20Deeper%20Dive.pdf)). That covers all domains, while the v12.0 figure is CONUS only. No 2024–2026 count is published.

**Models (emerging; high).**
- RRFS v1 and REFS took effect 3 Nov 2026 ([SCN 26-48, Oct 2026](https://www.weather.gov/media/notification/pdf_2026/scn26-048_Updated_RRFS_and_REFS_Implementation.aaf.pdf)). Only a press report confirms the go-live ([FOX10, 2026](https://www.fox10tv.com/2026/11/06/noaa-retires-nam-weather-model-introduces-new-rrfs-forecasting-system/)).
- NWS says "NOT being retired (for now): RAP & HRRR"; they "will remain frozen", with a future RRFS retiring them "possibly as soon as 2028" ([NWS webinar, 2026](https://www.weather.gov/media/wrn/calendar/RRFS_webinar_20260625.pdf)).
- No MRMS notice says its model fields or gap filling move to RRFS. MRMS's dependence on HRRR/RAP (Part 1) is therefore safe for now. It becomes **imminent** once a retirement SCN for HRRR/RAP is issued.

**Calibration (DIRS-1 contradicted).**
- MRMS's gauge bias correction uses the radar-only QPE plus HADS and MADIS gauges, with MRMS's own QC ([NWS WDTD](https://vlab.noaa.gov/web/wdtd/-/qpe-w-gauge-bias-correcti-1)). No outside calibration service was found.
- PRISM's 1991–2020 normals are unchanged ([PRISM](https://prism.oregonstate.edu/normals/)).

## Substitutes (DIRS-5)

| Product | Coverage and status, Dec 2026 | Independent of MRMS's inputs? |
|---|---|---|
| NCEP Stage IV | Hourly to daily. CONUS 2016–present, Alaska from 3/2017, Puerto Rico from 4/2017, still distributed ([NOAA OWP](https://water.noaa.gov/about/precipitation-data-access)). | **No:** the RFCs' radar-plus-gauge analyses use the same NEXRAD and gauges. Whether the RFCs now start from MRMS wasn't confirmed (EMC's page refused access). |
| RFC analyses | Alaska-Pacific RFC still makes its own QPE beside MRMS ([APRFC](https://www.weather.gov/aprfc/MRMSCompare)). | **Partly:** a separate analysis, but likely the same radars and gauges. |
| AORC v1.1 | CONUS 1979– and Alaska 1981– to near present, 10-day lag ([AWS registry](https://registry.opendata.aws/noaa-nws-aorc/)). | **No:** built from Stage IV and NLDAS-2, with PRISM 1981–2010 bias correction ([OWP methods](https://www.weather.gov/media/owp/operations/aorc_v1_1_methods.pdf)). |
| NLDAS-3 | Forcing data public; 7–72°N including Alaska, Hawaii and Puerto Rico ([NASA LDAS](https://ldas.gsfc.nasa.gov/nldas/v3)). | **Mostly:** gauges, IMERG and CaPA over MERRA-2 (2025 workshop slides; passage not found in the saved text). |
| ECCC CaPA/RDPA | v6.0.0 since 11 June 2024 ([ECCC changelog](https://eccc-msc.github.io/open-data/msc-data/nwp_rdpa/changelog_rdpa_en/)). | **No:** assimilates 65 US NEXRAD radars. |
| IMERG | GPM recommended "Continue" in Nov 2026. The V08 transition is under way and the V07 Final record ends Sept 2025. NASA's Aug 2026 update moved V08 Final to fall 2026 and the Early/Late switch to "no sooner than winter of 2026" ([GPM update, Aug 2026](https://gpm.nasa.gov/data/news/update-imerg-v08-transition-schedule-aug-2026)) ([NASA Senior Review, 2026](https://assets.science.nasa.gov/content/dam/science/esd/earth-science-division/key-documents/2026%20NASA%20Earth%20Science%20Senior%20Review%20Summary%20Report%20FINAL%20-%2011172026.pdf); [GPM](https://gpm.nasa.gov/data/news/imerg-v08-transition-schedule)). | **Yes** of radars and gauges (satellite, gauge-adjusted monthly), but about 10 km. |
| PRISM daily, nClimGrid-Daily, CPC Unified | Not re-checked this run; see the PRISM, nClimGrid and CPC Unified runs. | PRISM daily shares MRMS's gauges and its climatology framework. nClimGrid-Daily and CPC Unified are gauge-only, at coarser resolution. |

**DIRS-5 is partly supported.** Gridded radar-based substitutes exist, but they rest on the same radars and gauges; the independent ones are coarser.

## Conflicts and uncertainties

- **RRFS date:** the SCN versions read give 31 Aug, 6 Oct, 14 Oct and then 3 Nov 2026. The latest (15 Oct) is used; the FOX10 report agrees.
- **Radar Next funding:** AGU's and the House report's $25M is an FY2027 recommendation. CRS says the FY2026 amount is unknown. They don't conflict.
- **IMERG schedule:** NASA's April 2026 schedule gave summer 2026 for V08 Final and fall 2026 for the Early/Late switch. Its August update gave fall 2026 and winter 2026. The later dates are used.
- **MRMS gauge counts:** about 12,000 gauges (2013–14); 18,000–20,000 hourly observations for CONUS (v12.0); over 20,000 for all domains (Oct 2022). Different measures, domains and dates; all are reported.
- **Number of NEXRAD radars:** 159 in NWS's SLEP release (Aug 2024) against 158 (142 in the conterminous US, 16 elsewhere) in CRS's count as of 22 May 2026 ([CRS R49027](https://www.congress.gov/crs_external_products/R/PDF/R49027/R49027.1.pdf)). CRS's later inventory count is used for the current network. The source doesn't explain the difference.

## Gaps

- **TDWR in MRMS QPE:** not established. NSSL holds it (MRMS radar lists); ask NSSL or check a future MRMS supplemental.
- **Current number of gauges and radars MRMS uses:** not published; NSSL/NCO hold it.
- **Gap-filling inputs for Alaska, Hawaii, the Caribbean and Guam:** not documented online. NSSL's MRMS team holds them.
- **Guam radar after Aug 2024:** status seen in snippets only (NWS Guam messages: back online April 2025, maintenance Feb–Jul 2026).
- **Stage IV and the RFCs:** whether the RFCs now base their analyses on MRMS is not confirmed. EMC's pcpanl pages return 403 to scripts and the browser.
- **FY2026 enacted Radar Next amount:** not found. It is in the FY2026 explanatory statement (Congressional Record, 8 Jan 2026) or NOAA's FY2027 justification.
- **Pages to read by hand:** One call is waiting for approval in `needs-approval.md`.

## Sources

**Operators' notices and documents**
- [NWS, SCN 26-48 Updated RRFS/REFS implementation (Oct 2026)](https://www.weather.gov/media/notification/pdf_2026/scn26-048_Updated_RRFS_and_REFS_Implementation.aaf.pdf)
- [NWS, RRFS webinar slides (25 June 2026)](https://www.weather.gov/media/wrn/calendar/RRFS_webinar_20260625.pdf)
- [NWS, RRFS webinar Q&A](https://www.weather.gov/media/wrn/calendar/RRFS_REF-Webinar&RegistrationFormQANotes.pdf)
- [NWS, SCN 25-46 MRMS v12.3 (2025)](https://www.weather.gov/media/notification/pdf_2025/scn25-46_MRMS_v12.3.pdf)
- [NWS, SCN 26-07 MRMS v12.3.1 (2026)](https://www.weather.gov/media/notification/pdf_2026/scn26-07_MRMS_patch_v12.3.1_Upated_aaa.pdf)
- [NWS, MRMS v12.2 Supplemental](https://www.weather.gov/idp/MRMS_v12.2_Supplemental)
- [NWS, SCN 26-03 MADIS FTP termination (2026)](https://www.weather.gov/media/notification/pdf_2026/scn26-03_Termination_FTP_on_madis-data.ncep.noaa.gov.pdf)
- [NWS, SCN 24-100 SBN channel realignment (2024)](https://www.weather.gov/media/notification/pdf_2023_24/scn24-100_channel_realignment_to_SBN_2.pdf)
- [NWS, SCN 25-59 SBN channel realignment (2025)](https://www.weather.gov/media/notification/pdf_2025/scn25-59_channel_realignment_to_SBN_no3.pdf)
- [NWS, SLEP completed (2024)](https://www.weather.gov/news/241908-weather-radars)
- [NOAA, Radar Next one-pager (2025)](https://www.noaa.gov/sites/default/files/2025-02/NOAA_Radar%20Next_%20One%20Pager_%20Revised_Final%20pdf.pdf)
- [NOAA ROC, SPG high-level overview (2026)](https://www.roc.noaa.gov/public-documents/spg/SPG_High_Level_Overview_2020_update_2026.pdf)
- [NWS CTP, MRMS Deeper Dive (2022)](https://www.weather.gov/media/ctp/Advanced%20Radar%20Class%20Material/MRMS%20Deeper%20Dive.pdf)
- [NSSL, MRMS news: Canadian radars restored (2023)](https://inside.nssl.noaa.gov/mrms/?p=594)
- [NWS Guam, radar outage update (July 2024)](https://www.weather.gov/media/gum/Radar_Outage_Update_25_July_2024.pdf)
- [NWS APRFC, MRMS/QPE comparison](https://www.weather.gov/aprfc/MRMSCompare)
- [NWS WDTD, QPE gauge bias correction](https://vlab.noaa.gov/web/wdtd/-/qpe-w-gauge-bias-correcti-1)
- [MADIS, recent changes](https://madis.ncep.noaa.gov/madis_recent.shtml)
- [MADIS, hydro providers](https://madis.ncep.noaa.gov/hydro_providers.shtml)
- [USGS, WaterServices degradation blog (2026)](https://waterdata.usgs.gov/blog/wdfn-waterservices-degradation)
- [FAA, TDWR page](https://www.faa.gov/air_traffic/weather/tdwr)
- [FAA, NAS infrastructure roadmaps: weather](https://www.faa.gov/sites/faa.gov/files/NAS-Infrastructure-Roadmaps-v20-Weather.pdf)
- [FAA, radar contracts (Jan 2026)](https://www.faa.gov/newsroom/trumps-transportation-secretary-duffy-faa-administrator-bedford-announce-radar-contracts)
- [ECCC, radar replacement project](https://www.canada.ca/en/environment-climate-change/services/weather-general-tools-resources/radar-overview/radar-replacement-project.html)
- [ECCC, RDPA/CaPA changelog](https://eccc-msc.github.io/open-data/msc-data/nwp_rdpa/changelog_rdpa_en/)
- [PRISM, normals](https://prism.oregonstate.edu/normals/)
- [NOAA OWP, precipitation data access](https://water.noaa.gov/about/precipitation-data-access)
- [NOAA OWP, AORC v1.1 methods](https://www.weather.gov/media/owp/operations/aorc_v1_1_methods.pdf)
- [AWS, AORC registry](https://registry.opendata.aws/noaa-nws-aorc/)
- [NASA, NLDAS-3](https://ldas.gsfc.nasa.gov/nldas/v3)
- [NASA, 2026 Earth Science Senior Review summary](https://assets.science.nasa.gov/content/dam/science/esd/earth-science-division/key-documents/2026%20NASA%20Earth%20Science%20Senior%20Review%20Summary%20Report%20FINAL%20-%2011172026.pdf)
- [NASA GPM, IMERG V08 transition schedule (Apr 2026)](https://gpm.nasa.gov/data/news/imerg-v08-transition-schedule)
- [NASA GPM, update to the IMERG V08 transition schedule (Aug 2026)](https://gpm.nasa.gov/data/news/update-imerg-v08-transition-schedule-aug-2026)
- [Martinaitis et al., MRMS gauge ingest, J. Hydrometeor. (2021)](https://repository.library.noaa.gov/view/noaa/32245/noaa_32245_DS1.pdf)

**Oversight, Congress and legislation**
- [Commerce OIG, FY2026 top management challenges (2025)](https://www.oig.doc.gov/wp-content/OIGPublications/OIG-26-003_TMC_FY_2026_SECURED-1.pdf) (read via Wayback copy)
- [CRS, Federal Weather Radar: In Brief, R49027 (2026)](https://www.congress.gov/crs_external_products/R/PDF/R49027/R49027.1.pdf)
- [CRS, USGS FY2026 appropriations, IF13025 (Feb 2026)](https://www.everycrsreport.com/files/2026-02-23_IF13025_f4af094cee8c3650b1587ac95d8cf986a9337d02.html) (read via mirror)
- [House Appropriations, H. Rept. 119-652 (2026)](https://www.govinfo.gov/content/pkg/CRPT-119hrpt652/html/CRPT-119hrpt652.htm)
- [S.3923 (2026)](https://www.govinfo.gov/content/pkg/BILLS-119s3923is/html/BILLS-119s3923is.htm)
- [Senate Commerce, Radar Next Program Act release (2026)](https://www.commerce.senate.gov/press/dem/release/as-communities-face-increasing-weather-threats-cantwell-budd-introduce-bill-to-deploy-nations-next-generation-weather-radar/)

**Research, press and advocacy**
- [Cocks et al., AMS extended abstract (2015)](https://ams.confex.com/ams/95Annual/webprogram/Manuscript/Paper268098/ExtendedAbstract_Cocks_etal_ConfHydro_2.5.pdf)
- [FOX10, NOAA retires NAM (Nov 2026)](https://www.fox10tv.com/2026/11/06/noaa-retires-nam-weather-model-introduces-new-rrfs-forecasting-system/)
- [WCIA via AOL, two USGS river monitors lose funding (2026)](https://www.aol.com/articles/two-usgs-river-monitors-lose-010142000.html)
- [PEER, water monitoring cuts (2025)](https://peer.org/crippling-water-quality-flow-monitoring-cuts-slated/)
- [WKU, final 2026 legislative update](https://www.wku.edu/govrelations/news/index.php?view=article&articleid=13048)
