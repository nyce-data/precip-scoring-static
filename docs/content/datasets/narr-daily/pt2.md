NARR's precipitation is not a gauge product passed through: CPC's gauge and CMAP analyses are turned into latent heating that nudges a frozen 2003 version of NCEP's Eta model and its 3D-Var assimilation (EDAS). The near-real-time extension (R-CDAS) runs on NCEP's own computers under CPC, and PSL sums the eight 3-hourly accumulations into each daily value. QC happens mostly upstream and automatically, and checks of the output have been after-the-fact and manual. No outside calibration service is involved. None of the NARR, EDAS or R-CDAS code is published, and the documentation describes the method rather than how to run it. PSL's daily netCDF files are the most open route: partly FAIR, failing only on a persistent identifier. Overall confidence: **moderate**. Criteria: **D-4 contradicted** for the daily files, **P-3 supported**, **DIRS-1 contradicted**, **DIRS-4 contradicted**.

## Processing and QC

- **How precipitation enters:** NARR doesn't assimilate precipitation directly. It "derives vertical latent heating profiles from precipitation analyses", so model precipitation tracks the analyses over land. Assimilation is phased out over northern oceans ([Mesinger et al. 2006, EMC preprint](https://www.emc.ncep.noaa.gov/mmb/rreanl/narr_bams.pdf)). **High.**
- **Inputs, 1979–2002, all prepared by NCEP/CPC:**
  - CONUS: a gauge analysis on a 1/8° grid using the PRISM mountain mapper.
  - Mexico and Canada: 1° gauge analyses.
  - Oceans and land south of Mexico: CMAP's 2.5° pentad analysis, fully south of 27.5°N and tapered out by 42.5°N.

  The land analyses are 24-hour gauge analyses split into hours with weights from a 2.5° hourly gauge analysis ([EMC FAQ](https://web.archive.org/web/20201202153237/https://www.emc.ncep.noaa.gov/mmb/rreanl/faq.html); Mesinger 2006). CPC's CONUS analysis now draws on 8,000–9,000 daily reports (CPC 2021). **High.**
- **R-CDAS (near-real-time extension, planned from 1 January 2004):** the same system, minus Canadian gauge assimilation. The 8 km, 30-minute CMORPH replaces CMAP. It was "ported to the current NCEP mainframe computer system, with responsibility for its daily execution taken over by CPC" (Mesinger 2006; [CPC R-CDAS page, 2008](https://web.archive.org/web/20081015121315/http://www.cpc.ncep.noaa.gov/products/RCDAS/)). **High.**
- **QC before NARR (automated, by input providers):**
  - CPC's gauge reports pass "an automatic procedure" on NCEP's Compute Farm before analysis ([CPC 2021](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_CONUS/UPDATED/DOCU/CPC_Gauge_Ananalysis_Procedure_final_20210316.pdf)). This document describes CPC's current practice, not necessarily what was done for 1979–2002.
  - PRISM screens stations "including manual review" ([Daly et al. 2021](https://web.archive.org/web/20221024033511/https://prism.oregonstate.edu/documents/pubs/Daly2021_Challenges_Mapping_Precip_combined.pdf); [Daly et al. 2004](https://web.archive.org/web/20200927135256/https://prism.oregonstate.edu/documents/pubs/2004appclim_probabilisticSpatial_daly.pdf)).

  **Moderate.**
- **Flags:**
  - NARR's full archive keeps "input observations with quality control (QC) marks" (Mesinger 2006).
  - PSL's daily files carry only a missing-value code (9.96921e+36) ([PSL NARR page](https://psl.noaa.gov/data/gridded/data.narr.html)).
- **Output checks: manual and after the fact.**
  - A bug from moving NARR from CCS (AIX) to WCOSS (Linux) made it use NAM-predicted instead of observed precipitation over CONUS. NCEP then examined the precipitation code "line by line". Its rerun 4 (April 2009–January 2015) fixed codes and the preparation of Mexican precipitation, and PSL replaced its files around July 2015 ([NCEP, rr4.pdf at GDEX](https://osdata.gdex.ucar.edu/web/datasets/d608000/docs/rr4.pdf)).
  - PSL sets known GRIB errors to missing ([PSL dataset issues](https://psl.noaa.gov/data/narr/warning.html)).

  **High.**
- **3-hourly to daily (PSL):** each daily value is a **sum** of the eight 3-hourly accumulations (00Z–21Z). I checked one case myself: on 1 Jan 2025, at one grid point, the daily file holds 22.4496 kg/m², equal to the sum of the eight 3-hourly values ([daily subset](https://psl.noaa.gov/thredds/dodsC/Datasets/NARR/Dailies/monolevel/apcp.2025.nc.ascii?apcp%5B0:0%5D%5B60:20:260%5D%5B160:20:340%5D); [3-hourly subset](https://psl.noaa.gov/thredds/dodsC/Datasets/NARR/monolevel/apcp.2025.nc.ascii?apcp%5B0:8%5D%5B120:120%5D%5B280:280%5D)). The labels disagree, though:
  - The 2000 and 2020 files say "NARR Daily Sums", statistic "Sum" ([apcp.2000](https://psl.noaa.gov/thredds/dodsC/Datasets/NARR/Dailies/monolevel/apcp.2000.nc.das), [apcp.2020](https://psl.noaa.gov/thredds/dodsC/Datasets/NARR/Dailies/monolevel/apcp.2020.nc.das)).
  - The 2025 file says "3-hourly accumulated total precipitation", statistic "Individual Obs", with "dim_avg_n over dimension(s): time" ([apcp.2025](https://psl.noaa.gov/thredds/dodsC/Datasets/NARR/Dailies/monolevel/apcp.2025.nc.das)).
  - PSL's plotday page calls daily values "the average of the 0z-21z (3hourly) data" ([PSL plotday](https://www.psl.noaa.gov/cgi-bin/data/narr/plotday.pl)).

  **Moderate:** one day and one point checked. The 2025 metadata are wrong, which is P-3 evidence.

## Calibration (DIRS-1)

- **No outside calibration service:** none of NARR's documents names one. Calibration sits with the input networks and with CPC's own merging. **DIRS-1 contradicted (moderate).**
- **CMAP:** CMAP merges gauges "with precipitation estimates from several satellite-based algorithms (infrared and microwave)", and its inputs change over time (SSM/I from July 1987) ([CPC CMAP page](https://www.cpc.ncep.noaa.gov/products/global_precip/html/wpage.cmap.html)). CPC does this merging itself, and the satellites' own sensor calibration wasn't traced. **Moderate.**
- **Canadian and Mexican gauges:** no calibration procedure was found for either.
  - ECCC's manual covers inspection and reading "to at least the nearest 0.2 mm" ([MANCLIM](https://www.canada.ca/en/environment-climate-change/services/weather-manuals-documentation/manclim-climatological-observations/precipitation.html)).
  - Mexico's 2024 federal audit found CONAGUA's networks weren't accredited to NMX-AA-166 ([ASF 2024](https://www.asf.gob.mx/Trans/Informes/IR2024b/Documentos/Auditorias/2024_0103_a.pdf)).

  **Moderate:** this is an absence of evidence.
- **PRISM:** a station-screening and climatology method, not instrument calibration (Daly 2004, 2021).
- **US gauges:** see the [GHCN-Daily infrastructure run](dataset.html?id=ghcn-daily&part=8) (NOAA field and calibration centres, with NIST behind them). Not searched again.
- **Other observations:** NARR's documents read here name no bias correction by observation type. This was not searched separately.

## Software and facilities (DIRS-4)

- **Forecast model:** "the Eta Model and its 3D-Var Data Assimilation System (EDAS), operational in April 2003 when the NARR system was frozen" (Mesinger 2006). NCEP replaced Eta with WRF-NMM, and Eta 3DVAR with GSI, from 13 June 2006 ([NCO notice](https://www.nco.ncep.noaa.gov/pmb/changes/NAM-conversion-20060613.html)). **High.**
- **Code:** none of the NARR, EDAS or R-CDAS code was found published.
  - EMC's Workstation Eta was given only on e-mail request, with no licence stated ([EMC 2009](https://web.archive.org/web/20090102055634/http://www.emc.ncep.noaa.gov/mmb/wrkstn_eta/)).
  - An open-source Eta derived from it is posted by Brazil's CPTEC ([EGU 2011 abstract](https://meetingorganizer.copernicus.org/EGU2011/EGU2011-3753-1.pdf)). It is not NARR's frozen version.
  - NOAA-EMC/GSI is LGPL-3.0, but NARR doesn't use it ([GitHub](https://github.com/NOAA-EMC/GSI)).
  - PSL's daily-summing code is unpublished.

  So outsiders can't rebuild NARR's system from published code. **Moderate.**
- **Computers:**
  - NARR was produced on NCEP's IBM ASP in May–September 2003 (Mesinger 2006).
  - R-CDAS later moved from CCS to WCOSS (rr4.pdf).
  - NCEP's 2022 WCOSS-2 notice names CDAS but not NARR or R-CDAS ([NCO](https://www.nco.ncep.noaa.gov/pmb/changes/docs/wcoss2_transition.php)). No source names the contractor.
- **DIRS-4 contradicted (moderate):** every step found runs on NOAA's own machines (NCEP, the Compute Farm, PSL). No third-party cloud or processing centre was found. The inputs made by other agencies are not DIRS-4 evidence.

## Documentation (P-3)

- **Method only:** Mesinger 2006, EMC's pages and NCEI's DSI 6175 describe the method and how to read the GRIB files (GrADS, grib2ctl, wgrib). PSL's [format page](https://psl.noaa.gov/data/narr/format.html) explains the Lambert grid ([NCEI product page](https://www.ncei.noaa.gov/node/787)).
- **Nothing a newcomer could run:** none of these gives run instructions or code. No workshop report was found; ECMWF's 2005 slides only mention a January 2005 users' workshop ([ECMWF 2005](https://www.ecmwf.int/sites/default/files/elibrary/2005/14240-north-american-regional-reanalysis-results-obtained-and-lessons-learned.pdf)).
- **Knowledge held in people:** the WCOSS port bug and the 2025 metadata labels show knowledge that sits with staff rather than in documents.

**P-3 supported (moderate).**

## FAIR by format and route

| Holding | Format, step | Route | F | A | I | R | Rating |
|---|---|---|---|---|---|---|---|
| PSL daily files | netCDF-4, CF-1.2, `precipitation_amount`, kg/m²; **daily** | HTTPS, THREDDS, OPeNDAP, no login | catalog yes (data.gov, last updated April 30, 2023; NOAA ISO); **no DOI** | yes | yes (2025 labels wrong) | CC0 (data.gov); acknowledgement asked; history attribute | **partly FAIR** (fails PID) |
| NCEI | GRIB1, NCEP table 131; 3-hourly; ingest ended | THREDDS | C00618 / DSI 6175; **no DOI** | yes | partly (GRIB1 edition, NCEP local table) | **no licence** (disclaimer only) | **partly FAIR** (PID, licence) |
| GDEX d608000 | GRIB1; 3-hourly, to 2026-11-01 | HTTPS, Globus, THREDDS; login only for subsetting | GDEX catalog; **URL citation, no DOI** | yes | partly (GRIB1) | CC BY 4.0 | **partly FAIR** (PID) |
| READY (ARL) | ARL packed format from GRIB1; 3-hourly, 1979–2019 | anonymous FTP / HTTPS (ARL's archives are also on a public AWS S3 bucket; NARR not confirmed there) | **no PID, no catalog record found** | yes | **niche format**, documented, read by HYSPLIT/ARL routines | **no licence found** | **non-FAIR** (fails F, I, R) |

*Sources by row:*
- PSL: [apcp.2020 attributes](https://psl.noaa.gov/thredds/dodsC/Datasets/NARR/Dailies/monolevel/apcp.2020.nc.das), [data.gov](https://catalog.data.gov/dataset/ncep-north-american-regional-reanalysis-narr), [PSL ISO](https://data.noaa.gov/waf/NOAA/oar/esrl/psd/iso/xml/NCEP_North_American_Regional_Reanalysis_NARR.xml).
- NCEI: [NCEI ISO C00618](https://data.noaa.gov/waf/NOAA/NESDIS/ncei/aim/iso/xml/C00618.xml), [THREDDS](https://www.ncei.noaa.gov/thredds/catalog/model/narr.html).
- GDEX: [dataset page](https://gdex.ucar.edu/datasets/d608000/), [data access](https://gdex.ucar.edu/datasets/d608000/dataaccess/), [citation tab](https://gdex.ucar.edu/datasets/d608000/citation/).
- READY: [README](https://www.ready.noaa.gov/data/archives/narr/README.TXT), [HYSPLIT S141](https://www.ready.noaa.gov/hysplitusersguide/S141.htm).
- DOIs: [DataCite search](https://api.datacite.org/dois?query=%22North%20American%20Regional%20Reanalysis%22&page[size]=25) finds only an unofficial Harvard Dataverse DOI.

**No route needs proprietary software.** GrADS, NCL, wgrib and the netCDF libraries are free. **D-4 is contradicted** for the daily files: an open format with CF names. It gets only weak support from the 3-hourly GRIB1 (a superseded edition, still readable) and READY's niche format.

## Gaps

- **Not found:**
  - a calibration procedure for Canadian and Mexican gauges (ECCC and CONAGUA hold these, if they exist);
  - the sensor calibration behind CMAP's satellite inputs;
  - who checks R-CDAS output today;
  - whether R-CDAS runs on WCOSS-2, and the contractor (NCEP/NCO would know);
  - PSL's labels for years other than 2000, 2020 and 2025.
- **Not checked by hand:** the sum check covers one day at one point.
- **Saved but not reconciled:** I reconciled `coverage.py`'s 128 candidates myself rather than with a helper, to stay under the token ceiling. I added the relevant ones (CMAP latitudes, CMORPH, rerun 4, station counts, data.gov date). Grid and attribute numbers were set aside as not relevant.
- **Budget:** the time and token budget, not the evidence, ended the research.

## Sources

- **NCEP / EMC / NCO:**
  - [Mesinger et al., North American Regional Reanalysis (BAMS 2006, EMC preprint)](https://www.emc.ncep.noaa.gov/mmb/rreanl/narr_bams.pdf)
  - [EMC, Regional Reanalysis Questions and Answers (Wayback 2020)](https://web.archive.org/web/20201202153237/https://www.emc.ncep.noaa.gov/mmb/rreanl/faq.html)
  - [NCEP, NARR update April 2009–January 2015 (rr4.pdf, at GDEX)](https://osdata.gdex.ucar.edu/web/datasets/d608000/docs/rr4.pdf)
  - [NCO, NAM Eta to NMM conversion 2006](https://www.nco.ncep.noaa.gov/pmb/changes/NAM-conversion-20060613.html)
  - [NCO, WCOSS-2 transition notice 2022](https://www.nco.ncep.noaa.gov/pmb/changes/docs/wcoss2_transition.php)
  - [EMC, Workstation Eta homepage (Wayback 2009)](https://web.archive.org/web/20090102055634/http://www.emc.ncep.noaa.gov/mmb/wrkstn_eta/)
  - [NOAA-EMC/GSI on GitHub](https://github.com/NOAA-EMC/GSI)
- **CPC:**
  - [CPC, R-CDAS monitoring page (Wayback 2008)](https://web.archive.org/web/20081015121315/http://www.cpc.ncep.noaa.gov/products/RCDAS/)
  - [CPC, Gauge Analysis Procedure 2021](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_CONUS/UPDATED/DOCU/CPC_Gauge_Ananalysis_Procedure_final_20210316.pdf)
  - [CPC, CMAP page](https://www.cpc.ncep.noaa.gov/products/global_precip/html/wpage.cmap.html)
- **PSL:**
  - [NARR dataset page](https://psl.noaa.gov/data/gridded/data.narr.html)
  - [Dataset issues](https://psl.noaa.gov/data/narr/warning.html)
  - [Plotday page](https://www.psl.noaa.gov/cgi-bin/data/narr/plotday.pl)
  - [Format page](https://psl.noaa.gov/data/narr/format.html)
  - [apcp.2000 attributes](https://psl.noaa.gov/thredds/dodsC/Datasets/NARR/Dailies/monolevel/apcp.2000.nc.das)
  - [apcp.2020 attributes](https://psl.noaa.gov/thredds/dodsC/Datasets/NARR/Dailies/monolevel/apcp.2020.nc.das)
  - [apcp.2025 attributes](https://psl.noaa.gov/thredds/dodsC/Datasets/NARR/Dailies/monolevel/apcp.2025.nc.das)
  - [Daily 2025 subset](https://psl.noaa.gov/thredds/dodsC/Datasets/NARR/Dailies/monolevel/apcp.2025.nc.ascii?apcp%5B0:0%5D%5B60:20:260%5D%5B160:20:340%5D)
  - [3-hourly 2025 subset](https://psl.noaa.gov/thredds/dodsC/Datasets/NARR/monolevel/apcp.2025.nc.ascii?apcp%5B0:8%5D%5B120:120%5D%5B280:280%5D)
  - [PSL ISO metadata](https://data.noaa.gov/waf/NOAA/oar/esrl/psd/iso/xml/NCEP_North_American_Regional_Reanalysis_NARR.xml)
- **NCEI, catalogs and DOIs:**
  - [NCEI ISO metadata C00618](https://data.noaa.gov/waf/NOAA/NESDIS/ncei/aim/iso/xml/C00618.xml)
  - [NCEI THREDDS catalog](https://www.ncei.noaa.gov/thredds/catalog/model/narr.html)
  - [NCEI NARR product page](https://www.ncei.noaa.gov/node/787)
  - [data.gov record](https://catalog.data.gov/dataset/ncep-north-american-regional-reanalysis-narr)
  - [DataCite search](https://api.datacite.org/dois?query=%22North%20American%20Regional%20Reanalysis%22&page[size]=25)
- **GDEX:**
  - [d608000 dataset page](https://gdex.ucar.edu/datasets/d608000/)
  - [Data access](https://gdex.ucar.edu/datasets/d608000/dataaccess/)
  - [Citation tab](https://gdex.ucar.edu/datasets/d608000/citation/)
- **NOAA ARL:**
  - [READY NARR README](https://www.ready.noaa.gov/data/archives/narr/README.TXT)
  - [READY gridded data archives page](https://www.ready.noaa.gov/archives.php)
  - [HYSPLIT guide, ARL data format](https://www.ready.noaa.gov/hysplitusersguide/S141.htm)
- **PRISM, Canada, Mexico:**
  - [Daly et al. 2004](https://web.archive.org/web/20200927135256/https://prism.oregonstate.edu/documents/pubs/2004appclim_probabilisticSpatial_daly.pdf)
  - [Daly et al. 2021](https://web.archive.org/web/20221024033511/https://prism.oregonstate.edu/documents/pubs/Daly2021_Challenges_Mapping_Precip_combined.pdf)
  - [ECCC MANCLIM, precipitation](https://www.canada.ca/en/environment-climate-change/services/weather-manuals-documentation/manclim-climatological-observations/precipitation.html)
  - [ASF, CONAGUA audit 2024](https://www.asf.gob.mx/Trans/Informes/IR2024b/Documentos/Auditorias/2024_0103_a.pdf)
- **Other:**
  - [ECMWF 2005 NARR slides](https://www.ecmwf.int/sites/default/files/elibrary/2005/14240-north-american-regional-reanalysis-results-obtained-and-lessons-learned.pdf)
  - [EGU 2011, upgraded Eta (CPTEC)](https://meetingorganizer.copernicus.org/EGU2011/EGU2011-3753-1.pdf)
  - [NOAA ARL, USCRN at ARL, as cited in the earlier GHCN-Daily infrastructure Part 8 run](https://www.arl.noaa.gov/news-pubs/arl-news-stories/uscrn-at-arl/)
