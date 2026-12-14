**Direct answer.** Between January 2024 and December 2026, none of 2A-DPR's inputs was cut or terminated. Three things did happen. The radar lost data in spacecraft GPS anomalies, and orbits 60371–60375 (15–16 Oct 2024) and 68234, 68445–68446 (March 2026) are still missing from the dataset. JAXA's systems had outages that delayed DPR products without losing them, and on 18 Nov 2026 an intruder broke into a JAXA precipitation-data distribution system. NASA's TDRS relay fleet is projected to shrink so far that GPM could get under half its required support "into the 2030s". **Overall rating: emerging.**
- **Imminent, but short:** the disruptions already happening (GPS anomalies, JAXA outages) are brief, and all but the missing orbits were recovered.
- **Emerging:** the losses that would end the record (the aging spacecraft, the relay, a delayed successor) are projections, not orders. **No operating, open, GPM-independent radar can replace the DPR**:
- CloudSat is off.
- Tomorrow.io's Ka-band pathfinders have finished their demonstration missions.
- EarthCARE's radar is W-band and built for clouds.
- FY-3G's radar needs registration and covers only ±52°.
- JAXA's PMM won't launch before FY2028, and its FY2026 initial budget fell from ¥1,082M to ¥200M.

So DIRS-5 (no alternative supplier) is supported. Confidence: moderate-to-high for the events, moderate for the ratings.

## Inputs, rated

| Input | What happened (2024–2026) | Status | In 2A-DPR's own record? | Rating |
|---|---|---|---|---|
| DPR radar (Ku, Ka) | GPS anomalies: empty granules 60371–60375 (15–16 Oct 2024); missing scans 68231–68233, empty 68234 (8 Mar 2026); Ka empty / Ku missing 68445–68446 (22 Mar 2026). No radar hardware fault found. | already happened; recovered | Yes: those orbits are absent from GES DISC's V08A (and V07C for Oct 2024) | imminent (recurring), low impact |
| Spacecraft: orbit and sensitivity | Nov 2023 boost (407→442 km) cut sensitivity ~0.8–0.9 dB (Ku), ~0.7–0.9 dB (Ka); swath 255.8→277.9 km; standard products suspended 7 Nov 2023–5 Mar 2024 | enacted (before the period, effects through 2026) | Yes: all 2024–26 data have the wider swath and lower sensitivity | already happening (a known step change) |
| Spacecraft: reaction wheels, fuel, end of life | RWA-5 speed-sensing errors, 8 Sep 2026, pitch up to 1.8°; wheel #2 failed in 2019 (before the period). No new end-of-life date beyond JAXA's "around 2030" (earlier run) | reported | No: no granule missing, DPR quality flags not set | emerging |
| JAXA calibration (ARC, loopback) | No ARC failure or cancelled campaign found. V08A adds a KuPR temporal calibration adjustment after "small change of the KuPR's calibration" | none found | V08 adjusts Ku calibration over time | no current threat found |
| JAXA L1B production and systems | 11–12 Jun 2024 JAXA system failure (no L1B to PPS); 28 Feb–3 Mar 2025 maintenance pause; 18 Nov 2026 intrusion into an EORC/SAOC distribution system (offline, no restoration date); G-Portal down 19–24 Nov 2026 | already happened; first two recovered | No gaps for Jun 2024; 2025 data processed by 4 Mar 2025 | imminent (recurring outages), recoverable |
| JMA analysis and forecasts | JMA changed its global analysis in Sep 2026 (adds AMSR3); "no change" in the distributed data's format. JMA forecasts reach PPS through JAXA's data line, which briefly failed on 11 Jun 2024 | enacted (method change) | Not shown | no current threat found |
| NOAA AutoSnow | v1r1 with AMSR3 from 19 Aug 2026; PPS halted and retracted V08 GPROF because it kept selecting v1r0. The notice names only GPROF | enacted (version change) | Not stated for 2A-DPR | emerging (feed-change risk) |
| SRTM DEM | Not searched (static input) | — | — | not researched |
| TDRS relay, ground stations | TDRS closed to new missions from 8 Nov 2024; fleet projected 7→3 by 2033, possibly 2028; GPM named among missions that could get under 50% of required support | proposed/projected | Not shown | emerging |
| GPM Ground Validation | Validation Network 80 US + 21 international sites (Aug 2025); UConn campaign started 10 Nov 2026; no cut found. GPM invited to the 2026 Senior Review; no result posted | continuing | n/a (validation, not an input) | no current threat found |

