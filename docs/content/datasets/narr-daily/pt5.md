**Direct answer.** Overall rating: **emerging**, with one input already changed (imminent). That input is the boundary source. NCEP stopped distributing CDAS2 (Reanalysis-2), which Part 1 found is R-CDAS's boundary source, on about 9 March 2026, and its retirement plan lists CDAS2 for retirement. R-CDAS has nevertheless kept running without a gap: its current code still reads CDAS2 internally. The other disruptions are:
- the 2025 radiosonde cuts, reported reversed on 1 Nov 2026;
- decay of Mexico's SMN station network;
- WCOSS2 outages, and a cloud move due by December 2027.

None of these shows up as a documented change in NARR's own files. The daily files do lag: PSL's daily files end on 30 Sep 2026, two months behind R-CDAS. NCEP has published no end date and no successor for NARR. **Confidence: moderate.**

## Rating by input

| Input | What happened (2024–2026) | Status | Rating | DIRS |
|---|---|---|---|---|
| **Boundary source: CDAS2 / Reanalysis-2** | SCN 26-12 replaced CDAS with CORe, and the CDAS and CDAS2 files left NOMADS/FTP on about 9 Mar 2026 ([NCO, 2026](https://www.weather.gov/media/notification/pdf_2026/scn26-12_Updated_CDAS_COReUpdate_aaa.pdf)). CPC's public R2 files stop at valid 2026-03-16 12Z ([CPC FTP](https://ftp.cpc.ncep.noaa.gov/wd51we/reanalysis-2/6hr/rotating/)). NCEP's retirement plan lists "CDAS2v1.2/CFSv2.3" among legacy models (no date) ([NWS OSTI](https://vlab.noaa.gov/web/osti-modeling/legacy-model-retirement)). rcdas.v1.2.7 still sets `cdas2_ver=v1.2` and reads `cdas2.$CDATE` ([NCO run.ver](https://www.nco.ncep.noaa.gov/pmb/codes/nwprod/rcdas.v1.2.7/versions/run.ver); [JRCDAS_PREP](https://www.nco.ncep.noaa.gov/pmb/codes/nwprod/rcdas.v1.2.7/jobs/JRCDAS_PREP)). | Public feed ended (enacted); system retirement planned | **Imminent** (feed); **emerging** (system) | Supports DIRS-2, DIRS-3, DIRS-5 |
| **Radiosondes** (type) | Six sites were cut to one flight a day from 20 Mar 2025 ([NWS PNS 25-18](https://www.weather.gov/media/notification/pdf_2025/pns25-18_Reduction_RAOB_Launches_ABR_GJT_GRB_APX_LBF_RIW.pdf)), and NWS warned of more cuts in Apr 2025 ([SCN 25-36](https://www.weather.gov/media/notification/pdf_2025/scn25-36_suspension_of_raob_launches.pdf)). Twice-daily launches were reported resumed at all 92 sites on 1 Nov 2026 ([Action News 5, 2026](https://www.actionnews5.com/2026/11/06/nws-restores-full-weather-balloon-launches-all-92-stations/); [CBS Detroit, 2026](https://www.cbsnews.com/detroit/news/nws-ordered-resume-twice-daily-weather-balloon-launches/): NWS "ordered" to resume). CBS counts "At least 13 of nearly 100 balloon sites" cut or reduced from mid-March 2025. An IGRA count finds both launches on about 70% of station-days in Jan–Feb 2026, and 60 of 66 continental stations fully back on 1–17 Nov 2026; Tucson has had none since 26 Jan 2026 ([Substack, 2026](https://howtheworldreallyworks.substack.com/p/the-government-said-the-weather-balloons); low confidence). No NWS restoration notice was found. | Enacted 2025; reported reversed 1 Nov 2026 | **Emerging** (residual site gaps, staffing) | Supports DIRS-2, DIRS-3 (2025); DIRS-5 partly contradicted (NWS buys WindBorne balloon data from Feb 2025) |
| **Aircraft** (type) | NWS's MDCRS IDIQ went to Arinc, 28 Feb 2025 – 28 Feb 2028: $3,405,695 obligated of a $7,902,000 ceiling ([HigherGov](https://www.highergov.com/idv/1305M225D0021), aggregator) | Funded | **No current threat found** | Contradicts DIRS-2, DIRS-3 |
| **Satellites** (type) | DMSP F16–F18 data continue past 31 Jul 2025 on a "best effort" basis ([OSPO, 2025](https://ospo.noaa.gov/data/messages/2025/07/MSG_20250730_0015.html)). The NOAA satellites are covered by the satellite run (`2026-11-18_noaa-satellite-precip-threats`). | Best effort | **Emerging** | Supports DIRS-2 |
| **CPC CONUS gauge analysis** | The 2026 real-time folder was updated 02-Dec-2026 ([CPC FTP](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_CONUS/RT/)). No notice was found, and nothing ties the CPC–WPC merger to it. Its station inputs (COOP, ASOS, SNOTEL and others) are rated in the gauge runs. | Running | **No current threat found** (feed) | Contradicts DIRS-3 for the feed |
| **Mexican gauges** | ASF: in 2024, 85 of 387 SMN observation networks were out of service; automatic stations were 138 of 189 operating and synoptic stations 65 of 97; 234 of its 300 stations (78.0%) were operating in Dec 2024, a separate count from the networks; E006 spending fell from 299,610.2 to 97,468.8 thousand pesos (constant), or 24.5% a year, in 2020–2024 ([ASF, 2025](https://www.asf.gob.mx/Trans/Informes/IR2024b/Documentos/Auditorias/2024_0103_a.pdf)). The 2025 budget proposal would cut CONAGUA by about 43% ([Expansión, 2024](https://politica.expansion.mx/mexico/2024/11/20/semarnat-tendra-recorte-presupuestal-2025); proposal). NWS ended its Mexican Weather Roundup text product on about 29 Apr 2026 ([SCN 26-33](https://www.weather.gov/media/notification/pdf_2026/scn26-33_RWRMX_Discontinuation.pdf)); that is not R-CDAS's gauge feed. | Outages already happening; cut proposed | **Imminent** (network decay); effect on R-CDAS not documented | Supports DIRS-2, DIRS-3 |
| **Canadian gauges** | None have been used in R-CDAS since 2003 (Part 1). ECCC said in Sep 2025 it "has not been directly affected by changes in the U.S." ([ECCC, 2025](https://search.open.canada.ca/qpnotes/record/ec,ECCC-QP-000010)) | Not an input since 2003 | **No current threat found** | n/a |
| **CMAP** (retrospective NARR only) | Monthly CMAP reached v2611 (10 Nov 2026) ([CPC FTP](https://ftp.cpc.ncep.noaa.gov/precip/cmap/monthly/)). The real-time pentad file was updated 02-Dec-2026 ([CPC FTP](https://ftp.cpc.ncep.noaa.gov/precip/cmap/pentad_rt/)). The standard pentad stopped at v1708 (2017). | Still updated | **No current threat found** | Contradicts DIRS-3 |
| **PRISM climatology** | No funding news; the site names USDA RMA as supporter. The format changes were 800 m data made free (27 Mar 2025; [PRISM](https://prism.oregonstate.edu/notices/notice_20250327.php)) and a move from BIL to COG (1 Oct 2025; [PRISM](https://prism.oregonstate.edu/notices/notice_20251001.php)). NARR uses a fixed climatology. | Running | **No current threat found** | Contradicts DIRS-2 |
| **CMORPH** (R-CDAS, over oceans) | The V0.x 8 km, 30-minute files run to 30 Nov 2026 23Z ([CPC FTP](https://ftp.cpc.ncep.noaa.gov/precip/CMORPH_V0.x/RAW/8km-30min/2026/202611/)). No end notice was found, and CMORPH2 has been operational since Dec 2022. | Running | **No current threat found** (its satellites: see the satellite run) | Contradicts DIRS-5 (a successor exists) |
| **WCOSS2** | A hardware issue on 6 May 2026 delayed production jobs ([NCO SDM, 2026](https://mesonet.agron.iastate.edu/api/1/nwstext/202605062143-KWNO-NOUS42-ADMSDM)). A June 2024 NCWCP outage degraded CPC operations ([NCO SDM, 2024](https://mesonet.agron.iastate.edu/api/1/nwstext/202406260910-KWNO-NOUS42-ADMSDM)). WCOSS moves to Google Cloud, with completion scheduled for Dec 2027 ([NOAA, 2026](https://www.noaa.gov/news-release/noaas-use-of-cloud-infrastructure-grows-to-include-weather-prediction-models)). The GDIT contract is 10 years and $505M (2020), with conflicting term structures (below). | Running; migration planned | **Emerging** (transition risk) | Supports DIRS-2 |
| **Calibration facility** | Part 2 found none outside NCEP, and nothing new was found. | n/a | **No current threat found** | Contradicts DIRS-1 |

**Shares.** No source publishes the share of any input in NARR's precipitation or analysis; NORDATA's NARR description and Part 1 have none. The shares can't be counted from PSL's files, which carry no input or station counts.

## Does NARR's own record show it?

- **No documented input change.** CPC's NARR `doc/` folder holds only a 2012 poster, and no SCN from 2023–2026 names NARR, RCDAS, CMAP or CMORPH (titles searched). CPC's R-CDAS page returns 404.
- **No gap at the March 2026 boundary change.** The R-CDAS 3-hourly files continue through it to valid 2026-11-28 21Z, posted 02-Dec-2026 ([CPC FTP](https://ftp.cpc.ncep.noaa.gov/NARR/archive/rotating_3hour/)). A `rotating_3hour.old/` folder (files 1 Jan – 14 Mar 2026, folder dated 24-Mar-2026) is unexplained.
- **The daily files are late.** PSL's `apcp.2026.nc` holds 273 days, ending 30 Sep 2026 (by arithmetic on "hours since 1800"), and was last modified 2026-10-07 ([PSL listing](https://downloads.psl.noaa.gov/Datasets/NARR/Dailies/monolevel/)). So **October and November 2026 are missing from NARR Daily** while R-CDAS already has them.
- **An earlier break in the pattern.** Each finished year file from 2020 to 2024 was last written about 6 January of the following year (2024 file: "2025-01-06"; [PSL listing, Wayback Feb 2025](https://web.archive.org/web/20250207063549/https://downloads.psl.noaa.gov/Datasets/NARR/Dailies/monolevel/)). The 2025 file was last modified 2026-07-01, which may mean a late finish or a rewrite (the listing can't tell). PSL also said in March 2026 that it is "identifying other products" that may lose updates after the CDAS change ([PSL, 2026](https://www.psl.noaa.gov/news/2026/r1datanotice.html)).
- **Not checked:** jumps in the precipitation record.

## Replacements and successor

- **Boundary source.** No published replacement for R-CDAS's boundaries. CORe replaces CDAS (R1) only ([CPC CORe](https://www.cpc.ncep.noaa.gov/products/CORe/index.html)). rcdas.v1.2.7 also lists an `rrfs_ver=v1.0` dependency, with no documented role.
- **Radiosondes.** Commercial WindBorne balloon data (from Feb 2025), plus autolaunchers at about a quarter of sites (2018 plan).
- **CMORPH.** CMORPH2 is already operational.
- **NARR itself.** NCEP has announced no end date, freeze or successor. The retirement page has no NARR or R-CDAS row.
  - The NAM was retired with RRFS on 3 Nov 2026. An earlier SCN 26-47 gave 14 Oct ([SCN 26-47 "aab"](https://www.weather.gov/media/notification/pdf_2026/SCN26-47_Updated_Retire_NAM_SREF_HREF_HiresW_NAM_MOS.aab.pdf)); the "aac" update of 2 Oct 2026 moved it to 3 Nov, and NOAA says RRFS went live that day ([NOAA, 2026](https://www.noaa.gov/news-release/noaa-weather-modeling-hits-key-milestone-with-rapid-refresh-forecast-system-debut)).
  - CPC says the NCEP Director approved running CDAS "for 1 year for internal conversion to CORe" ([CPC CORe](https://www.cpc.ncep.noaa.gov/products/CORe/index.html)). If CDAS2 is kept on the same terms (not stated), R-CDAS's boundary source could lapse around March 2027.
  - NARR runs a frozen 2003 Eta, not the NAM, so the NAM's retirement doesn't remove NARR's model.

## Substitutes for NARR Daily

| Dataset | Period (latest) | Area, resolution | Status | Observed precipitation | Shares NARR inputs? |
|---|---|---|---|---|---|
| [ERA5](https://confluence.ecmwf.int/display/CKB/ERA5%3A+data+documentation) | 1940 to about 5 days ago | Global, 31 km | Updated daily. ERA6 from end-2027, and ERA5 is kept running "as long as necessary" ([C3S, 2026](https://climate.copernicus.eu/copernicus-climates-era6-reanalysis-production-starts)) | Precipitation is a forecast field; radar precipitation composites are among its in-situ inputs; gauges not named. It took in incorrect Alps snow data from 1 Jul to 17 Nov 2024. | Same radiosonde, aircraft and satellite streams; not CPC gauges |
| ERA5-Land | not read this run | — | — | — | Driven by ERA5 (not verified) |
| [MERRA-2](https://gmao.gsfc.nasa.gov/gmao-products/merra-2/) | 1980 on | Global, about 50 km | Running; MERRA-21C "coming soon" ([GMAO](https://gmao.gsfc.nasa.gov/gmao-products/merra-21c/)) | Not stated on the page read | Global observing system |
| [CONUS404 v3.0](https://www.usgs.gov/data/conus404-four-kilometer-long-term-regional-hydroclimate-reanalysis-over-conterminous-united) | Water years 1980–2024 (to 30 Sep 2024) | CONUS plus edges of Canada and Mexico, 4 km | Extended yearly, not real time | Not stated; WRF driven by ERA5 | Through ERA5 only |
| [AORC v1.1](https://www.weather.gov/media/owp/operations/aorc_v1_1_methods.pdf) | 1979 to near present | CONUS and Alaska, about 800 m, hourly | Update frequency "To be determined"; a masking fault was fixed in Apr 2026 ([AWS registry](https://registry.opendata.aws/noaa-nws-aorc/)) | Yes: Stage IV, CaPA, and bias-correction with PRISM and SMN climatologies | **Not independent:** built on NARR (via NLDAS2; directly in Alaska until 2010) and PRISM |
| [CaSR v3.2](https://hpfx.collab.science.gc.ca/~scar700/rcas-casr/overview.html) (ex-RDRS) | 1968–2024 | North America, about 10 km | Public since Nov 2025, extended Jun 2026 | Not stated on the page read | Not established |
| NCEP replacement | none | — | — | — | — |

Only ERA5 is both current to within days and global with North America in it. The others either end in 2024 (CONUS404, CaSR) or are built partly from NARR (AORC).

## DIRS verdicts

- **DIRS-1:** contradicted (no external calibration service).
- **DIRS-2:** supported (CDAS2 slated for retirement, SMN network decay, the 2025 radiosonde staffing cuts, WCOSS2's coming move).
- **DIRS-3:** supported for the boundary feed and the radiosondes. Contradicted for CPC's precipitation feeds, which are all current.
- **DIRS-5:** supported for R-CDAS's boundaries and for NARR itself (no successor). Partly contradicted for the precipitation inputs (CMORPH2, CMAP) and for the dataset (ERA5 exists, though it isn't a 32 km regional reanalysis).

## Conflicts

- **WCOSS2 term.** GDIT (2020) says "a base period of eight years" plus "one two-year option" ([GDIT, 2020](https://www.gdit.com/about-gdit/press-releases/noaa-awards-general-dynamics-high-performance-computing-contract/)). GovCon Wire says "a five-year base term, three option years and a two-year transition option" ([GovCon Wire, 2020](https://www.govconwire.com/articles/general-dynamics-it-business-wins-505m-noaa-weather-supercomputer-support-idiq)). Unresolved: both total 10 years.
- **NAM end date.** Resolved: SCN 26-47 "aab" gave 14 Oct 2026, and the later "aac" (2 Oct 2026) gave 3 Nov 2026, the day NOAA says RRFS went live.
- **Date of the CDAS→CORe switch.** On or about 9 March 2026 (SCN 26-12), 18 March (PSL) and 19 March (CPC's CORe page). The SCN's date is when the files left NOMADS; the other two are the operational switch as each body reports it.
- **Size of the upper-air network.** NWS's SCN 25-36 gives a normal network of 100 sites, against news reports of 92 NWS sites. These are different scopes; this answer uses 92 for the restoration.
- **Whether every site is back.** The news says all 92 sites from 1 Nov 2026; the IGRA count says 60 of 66 continental stations, with Tucson, Phoenix and San Diego short. Unresolved; the count is the more direct evidence, but it comes from a Substack newsletter.
- **WCOSS2 term, a third version.** Washington Technology (snippet only, found by the checker) has "eight-year base period followed by a two-year transition period".

## Gaps

- **R-CDAS's boundary source after March 2026** is inferred from code, not stated. CPC holds it (Operational Monitoring Branch; Wesley Ebisuzaki); ask them.
- **PSL's usual monthly update cadence** isn't established, so whether the October–November lag is abnormal is open. PSL could say; monthly Wayback captures of its listing would show it.
- **R-CDAS's Mexican gauge source** after April 2009 is unnamed, and Mexico's 2025 and 2026 network status and enacted budgets weren't found. They are due in ASF's next audit (Cuenta Pública 2025, 2026).
- **Not read:** ERA5-Land's page; observed-precipitation use in CONUS404, CaSR and MERRA-2; GDEX d608000's update dates.
- **Not checked:** jumps in the precipitation record (needs a time series from PSL's files).

## Sources

**Operators and dataset files**
- [NCO, SCN 26-12 Updated: CDAS to CORe, 2026](https://www.weather.gov/media/notification/pdf_2026/scn26-12_Updated_CDAS_COReUpdate_aaa.pdf)
- [CPC FTP, Reanalysis-2 rotating files, listing 2026-12-02](https://ftp.cpc.ncep.noaa.gov/wd51we/reanalysis-2/6hr/rotating/)
- [NWS OSTI, Legacy Model Retirement (VLab)](https://vlab.noaa.gov/web/osti-modeling/legacy-model-retirement)
- [NCO, rcdas.v1.2.7 run.ver](https://www.nco.ncep.noaa.gov/pmb/codes/nwprod/rcdas.v1.2.7/versions/run.ver)
- [NCO, rcdas.v1.2.7 JRCDAS_PREP](https://www.nco.ncep.noaa.gov/pmb/codes/nwprod/rcdas.v1.2.7/jobs/JRCDAS_PREP)
- [CPC FTP, NARR rotating_3hour, listing 2026-12-02](https://ftp.cpc.ncep.noaa.gov/NARR/archive/rotating_3hour/)
- [PSL, NARR Dailies listing, 2026-12-02](https://downloads.psl.noaa.gov/Datasets/NARR/Dailies/monolevel/)
- [PSL, NARR Dailies listing (Wayback), 2025-02-07](https://web.archive.org/web/20250207063549/https://downloads.psl.noaa.gov/Datasets/NARR/Dailies/monolevel/)
- [PSL, R1 updates to end, 2026](https://www.psl.noaa.gov/news/2026/r1datanotice.html)
- [CPC, CORe page, 2026](https://www.cpc.ncep.noaa.gov/products/CORe/index.html)
- [NWS, PNS 25-18 radiosonde reduction, 2025](https://www.weather.gov/media/notification/pdf_2025/pns25-18_Reduction_RAOB_Launches_ABR_GJT_GRB_APX_LBF_RIW.pdf)
- [NWS, SCN 25-36 radiosonde reduction, 2025](https://www.weather.gov/media/notification/pdf_2025/scn25-36_suspension_of_raob_launches.pdf)
- [NWS, SCN 26-33 RWRMX discontinuation, 2026](https://www.weather.gov/media/notification/pdf_2026/scn26-33_RWRMX_Discontinuation.pdf)
- [NWS, SCN 26-47 NAM termination, 2026](https://www.weather.gov/media/notification/pdf_2026/SCN26-47_Updated_Retire_NAM_SREF_HREF_HiresW_NAM_MOS.aab.pdf)
- [NOAA, RRFS debut, 2026](https://www.noaa.gov/news-release/noaa-weather-modeling-hits-key-milestone-with-rapid-refresh-forecast-system-debut)
- [NOAA, WCOSS to the cloud, 2026](https://www.noaa.gov/news-release/noaas-use-of-cloud-infrastructure-grows-to-include-weather-prediction-models)
- [NCO SDM admin message, 6 May 2026 (IEM archive)](https://mesonet.agron.iastate.edu/api/1/nwstext/202605062143-KWNO-NOUS42-ADMSDM)
- [NCO SDM admin message, 26 Jun 2024 (IEM archive)](https://mesonet.agron.iastate.edu/api/1/nwstext/202406260910-KWNO-NOUS42-ADMSDM)
- [OSPO, DMSP distribution extended, 2025](https://ospo.noaa.gov/data/messages/2025/07/MSG_20250730_0015.html)
- [CPC FTP, CONUS gauge RT, listing 2026-12-02](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_CONUS/RT/)
- [CPC FTP, CMAP monthly, listing 2026-12-02](https://ftp.cpc.ncep.noaa.gov/precip/cmap/monthly/)
- [CPC FTP, CMAP pentad_rt, listing 2026-12-02](https://ftp.cpc.ncep.noaa.gov/precip/cmap/pentad_rt/)
- [CPC FTP, CMORPH V0.x Nov 2026, listing 2026-12-02](https://ftp.cpc.ncep.noaa.gov/precip/CMORPH_V0.x/RAW/8km-30min/2026/202611/)
- [PRISM, notice 27 Mar 2025](https://prism.oregonstate.edu/notices/notice_20250327.php)
- [PRISM, notice 1 Oct 2025](https://prism.oregonstate.edu/notices/notice_20251001.php)
- [ASF, Auditoría 2024-5-16B00-07-0103, 2025](https://www.asf.gob.mx/Trans/Informes/IR2024b/Documentos/Auditorias/2024_0103_a.pdf)
- [ECCC, Question Period note, 2025](https://search.open.canada.ca/qpnotes/record/ec,ECCC-QP-000010)
- [GDIT, WCOSS2 award, 2020](https://www.gdit.com/about-gdit/press-releases/noaa-awards-general-dynamics-high-performance-computing-contract/)

**Substitutes' producers**
- [ECMWF, ERA5 data documentation](https://confluence.ecmwf.int/display/CKB/ERA5%3A+data+documentation)
- [C3S, ERA6 production starts, 2026](https://climate.copernicus.eu/copernicus-climates-era6-reanalysis-production-starts)
- [NASA GMAO, MERRA-2](https://gmao.gsfc.nasa.gov/gmao-products/merra-2/)
- [NASA GMAO, MERRA-21C](https://gmao.gsfc.nasa.gov/gmao-products/merra-21c/)
- [USGS, CONUS404](https://www.usgs.gov/data/conus404-four-kilometer-long-term-regional-hydroclimate-reanalysis-over-conterminous-united)
- [NOAA OWP, AORC v1.1 methods](https://www.weather.gov/media/owp/operations/aorc_v1_1_methods.pdf)
- [AWS Registry, AORC](https://registry.opendata.aws/noaa-nws-aorc/)
- [ECCC, CaSR overview](https://hpfx.collab.science.gc.ca/~scar700/rcas-casr/overview.html)

**News and aggregators**
- [Action News 5, balloons restored, 2026](https://www.actionnews5.com/2026/11/06/nws-restores-full-weather-balloon-launches-all-92-stations/)
- [CBS Detroit, NWS ordered to resume, 2026](https://www.cbsnews.com/detroit/news/nws-ordered-resume-twice-daily-weather-balloon-launches/)
- [How the World Really Works (Substack), IGRA count, 2026](https://howtheworldreallyworks.substack.com/p/the-government-said-the-weather-balloons)
- [Expansión Política, CONAGUA 2025 proposal, 2024](https://politica.expansion.mx/mexico/2024/11/20/semarnat-tendra-recorte-presupuestal-2025)
- [GovCon Wire, GDIT WCOSS II IDIQ, 2020](https://www.govconwire.com/articles/general-dynamics-it-business-wins-505m-noaa-weather-supercomputer-support-idiq)
- [HigherGov, MDCRS IDIQ 1305M225D0021](https://www.highergov.com/idv/1305M225D0021) (aggregator)
