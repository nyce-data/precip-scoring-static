**Stage IV is made in two NWS stages, and both are well described but cannot be rerun from the documentation.** The 12 CONUS RFCs (plus Alaska and Puerto Rico) make and partly hand-check regional radar-gauge analyses in AWIPS. EMC's pcpanl program mosaics them hourly on NCEP's WCOSS without manual QC. Hourly inputs get little or no manual QC, and the western RFCs' hourlies least of all. No source ties the dataset to an outside calibration service. The radars are calibrated by their own engineering process under the NWS-led Radar Operations Center, and Mountain Mapper uses fixed PRISM normals. The code is more open than expected: EMC's mosaic source is on NCO's public code index (no licence stated), and AWIPS, which contains MPE, is public under FOIA and MIT-licensed in Unidata's release. GDEX is the only fully FAIR route; NWPS's pre-2017 XMRG and the HRAP grid are the format weak points. Overall confidence: **moderate**.

## Processing and QC, step by step

| Step | Who | Automated or manual | Flags and missing values |
|---|---|---|---|
| 1. Gauge data screened | HADS (NWS), then RFC database | Automated gross-error, range and climatological checks; reports can go to a "Rejected Data" table ([OWP, Kondragunta & Shrestha 2006](https://www.weather.gov/media/owp/oh/hrl/docs/AMS_06_Rev.pdf)) | SHEF quality qualifiers; rejected reports kept apart |
| 2. Radar estimates | WSR-88D product generator; WFOs support ground-data QC ([NWSI 10-911](https://www.weather.gov/media/directives/010_pdfs/pd01009011curr.pdf)) | Automated | Not read in detail (gap) |
| 3. RFC hourly analysis (MPE; P3 at ABRFC; MRMS-based at LMRFC/SERFC) | RFC HAS forecasters ([LMRFC 2018](https://www.weather.gov/media/lmrfc/tech/2018_Analysis_QPE_Techniques.pdf)) | MPE runs spatial-consistency and multisensor gauge checks; flagged gauges are only coloured, and the forecaster deletes them, adds pseudo-gauges, masks radar areas or edits biases by hand ([OWP MPE workshop 2005](https://www.weather.gov/media/owp/oh/hrl/docs/MPE_workshop_NWSTC_lecture2_121305.pdf)). ABRFC wrote its own software, "beginning with P1 in 1996 leading up to its current version P3", with "extensive quality control" ([ABRFC](https://www.weather.gov/abrfc/pcpn_methods)) | LMRFC logs each suspect gauge with an error flag and a treatment flag, reviewed for each 12Z–12Z day ([LOUZIE, LMRFC](https://www.weather.gov/media/lmrfc/tech/2007_louzie.pdf)) |
| 4. RFC 6-hourly analysis (Mountain Mapper/DailyQC with PRISM in the West) | Same HAS forecasters | Manually QC'd; arrives by about 21Z (automated versions by 15Z) ([EMC Q&A](https://www.emc.ncep.noaa.gov/mmb/SREF/pcpanl/QandA/)) | — |
| 5. EMC mosaic (pcpanl) | EMC code run by NCO | Fully automated, at about :33 past each hour; hourlies are remade for 23 hours and again at 1/3/5/7 days ([EMC Stage IV page, 2021 copy](https://web.archive.org/web/20210421062731/https://www.emc.ncep.noaa.gov/mmb/ylin/pcpanl/stage4/)) | Each point takes its own RFC's value. Since 6 Jan 2016 a late or missing RFC is **not** filled from neighbours, and points outside RFC domains are missing (except the Gulf and Atlantic). Missing areas use the GRIB bitmap ([EOL readme](https://data.eol.ucar.edu/zinc/file/download/421915BF/katz_stage4_readme.txt)) |
| 6. 24-hour total | EMC code | Sum of the four 6-hourly Stage IV for 12Z–12Z, remade at 1/3/5/7 days ([EMC 2021](https://web.archive.org/web/20210421062731/https://www.emc.ncep.noaa.gov/mmb/ylin/pcpanl/stage4/); [Nelson et al. 2016](https://doi.org/10.1175/WAF-D-14-00112.1)) | Missing wherever a 6-hourly is missing |
| 7. Problem log | EMC staff | Manual, a text log of problem hours ([EMC problems.log, 2021 copy](https://web.archive.org/web/20210411081239/https://www.emc.ncep.noaa.gov/mmb/SREF/pcpanl/stage4/problems.log)) | Lists missing RFC hours, including gaps "due to AWIPS-2 installation" at MBRFC (2013) and an "AWIPS build at APRFC" (Apr 2018) |

- **Which hourlies get no manual check (high for the fact, moderate for today):**
  - "The hourly RMPAs that NCEP receives are not manually quality controlled"; the 6-hourlies are.
  - NWRFC sends only 6-hourlies.
  - Hourly data from CNRFC, CBRFC and NWRFC "should be used with caution", because the gauge-only algorithm lacks "enough nonautomated quality control" ([Nelson et al. 2016](https://doi.org/10.1175/WAF-D-14-00112.1)).
  - EMC has dropped CNRFC and NWRFC from hourly Stage IV since 2016. Since Dec 2017 MRMS splits their 6-hourlies into hours, and a missing MRMS hour leaves "no data fill in the NWRFC/CNRFC area" ([EMC problems.log](https://web.archive.org/web/20210411081239/https://www.emc.ncep.noaa.gov/mmb/SREF/pcpanl/stage4/problems.log)).
  - In 2005 each RFC sent 4–6 bundles a day mixing QC'd and "automated (no QC)" hours ([Lin and Mitchell 2005](https://ams.confex.com/ams/Annual2005/techprogram/paper_83847.htm)).
- **Conflict, stated and resolved by date:** the undated [EMC Q&A](https://www.emc.ncep.noaa.gov/mmb/SREF/pcpanl/QandA/) says a missing RFC's area takes the average of its neighbours. [EMC's Stage IV page](https://web.archive.org/web/20230208105210/https://www.emc.ncep.noaa.gov/mmb/SREF/pcpanl/stage4/) says that ended on 6 Jan 2016. The dated change is relied on.
- **Rerun windows, two more differences stated:**
  - **The 6-hourly is remade for:**
    - 42 hours on EMC's Stage IV page (2021 and 2023 copies);
    - 47 hours in the undated [Q&A](https://www.emc.ncep.noaa.gov/mmb/SREF/pcpanl/QandA/).
  - **The job runs at:**
    - ":33" on EMC's page;
    - "approximately 35 minutes" past the hour in the Q&A and in [Lin and Mitchell 2005](https://ams.confex.com/ams/Annual2005/techprogram/paper_83847.htm).
  - The dated EMC page is relied on for both. The Q&A adds that since 14 Apr 2015 the program looks back 7 days.
  - Since 2 May 2017, Alaska and Puerto Rico are mosaicked too, with a final rerun 7 days later ([EMC Q&A](https://www.emc.ncep.noaa.gov/mmb/SREF/pcpanl/QandA/)).
  - Since 2 May 2017, the current day's 24-hour total is made hourly from 12:33Z to 23:33Z ([EMC 2021](https://web.archive.org/web/20210421062731/https://www.emc.ncep.noaa.gov/mmb/ylin/pcpanl/stage4/)).
- **Borders:** mosaicking RFCs with different methods causes breaks at RFC borders, such as a "rectangular" one between MBRFC and NWRFC ([Nelson et al. 2016](https://doi.org/10.1175/WAF-D-14-00112.1)).
- **Gauges in snow:** EOL warns that eastern RFC gauges often report zero or near-zero liquid in snow ([EOL Stage IV readme](https://data.eol.ucar.edu/zinc/file/download/4219669E/katz_stageIV_readme.txt)).

## Calibration (DIRS-1)

| Dependency | Who runs it | Outside service? |
|---|---|---|
| WSR-88D calibration | The radars' "internal engineering ZDR calibration process", with "no single 'knob' for a technician". ROC electronics technicians and site technicians fix biases, and ROC's hotline advises the sites ([Cunningham et al., ROC](https://www.roc.noaa.gov/public-documents/operations-branch/JCunningham_36thRadarConf_9B5.pdf), read via Wayback). "ZDR is calibrated when system as a whole is calibrated" ([Lee et al., ROC 2014](https://www.weather.gov/media/roc/Papers/Session_12_R_Lee_P4.pdf)) | No: ROC is the NWS/FAA/DoD radars' own support centre |
| Gauge networks | NWS maintains all ASOS units under a tri-agency agreement; COOP is run by NWS staff with volunteer observers ([earlier run 2026-11-18_noaa-rain-gauge-threats](https://www.weather.gov/asos/faq.html)) | No outside calibration service found there either |
| PRISM climatology (Mountain Mapper) | Mountain Mapper multiplies gauge percent-of-normal by the "PRISM normal grid" ([CNRFC](https://www.cnrfc.noaa.gov/products/rfcprismuse.pdf)). The grids are "made entirely by the PRISM Group at Oregon State University" ([earlier run 2026-12-02_prism-qc-formats-pt2](https://prism.oregonstate.edu/documents/PRISM_history.pdf)) | A fixed university input, not a live calibration service; the version the RFCs use was not found |

**Stance:** DIRS-1 is **contradicted** (moderate confidence). The one outside body is Oregon State's PRISM Group, which supplies a static climatology rather than calibration.

## Software and facilities (DIRS-4)

| Piece | Owner, operator | Runs on | Code |
|---|---|---|---|
| RFC MPE/DailyQC/Mountain Mapper | NWS OWP and RFCs, inside AWIPS | RFC AWIPS servers | AWIPS is public: "the AWIPS II source code and binaries (RPMs) are freely available to the public" ([NWS](https://www.weather.gov/cp/DownloadAWIPS)), though "some of this software is proprietary". Unidata's release is MIT-licensed ([Unidata](https://www.unidata.ucar.edu/software/awips/licensing)) and includes an MPE package ([GitHub, Unidata/awips2](https://github.com/Unidata/awips2/tree/unidata_23.4.3/edexOsgi/com.raytheon.uf.common.mpe)). Whether the full field generator and editor are in it was not checked |
| AWIPS operations and maintenance | Raytheon, under a $269 million contract (2017) ([Raytheon/PR Newswire](https://prnewswire.com/news-releases/raytheon-to-support-noaas-weather-forecasting-toolkit-critical-to-hurricane-watches-and-warnings-300520518.html)) | — | — |
| ABRFC P1/P3 | ABRFC's own software ([ABRFC](https://www.weather.gov/abrfc/pcpn_methods)) | ABRFC | Not published |
| EMC mosaic (pcpanl, st4_mosaic) | Developed by EMC; run by NCO on WCOSS ([PcpAnl v4.0.1 release notes](https://vlab.noaa.gov/documents/portlet_file_entry/715073/PublicReleaseNotes_RTMA_URMAv2.8_PCPANLv4.0.pdf/bc0cb020-c73a-0c72-4d84-9579c469aba6?download=true); [NCO prod00.def](https://www.nco.ncep.noaa.gov/pmb/codes/nwprod/pcpanl.v4.1.4/ecf/prod00.def)) | WCOSS (NWS's operational supercomputer) | **Published** on NCO's index as `pcpanl.v4.1.4/` ([NCO](https://www.nco.ncep.noaa.gov/pmb/codes/nwprod/)), with source folders such as `st4_mosaic.fd/` ([NCO sorc/](https://www.nco.ncep.noaa.gov/pmb/codes/nwprod/pcpanl.v4.1.4/sorc/)). It is not on GitHub, and no LICENSE or README is in the top-level or `sorc/` listings ([NCO](https://www.nco.ncep.noaa.gov/pmb/codes/nwprod/pcpanl.v4.1.4/)) |
| Mountain Mapper method, MPE algorithms | OWP | — | Also described in papers and slides |

**Stance:** DIRS-4 is **partly supported** (moderate). Every stage runs on NWS systems (AWIPS at the RFCs, WCOSS at NCEP). But AWIPS is maintained under a contract and WCOSS is a contracted system, and AWIPS builds at RFCs have caused data gaps.

## Documentation (P-3)

- **The documents describe the method; none tells a newcomer how to run it.**
  - EMC's Stage IV page calls itself a "non-operational web page" and is now 403 even in a browser.
  - The Q&A is undated and partly superseded.
  - [Lin and Mitchell (2005)](https://ams.confex.com/ams/Annual2005/techprogram/paper_83847.htm) and [Nelson et al. (2016)](https://doi.org/10.1175/WAF-D-14-00112.1) are papers, not run guides.
- **The archive readmes are out of date.**
  - One EOL readme describes the 1990s prototype: a 1160×880 grid, decoders on a dead ftp site, and "something like 1/4 time of one person" on maintenance ([EOL](https://data.eol.ucar.edu/zinc/file/download/421915BF/katz_stage4_readme.txt)).
  - The other gives 1121×881 HRAP and mm ([EOL](https://data.eol.ucar.edu/zinc/file/download/4219669E/katz_stageIV_readme.txt)). The link EOL itself gives for it is a 404.
- **The RFC procedures are only partly written down.**
  - [NWSI 10-911](https://www.weather.gov/media/directives/010_pdfs/pd01009011curr.pdf) only says that RFCs form the mosaic and archive QPE (ASCII, xmrg or GRIB).
  - The current [NWSI 10-930](https://www.weather.gov/media/directives/010_pdfs/pd01009030curr.pdf) has nothing on QPE.
  - Procedures were found only for LMRFC, ABRFC and CNRFC.
- **Stance:** P-3 is **supported** (moderate). The code exists, but the operating knowledge sits with the RFC HAS forecasters and EMC staff.

## FAIR rating by route and format (D-4)

| Route, format | F | A | I | R | Rating | Tests failed |
|---|---|---|---|---|---|---|
| GDEX d507005, GRIB1 (to Jul 2020) / GRIB2; HTTPS, Globus | DOI 10.5065/D69Z93M3, DataCite record ([GDEX](https://gdex.ucar.edu/datasets/d507005/); [DataCite](https://api.datacite.org/dois/10.5065/D69Z93M3)) | Yes (HTTPS) | GRIB is open (wgrib2, eccodes); metadata lists only "WMO GRIB1" | CC BY 4.0 | **FAIR** (minor metadata error) | — |
| EOL 21.093 | DOI 10.5065/D6PG1QDD | No: "Ordering from this site is not currently available" ([EOL](https://data.eol.ucar.edu/dataset/21.093)) | GRIB | No licence found | **Partly FAIR** | A, R |
| NOMADS pcpanl (rolling recent days) | No DOI ([NOMADS](https://nomads.ncep.noaa.gov/pub/data/nccf/com/pcpanl/prod/)) | Yes | GRIB2 | No licence | **Partly FAIR** | F, R |
| NWPS GRIB tar; NetCDF, GeoTIFF | No DOI | Yes ([NWPS](https://water.noaa.gov/about/precipitation-data-access)) | GRIB, NetCDF and GeoTIFF are open | No licence | **Partly FAIR** | F, R |
| NWPS XMRG (before 22 Mar 2017) | No DOI | Yes | XMRG is "a binary file format used within the National Weather Service" ([OWP](https://www.weather.gov/owp/oh_hrl_distmodel_hrap)); OWP gives C converters, but no byte layout was found | No licence | **Non-FAIR** | F, I, R |
| USGS Zarr (STAC) | STAC and catalog record, no DOI found | Free over S3 | Zarr with added lat/lon ([USGS](https://water.usgs.gov/catalog/datasets/8e72f0f7-f97c-4b39-8bcf-3a7ff1d772a8)) | "Unlicense" ([STAC](https://api.water.usgs.gov/gdp/pygeoapi/stac/stac-collection/stageiv_combined)) | **Partly FAIR** | F (no DOI) |

- **HRAP:**
  - The grid is publicly defined: [ON388 grid 240](https://www.nco.ncep.noaa.gov/pmb/docs/on388/tableb.html), 1121×881, 4.7625 km, polar stereographic on a 6371.2 km sphere ([OWP](https://www.weather.gov/owp/oh_hrl_distmodel_hrap)).
  - Older documents give 1160×880, and OWP notes Arc/Info needs a workaround for the sphere radius.
  - The pole point differs by grid: (401, 1601) for grid 240 in ON388, against (441, 1601) for the older 1160×880 grid in EOL's prototype readme. A user who takes the readme's numbers for current files would put the data in the wrong place.
  - So GRIB files read with the GRIB grid section are fine, but XMRG and hand-built grids are easy to misplace. No user report of a misread Stage IV file was found (low confidence for the risk).
- **Stance:** D-4 is **contradicted** for GRIB, NetCDF, GeoTIFF and Zarr (high), and **supported** only for pre-2017 XMRG. No route needs proprietary software.

## Material gaps

- **EMC's live pages:** the pcpanl pages are 403, so any change after Feb 2023 is unseen. EMC (`emc.external.helpdesk@noaa.gov`) holds it.
- **Not read:**
  - the current GRIB2 missing-value coding (open a file with wgrib2);
  - Mountain Mapper's own QC;
  - SERFC and LMRFC's MRMS QC;
  - WSR-88D reflectivity (as against ZDR) calibration;
  - the PRISM version the RFCs use;
  - whether Unidata's AWIPS holds the full MPE;
  - the AWIPS contractor after 2017 (a snippet says DOCEA133W17CQ0082 was extended to 08/31/27).

## Sources

- **EMC/NCO:**
  - [EMC, National Stage IV QPE Product (Wayback 2021)](https://web.archive.org/web/20210421062731/https://www.emc.ncep.noaa.gov/mmb/ylin/pcpanl/stage4/)
  - [EMC, Stage IV page (Wayback 2023)](https://web.archive.org/web/20230208105210/https://www.emc.ncep.noaa.gov/mmb/SREF/pcpanl/stage4/)
  - [EMC, problems.log (Wayback 2021)](https://web.archive.org/web/20210411081239/https://www.emc.ncep.noaa.gov/mmb/SREF/pcpanl/stage4/problems.log)
  - [EMC, Stage II/IV Q&A](https://www.emc.ncep.noaa.gov/mmb/SREF/pcpanl/QandA/)
  - [NCO, nwprod code index](https://www.nco.ncep.noaa.gov/pmb/codes/nwprod/)
  - [NCO, pcpanl.v4.1.4](https://www.nco.ncep.noaa.gov/pmb/codes/nwprod/pcpanl.v4.1.4/)
  - [NCO, pcpanl sorc/](https://www.nco.ncep.noaa.gov/pmb/codes/nwprod/pcpanl.v4.1.4/sorc/)
  - [NCO, prod00.def](https://www.nco.ncep.noaa.gov/pmb/codes/nwprod/pcpanl.v4.1.4/ecf/prod00.def)
  - [EMC, PcpAnl v4.0.1 release notes, 2020](https://vlab.noaa.gov/documents/portlet_file_entry/715073/PublicReleaseNotes_RTMA_URMAv2.8_PCPANLv4.0.pdf/bc0cb020-c73a-0c72-4d84-9579c469aba6?download=true)
  - [NCEP, ON388 Table B](https://www.nco.ncep.noaa.gov/pmb/docs/on388/tableb.html)
  - [NOMADS, pcpanl/prod](https://nomads.ncep.noaa.gov/pub/data/nccf/com/pcpanl/prod/)
- **NWS, OWP, RFCs:**
  - [NWSI 10-911](https://www.weather.gov/media/directives/010_pdfs/pd01009011curr.pdf)
  - [NWSI 10-930](https://www.weather.gov/media/directives/010_pdfs/pd01009030curr.pdf)
  - [OWP, MPE workshop lecture 2, 2005](https://www.weather.gov/media/owp/oh/hrl/docs/MPE_workshop_NWSTC_lecture2_121305.pdf)
  - [OWP, gauge QC tools, 2006](https://www.weather.gov/media/owp/oh/hrl/docs/AMS_06_Rev.pdf)
  - [OWP, XMRG/HRAP page](https://www.weather.gov/owp/oh_hrl_distmodel_hrap)
  - [LMRFC, 2018 QPE techniques](https://www.weather.gov/media/lmrfc/tech/2018_Analysis_QPE_Techniques.pdf)
  - [LMRFC, LOUZIE](https://www.weather.gov/media/lmrfc/tech/2007_louzie.pdf)
  - [ABRFC, precipitation methodology](https://www.weather.gov/abrfc/pcpn_methods)
  - [CNRFC, RFC use of PRISM](https://www.cnrfc.noaa.gov/products/rfcprismuse.pdf)
  - [NWS, Download AWIPS](https://www.weather.gov/cp/DownloadAWIPS)
  - [NWPS, precipitation data access](https://water.noaa.gov/about/precipitation-data-access)
- **ROC:**
  - [Cunningham et al., ZDR calibration](https://www.roc.noaa.gov/public-documents/operations-branch/JCunningham_36thRadarConf_9B5.pdf) (read via Wayback)
  - [Lee et al., ROC 2014](https://www.weather.gov/media/roc/Papers/Session_12_R_Lee_P4.pdf)
- **Archives:**
  - [GDEX d507005](https://gdex.ucar.edu/datasets/d507005/)
  - [DataCite 10.5065/D69Z93M3](https://api.datacite.org/dois/10.5065/D69Z93M3)
  - [EOL 21.093](https://data.eol.ucar.edu/dataset/21.093)
  - [EOL, Stage IV data readme (prototype)](https://data.eol.ucar.edu/zinc/file/download/421915BF/katz_stage4_readme.txt)
  - [EOL, Stage IV readme](https://data.eol.ucar.edu/zinc/file/download/4219669E/katz_stageIV_readme.txt)
  - [USGS, Stage IV catalog](https://water.usgs.gov/catalog/datasets/8e72f0f7-f97c-4b39-8bcf-3a7ff1d772a8)
  - [USGS, STAC stageiv_combined](https://api.water.usgs.gov/gdp/pygeoapi/stac/stac-collection/stageiv_combined)
- **Software:**
  - [Unidata, AWIPS licensing](https://www.unidata.ucar.edu/software/awips/licensing)
  - [GitHub, Unidata/awips2 MPE package](https://github.com/Unidata/awips2/tree/unidata_23.4.3/edexOsgi/com.raytheon.uf.common.mpe)
  - [Raytheon/PR Newswire, AWIPS contract, 2017](https://prnewswire.com/news-releases/raytheon-to-support-noaas-weather-forecasting-toolkit-critical-to-hurricane-watches-and-warnings-300520518.html)
- **Papers:**
  - [Nelson et al. 2016, Weather and Forecasting](https://doi.org/10.1175/WAF-D-14-00112.1)
  - [Lin and Mitchell 2005, AMS](https://ams.confex.com/ams/Annual2005/techprogram/paper_83847.htm)
- **Earlier runs, cited for their sources:**
  - [NWS, ASOS FAQ (via 2026-11-18_noaa-rain-gauge-threats)](https://www.weather.gov/asos/faq.html)
  - [PRISM Group, PRISM history (via 2026-12-02_prism-qc-formats-pt2)](https://prism.oregonstate.edu/documents/PRISM_history.pdf)