Sources by row: radar [PPS anomaly table, 2026](https://gpmweb2https.pps.eosdis.nasa.gov/tsdis/AB/docs/gpm_anomalous.html), [PPS GPS anomaly note, 2024](https://arthurhou.pps.eosdis.nasa.gov/Documents/gpm_data_delay_10_15_2024.txt), [NASA CMR, Oct 2024](https://cmr.earthdata.nasa.gov/search/granules.json?short_name=GPM_2ADPR&temporal=2024-10-15T00:00:00Z,2024-10-16T23:59:59Z&page_size=2000), [NASA CMR, Mar 2026](https://cmr.earthdata.nasa.gov/search/granules.json?short_name=GPM_2ADPR&version=08&temporal=2026-03-08T12:00:00Z,2026-03-08T23:59:59Z&page_size=2000); orbit [Kubota et al., EGU 2024](https://meetingorganizer.copernicus.org/EGU24/EGU24-4232.html), [JAXA EORC news, 2024](https://www.eorc.jaxa.jp/GPM/en/news.html) (Wayback copy); wheels [PPS reaction wheel note, 2026](https://arthurhou.pps.eosdis.nasa.gov/Documents/GPM_Reaction_Wheel_anomalies.txt), [NASA slides, 2022](https://ntrs.nasa.gov/api/citations/20220009011/downloads/AOS_GPM_Braun_Final.pdf) (snippet); calibration [DPR L2/L3 V08A release note, 2026](https://www.eorc.jaxa.jp/GPM/doc/product/ReleaseNote/ReleaseNote_DPRL2L3_productV08Ac.pdf), [DPR L1 V08 release note, 2026](https://arthurhou.pps.eosdis.nasa.gov/Documents/ReleaseNote_DPRL1_productV08.pdf); JAXA [GPM outage news, 2024](https://gpm.nasa.gov/data/news/gpm-product-outages), [JAXA products resume, 2024](https://gpm.nasa.gov/data/news/jaxa-products-resume), [G-Portal notice 1341, 2025](https://www.gportal.jaxa.jp/notice/notice/view/1341?lang=en), [JAXA press release, 2026](https://global.jaxa.jp/press/2026/11/20261124-2_e.html), [G-Portal notice, 2026](https://gportal.jaxa.jp/gpr/notice/notice/view/1536); JMA [JMA technical notice 679, 2026](https://www.data.jma.go.jp/suishin/jyouhou/pdf/679.pdf), [GPM news, 11 Jun 2024](https://gpm.nasa.gov/data/news/gprof-imerg-production-continued); AutoSnow [PPS GPROF halt, 2026](https://arthurhou.pps.eosdis.nasa.gov/Documents/PPS_Temporarily_Halting_GPM_V08_STD_L2_L3_GPROF.txt), [NOAA OSPO snow products](https://ospo.noaa.gov/products/land/snow.html); TDRS [NASA, 2024](https://www.nasa.gov/centers-and-facilities/goddard/nasa-to-embrace-commercial-sector-fly-out-legacy-relay-fleet/), [NASA TDRS Flyout slides, 2024](https://ntrs.nasa.gov/api/citations/20240011949/downloads/TDRS%20Flyout%20and%20Path%20Forward_v2.pdf); GV [GPM-GV poster, 2025](https://pmm-gv.gsfc.nasa.gov/pub/NPOL/temp/Radar-2025/Radar2025poster.pdf), [Wallops field campaigns](https://wallops-prf.gsfc.nasa.gov/Field_Campaigns/index.php), [NASA Senior Review 2026](https://science.nasa.gov/earth-science/senior-review-2026/).

## Key findings

**1. The radar lost data only in spacecraft GPS anomalies, and the gaps remain (high).**
- **Oct 2024:** PPS's anomaly table, last revised 25 Sep 2026, lists "Empty Granules -GPM GPS anomaly" for orbits 60371–60375, and PPS said it would withhold them "until after our science team studies this questionable data further" ([PPS, 2024](https://arthurhou.pps.eosdis.nasa.gov/Documents/gpm_data_delay_10_15_2024.txt)).
- **Mar 2026:** the table lists an empty granule (68234) and "Ka Empty Granules, Ku Missing Granule TBD" (68445–68446).
- **The dataset itself:** NASA's catalog jumps from orbit 060370 to 060376, and from 068233 to 068235 in V08A ([NASA CMR](https://cmr.earthdata.nasa.gov/search/granules.json?short_name=GPM_2ADPR&temporal=2024-10-15T00:00:00Z,2024-10-16T23:59:59Z&page_size=2000)): about 7.8 hours in Oct 2024 and about 4.6 hours in Mar 2026 (computed from the table's times).
- **Safe holds:** none in 2024–2026. The last was 2–5 Dec 2023, when PPS noted DPR data "was also affected" but never listed DPR orbits ([PPS table](https://gpmweb2https.pps.eosdis.nasa.gov/tsdis/AB/docs/gpm_anomalous.html)). For the shared runs' anomalies, the answer is: DPR lost data in Oct 2024 and Mar 2026, not in the Sep 2026 wheel event.

**2. Wheel trouble is a slow-building spacecraft risk (moderate).** On 8 Sep 2026 RWA-5 "encountered speed sensing errors". The DPR quality flags weren't triggered, and the granules exist ([PPS, 2026](https://arthurhou.pps.eosdis.nasa.gov/Documents/GPM_Reaction_Wheel_anomalies.txt)). NASA slides from 2022 say wheel #2 failed in 2019 and wheel #5 problems began in 2020 (snippet only). So the same wheel is still acting up, and the spacecraft has no spare. That supports **DIRS-2** (platform aging) as emerging.

**3. The radar's sensitivity dropped with the 2023 orbit boost (moderate).**
- JAXA found "sensitivity degradation … about 0.8-0.9dB for KuPR, and about 0.7-0.9dB for KaPR", and a swath of 277.9 km at 442 km ([Kubota et al., 2024](https://meetingorganizer.copernicus.org/EGU24/EGU24-4232.html)).
- A 2025 paper gives 0.73/0.95/0.90 dB for KuPR, KaMS and KaHS; it was seen in a snippet only, and the figures differ slightly.
- The same JAXA abstract also gives the boost as "about 400 km to about 435 km". That pair is minimum altitudes, while 407→442 km is the average, so the two figures measure different things.
- The V08 release note says the record is reliable "expect for quality change due to the change in the height of GPM Core Observatory conducted in November 2023" ([JAXA/PPS, 2026](https://www.eorc.jaxa.jp/GPM/doc/product/ReleaseNote/ReleaseNote_DPRL2L3_productV08Ac.pdf)).
- Users of 2A-DPR should treat Nov 2023 as a break point.

**4. Calibration stayed in JAXA's hands without disruption (moderate).** No ARC failure or cancelled campaign was found in English or Japanese. V08 adds a KuPR temporal adjustment "because we found that small change of the KuPR's calibration". This contradicts **DIRS-1** as a current threat, though the earlier Part 2 still found the dependence on JAXA as sole calibrator.

**5. JAXA's systems are the most frequent point of failure (high).**
- **11 Jun 2024:** an "unexpected JAXA system failure" stopped DPR L1B reaching PPS, and JMA forecasts briefly too. JAXA resumed at 01:45 UTC on 12 Jun, and the 2A-DPR granules are continuous ([GPM, 2024](https://gpm.nasa.gov/data/news/gpm-product-outages); [GPM, 2024](https://gpm.nasa.gov/data/news/jaxa-products-resume)).
- **28 Feb–3 Mar 2025:** JAXA paused DPR production for maintenance; the data "was already processed by Mar. 4, 2025" ([G-Portal, 2025](https://www.gportal.jaxa.jp/notice/notice/view/1341?lang=en)).
- **18 Nov 2026:** an intruder installed a backdoor in a public JAXA system giving "precipitation, meteorological" data. 2,000 accounts were compromised, and JAXA "is currently unable to provide a specific timeline for the system's restoration" ([JAXA, 2026](https://global.jaxa.jp/press/2026/11/20261124-2_e.html)).
- No source ties the intrusion to DPR processing or delivery to NASA, and GPM's data news shows no DPR outage after it.
- This supports **DIRS-3** (upstream feeds vulnerable): recurring, recovered so far.

**6. Ancillary feeds change versions rather than end (high).**
- **AutoSnow:** NOAA moved AutoSnow to v1r1 on 19 Aug 2026, and PPS had to retract a month of V08 GPROF because its preprocessor "was ignoring all v1r1" ([PPS, 2026](https://arthurhou.pps.eosdis.nasa.gov/Documents/PPS_Temporarily_Halting_GPM_V08_STD_L2_L3_GPROF.txt)). Whether 2A-DPR's own snow input had the same problem is not stated.
- **JMA:** JMA's Sep 2026 analysis change states no format change ([JMA, 2026](https://www.data.jma.go.jp/suishin/jyouhou/pdf/679.pdf)).
- This weakly supports **DIRS-3** (feed changes can break processing silently) and contradicts DIRS-2 for these feeds.

**7. The relay is the clearest long-term platform risk (moderate).** NASA's slides project TDRS falling "from 7 to 3 satellites by 2033, and potentially as early as 2028", and "the science community will receive less than 50% of required support into the 2030s, including missions like GPM and Hubble", if demand is unchecked ([NASA, 2024](https://ntrs.nasa.gov/api/citations/20240011949/downloads/TDRS%20Flyout%20and%20Path%20Forward_v2.pdf)). NASA closed TDRS to new users to protect existing ones ([NASA, 2024](https://www.nasa.gov/centers-and-facilities/goddard/nasa-to-embrace-commercial-sector-fly-out-legacy-relay-fleet/)). This supports **DIRS-2** (emerging). GPM's own end of life (around 2030 by propellant) may come first.

## Substitutes for the DPR

| Radar | Operating? | Open data? | Coverage and band | Independent of GPM? |
|---|---|---|---|---|
| TRMM PR | No (ended 2015) | Yes (archive) | Ku band (coverage not read) | No for V8: reprocessed with DPR-style calibration (snippet only) |
| CloudSat CPR | No: radar off Dec 2023, decommissioned Mar 2024 | Yes (archive) | W-band 94 GHz | Yes, but a cloud radar |
| EarthCARE CPR | Yes (launched 29 May 2024); outages, e.g. 2–13 May 2026 | Yes: L1 from 14 Jan 2025; all JAXA products public from 1 Dec 2025 | W-band 94 GHz Doppler, 5–6 dB more sensitive than CloudSat; attenuation degrades warm-rain retrievals | Yes, though JAXA has released an "EarthCARE-GPM Coincidence Dataset" (27 Nov 2025) that pairs the two |
| FY-3G PMR (China) | Yes (launched 16 Apr 2023; typhoon observations Aug 2026) | Registration needed (snippet) | Ku 13.35 + Ka 35.55 GHz, ±20.3° scan, 5 km, L2 ±52°; less sensitive (Ku 18 dBZ) | Mostly: operational calibration uses China's own ground active radar calibrators; research papers cross-calibrate it against DPR (Liu et al. 2024, GRL, "Sea Surface and Snowflakes as Natural Targets Connecting FY‐3G and GPM‐CO"; a 1.65–2.73 dB Ku offset in a snippet) |
| Tomorrow.io R1/R2 | No: "previously completed demonstration missions" (Sep 2026). Trackers show R1 re-entered 19 Apr 2025 and R2 still in orbit (snippets). DeepSky, with a radar, is planned | No: approved NASA CSDA users under EULAs | Ka-band, non-scanning, 4.5 km | No: calibrated against GPM KaPR, NN "trained using observed GPM Ka-band data" |
| JAXA PMM (KuDPR) | No: in development, launch "FY2028 or later" (OSCAR/CEOS: March 2029–2030) | Expected (JAXA–NASA) | Ku Doppler only (no Ka), 55° orbit (GPM 65°) | No: "develops and inherits" the DPR; same project scientist |

Sources by row: TRMM: sa3 search snippet ([JAXA EORC archives](https://www.eorc.jaxa.jp/GPM/en/archives.html), site down); CloudSat [NASA, 2024](https://www.nasa.gov/missions/cloudsat/nasas-cloudsat-ends-mission-peering-into-the-heart-of-clouds/); EarthCARE [JAXA, 2025](https://www.satnavi.jaxa.jp/en/news/2025/12/01/11694/index.html), [NICT, 2025](https://www.nict.go.jp/en/press/2025/01/14-1.html), [G-Portal notice 1461, 2026](https://www.gportal.jaxa.jp/notice/notice/view/1461?lang=en), [AMT, 2023](https://amt.copernicus.org/articles/16/2865/2023/amt-16-2865-2023.pdf); FY-3G [NSMC PMR L1 guide](https://img.nsmc.org.cn/PORTAL/NSMC/DATASERVICE/OperatingGuide/FY-3G_%E4%B8%80%E7%BA%A7%E4%BA%A7%E5%93%81%E4%BD%BF%E7%94%A8%E8%AF%B4%E6%98%8E-PMR.pdf), [NSMC VPH product guide, 2024](https://img.nsmc.org.cn/PORTAL/NSMC/DATASERVICE/OperatingGuide/FY3G/FY-3G_Product_Instruction_PMR_VPH.pdf), [NSMC PMR page](https://nsmc.org.cn/nsmc/en/instrument/PMR.html), [Liu, Zenodo, 2024](https://zenodo.org/records/11629551), [Xinhua, 2026](https://www.news.cn/20260909/9a9737dc999c4ea883c8f240f7313cc9/c.html); Tomorrow.io [NASA CSDA report, 2026](https://science.nasa.gov/wp-content/uploads/2026/03/tomorrow-io-radar-qa-sme-report-final-signed-1.pdf), [CSDA vendor page](https://science.nasa.gov/earth-science/csda/vendor-tomorrow-io/), [Watters, IPWG-12, 2026](https://ipwg12.imgw.pl/wp-content/uploads/2026/07/S6.14_Watters.pdf), [Via Satellite, 2026](https://www.satellitetoday.com/imagery-and-sensing/2026/09/10/york-space-to-build-tomorrow-ios-next-gen-deepsky-constellation/); PMM [JAXA SatNavi](https://www.satnavi.jaxa.jp/ja/project/pmm/), [JAXA, 2026](https://earth.jaxa.jp/conseo/en/news/20260501-1.html), [Kubota, IPWG-12, 2026](https://ipwg12.imgw.pl/wp-content/uploads/2026/07/S2.3_Kubota-1.pdf), [MEXT, 2026](https://www.mext.go.jp/content/20260204-mxt_uchukai01-000047103_10.pdf).

**PMM's budget (moderate).**
- **Figures:** Japan's FY2026 budget proposal lists "降水レーダ衛星（PMM） 200百万円(1,082百万円)", that is ¥200M against ¥1,082M the year before ([MEXT, 2026](https://www.mext.go.jp/content/20260204-mxt_uchukai01-000047103_10.pdf)). These are initial-budget figures, status "request".
- **No reason given:** the document states none. JAXA projects often draw on supplementary budgets, and a drop can follow the development profile.
- **Rating:** treat it as an emerging signal of delay, not a cancellation. JAXA's page still says "開発中" (in development).
- **What PMM would and wouldn't cover:** even on time, it is Ku-only, so the dual-frequency (Ka) retrievals in 2A-DPR have no planned successor. Its 55° orbit also covers fewer high latitudes than GPM's 65°.

**Radiometer-only products** such as IMERG and GSMaP are not radar substitutes: they rely on the DPR for calibration.

## Against the DIRS statements
- **DIRS-1 (external calibration service):** contradicted as a current threat; no calibration disruption found.
- **DIRS-2 (platforms aging or losing funding):** supported (emerging). The reaction wheels, TDRS's decline and PMM's reduced 2026 budget line all point this way.
- **DIRS-3 (upstream feeds vulnerable):** supported (already happening, short). JAXA outages in 2024–2025, the 2026 intrusion and the AutoSnow version change are the evidence.
- **DIRS-5 (no alternative supplier):** supported. No operating, open, GPM-independent Ku/Ka scanning radar exists. FY-3G's PMR is the only operating dual-frequency precipitation radar, and its data need registration.

## Gaps
- **Spacecraft and record:**
  - Whether RWA-5 is still in use, and how many wheels remain. NASA's GPM flight operations hold this, perhaps in the 2026 Senior Review proposal, which isn't posted.
  - Whether PPS will release orbits 60371–60375.
  - DPR events after the anomaly table's 25 Sep 2026 revision.
- **JAXA:**
  - JAXA EORC news from Jun–Nov 2026 is unrecoverable while EORC is down; Wayback has nothing after 12 Jun 2026.
  - The reason for PMM's budget drop and its launch date: MEXT's space subcommittee minutes, or JAXA's project page when updated.
- **Feeds and substitutes:**
  - Whether 2A-DPR's ancillary step uses AutoSnow v1r1: PPS's helpdesk.
  - JMA's Oct 2025 global-analysis change: its annual report was unreadable.
  - The FY-3G-vs-DPR calibration paper was seen only in a snippet.
- **Not searched:** the SRTM DEM and White Sands.

## Sources

**NASA PPS and GPM (producer)**

- [NASA PPS Helpdesk, PPS is Temporarily Halting GPM V08 STD L2-L3 GPROF data and will rollback GPROF data in production from 2026-08-18 to Current, 2026](https://arthurhou.pps.eosdis.nasa.gov/Documents/PPS_Temporarily_Halting_GPM_V08_STD_L2_L3_GPROF.txt)
- [NASA GPM / PPS, GPM Product Outages, 2024](https://gpm.nasa.gov/data/news/gpm-product-outages)
- [NASA GPM / PPS, JAXA Products Resume, 2024](https://gpm.nasa.gov/data/news/jaxa-products-resume)
- [NASA GPM / PPS, GPROF and IMERG Production Continued, GPM Radar Still Unavailable, 2024](https://gpm.nasa.gov/data/news/gprof-imerg-production-continued)
- [JAXA / NASA PPS, Release Notes for the DPR Level 1 products (March 4, 2026), 2026](https://arthurhou.pps.eosdis.nasa.gov/Documents/ReleaseNote_DPRL1_productV08.pdf)
- [NASA PPS, GPM Spacecraft Data Discrepancies and Anomalous Events Table, n.d.](https://gpmweb2https.pps.eosdis.nasa.gov/tsdis/AB/docs/gpm_anomalous.html)
- [NASA PPS, GPM Reaction Wheel anomalies (PPS detail note), n.d.](https://arthurhou.pps.eosdis.nasa.gov/Documents/GPM_Reaction_Wheel_anomalies.txt)
- [NASA PPS, GPM data delay starting Tuesday October 15, 2024, 2024](https://arthurhou.pps.eosdis.nasa.gov/Documents/gpm_data_delay_10_15_2024.txt)
- [NASA CMR / GES DISC, NASA CMR granule search, GPM_2ADPR, 15-16 Oct 2024, n.d.](https://cmr.earthdata.nasa.gov/search/granules.json?short_name=GPM_2ADPR&temporal=2024-10-15T00:00:00Z,2024-10-16T23:59:59Z&page_size=2000)
- [NASA CMR / GES DISC, NASA CMR granule search, GPM_2ADPR V08, 8 and 22 Mar 2026, n.d.](https://cmr.earthdata.nasa.gov/search/granules.json?short_name=GPM_2ADPR&version=08&temporal=2026-03-08T12:00:00Z,2026-03-08T23:59:59Z&page_size=2000)
- [Kubota, T. et al. (JAXA), Early evaluation of effects on Dual-frequency Precipitation Radar observations by the orbit boost of the GPM Core Observatory (EGU24-4232), 2024](https://meetingorganizer.copernicus.org/EGU24/EGU24-4232.html)

**JAXA and JMA**

- [JAXA, JAXA press release: unauthorized access to a publicly accessible Earth observation information system (Nov 24 2026), 2026](https://global.jaxa.jp/press/2026/11/20261124-2_e.html)
- [気象庁情報基盤部 (JMA), 配信資料に関する技術情報第679号 ～観測データ利用手法の改良による全球モデルの予測精度向上について～, 2026](https://www.data.jma.go.jp/suishin/jyouhou/pdf/679.pdf)
- [JAXA / NASA PPS, Release Notes for the DPR Level-2 and Level-3 products (March 4, 2026), 2026](https://www.eorc.jaxa.jp/GPM/doc/product/ReleaseNote/ReleaseNote_DPRL2L3_productV08Ac.pdf)
- [JAXA G-Portal, (Completed) Urgent Maintenance Notice for G-Portal System (article_id=1536), 2026](https://gportal.jaxa.jp/gpr/notice/notice/view/1536)
- [JAXA EORC, GPM Website - News (JAXA EORC), Wayback copy 2026-06-12, 2026](https://www.eorc.jaxa.jp/GPM/en/news.html) (read via Wayback copy)
- [JAXA EORC, GPM Website - Archives, TRMM/GPM Products (Version08) (JAXA EORC), Wayback copy 2026-05-14, 2026](https://www.eorc.jaxa.jp/GPM/en/archives.html)
- [JAXA G-Portal, (resumed) GPM/DPR production will be interrupted due to system maintenance (G-Portal notice 1341), 2025](https://www.gportal.jaxa.jp/notice/notice/view/1341?lang=en)

**NASA programs (TDRS, GV, Senior Review)**

- [NASA Goddard / SCaN, NASA to Embrace Commercial Sector, Fly Out Legacy Relay Fleet, 2024](https://www.nasa.gov/centers-and-facilities/goddard/nasa-to-embrace-commercial-sector-fly-out-legacy-relay-fleet/)
- [NASA GSFC/Wallops GPM GV, Wallops Precipitation Science Research Facility: Field Campaigns, n.d.](https://wallops-prf.gsfc.nasa.gov/Field_Campaigns/index.php)
- [NASA GSFC/Wallops GPM Ground Validation, GPM-GV poster, ERAD/Radar 2025 conference (25-29 August 2025, Toronto), 2025](https://pmm-gv.gsfc.nasa.gov/pub/NPOL/temp/Radar-2025/Radar2025poster.pdf)
- [NASA SCaN / Near Space Network, TDRS Flyout and Path Forward (v2), NTRS 20240011949, 2024](https://ntrs.nasa.gov/api/citations/20240011949/downloads/TDRS%20Flyout%20and%20Path%20Forward_v2.pdf)
- [NASA Science Mission Directorate, Earth Science Division, ESD 2026 Senior Review for Extension of Earth Science Operating Missions, n.d.](https://science.nasa.gov/earth-science/senior-review-2026/)
- [NASA GSFC, Presentation (AOS GPM, Braun), NTRS 20220009011, 2022](https://ntrs.nasa.gov/api/citations/20220009011/downloads/AOS_GPM_Braun_Final.pdf) (snippet only)

**NOAA**

- [NOAA NESDIS OSPO, Snow & Ice Products | OSPO, n.d.](https://ospo.noaa.gov/products/land/snow.html)

**Substitutes**

- [NASA CSDA, Tomorrow.io radar QA SME report (NASA CSDA), 2026](https://science.nasa.gov/wp-content/uploads/2026/03/tomorrow-io-radar-qa-sme-report-final-signed-1.pdf)
- [NASA / JPL, NASA's CloudSat Ends Mission Peering Into the Heart of Clouds, 2024](https://www.nasa.gov/missions/cloudsat/nasas-cloudsat-ends-mission-peering-into-the-heart-of-clouds/)
- [NASA CSDA, CSDA Vendor - Tomorrow.io, n.d.](https://science.nasa.gov/earth-science/csda/vendor-tomorrow-io/)
- [CMA National Satellite Meteorological Center (NSMC) / USTC, FY-3G PMR L2 USTC-VPH latent heating product instruction (NSMC), 2024](https://img.nsmc.org.cn/PORTAL/NSMC/DATASERVICE/OperatingGuide/FY3G/FY-3G_Product_Instruction_PMR_VPH.pdf)
- [JAXA, EarthCARE: all standard products publicly available (JAXA SatNavi news), 2025](https://www.satnavi.jaxa.jp/en/news/2025/12/01/11694/index.html)
- [Copernicus AMT (EarthCARE algorithm team), EarthCARE CPR C-CLD cloud and precipitation microphysics algorithm (AMT 16, 2865, 2023), 2023](https://amt.copernicus.org/articles/16/2865/2023/amt-16-2865-2023.pdf)
- [JAXA / Consortium for Satellite Earth Observation, (Call for Participants!) Advancing Next-Generation Cloud and Precipitation Satellite Observation: Japan-U.S. Public-Private Collaboration (CONSEO news), 2026](https://earth.jaxa.jp/conseo/en/news/20260501-1.html)
- [MEXT (Japan), 令和８年度予算案について (宇宙・航空分野) — MEXT space subcommittee material, 2026-02-04, 2026](https://www.mext.go.jp/content/20260204-mxt_uchukai01-000047103_10.pdf)
- [JAXA EORC, JAXA precipitation missions (Kubota, IPWG-12, 2026), 2026](https://ipwg12.imgw.pl/wp-content/uploads/2026/07/S2.3_Kubota-1.pdf)
- [Xinhua (记者刘诗平), 我国天地一体化降水观测体系成熟落地 (Xinhua), 2026](https://www.news.cn/20260909/9a9737dc999c4ea883c8f240f7313cc9/c.html)
- [CMA National Satellite Meteorological Center (NSMC), Precipitation Measurement Radar (PMR) - NSMC instrument page, n.d.](https://nsmc.org.cn/nsmc/en/instrument/PMR.html)
- [JAXA EORC, EORC Sorry Page (served in place of JAXA EORC GPM/TRMM archives page), n.d.](https://www.eorc.jaxa.jp/GPM/en/archives.html)
- [CMA NSMC (contact 尹红刚), FY-3G 一级产品使用说明-PMR (FY-3G PMR Level 1 product user guide), n.d.](https://img.nsmc.org.cn/PORTAL/NSMC/DATASERVICE/OperatingGuide/FY-3G_%E4%B8%80%E7%BA%A7%E4%BA%A7%E5%93%81%E4%BD%BF%E7%94%A8%E8%AF%B4%E6%98%8E-PMR.pdf)
- [IPWG-12 presentation (NASA CSDA evaluation team), Tomorrow.io radar evaluation (Watters, IPWG-12, S6.14), 2026](https://ipwg12.imgw.pl/wp-content/uploads/2026/07/S6.14_Watters.pdf)
- [NICT, NICT press release: EarthCARE CPR Level 1 product release, 2025](https://www.nict.go.jp/en/press/2025/01/14-1.html)
- [JAXA G-Portal, Resumption of EarthCARE/CPR products release (G-Portal notice 1461), 2026](https://www.gportal.jaxa.jp/notice/notice/view/1461?lang=en)
- [JAXA Space Technology Directorate I, 降水レーダ衛星（PMM） – JAXA 第一宇宙技術部門 サテライトナビゲーター, n.d.](https://www.satnavi.jaxa.jp/ja/project/pmm/)
- [Via Satellite (Rachel Jewett), York Space to Build Platforms for Tomorrow.io's Next-Gen DeepSky Constellation, 2026](https://www.satellitetoday.com/imagery-and-sensing/2026/09/10/york-space-to-build-tomorrow-ios-next-gen-deepsky-constellation/)
- [Liu, Bo (NUIST), Liu_et_al_2024_FY-3G-PMR_GPM-CO-DPR_Calibration (Zenodo dataset), 2024](https://zenodo.org/records/11629551)
