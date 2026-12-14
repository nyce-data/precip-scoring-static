**Direct answer.** Daymet adds its own screening and a time-of-observation shift to GHCN-Daily. It runs the yearly production itself, partly by hand, and uses no outside calibration service. There is no undercatch correction and no adjustment to a reference climatology, so for Daymet's own processing DIRS-1 is contradicted. Gauge calibration sits upstream with the station networks, which makes it an input (DIRS-3) matter.

The core algorithm code (C) is public but has no license. The input-processing utilities and the production parameter values are not published, which supports P-3 for rerunning the workflow. The archive copy is open, CF netCDF with a DOI, so D-4 is contradicted. It is partly FAIR only because Earthdata Cloud and OPeNDAP need a free Earthdata Login and the license is given only as NASA's data policy. No source names the computers Daymet runs on, so DIRS-4 can't be settled; nothing found points to outside processing infrastructure. **Overall confidence: moderate.**

## Processing and QC (what Daymet adds)

- **Screening (high).** A station-year is dropped if more than 180 days are missing. Values that carry GHCN-Daily quality flags are treated as missing, and duplicate stations at the same location are removed ([Thornton et al., 2021](https://www.nature.com/articles/s41597-021-00973-0)). GHCN-Daily's own checks are covered in [GHCN-D Part 1 (Overview)](dataset.html?id=ghcn-daily&part=1) and [pt2](dataset.html?id=ghcn-daily&part=2).
- **Observation time (high).** Where a station reads its gauge before noon local standard time, the whole daily total is shifted back one day.
  - Observation times come from GHCN-Daily's metadata, and all CoCoRaHS stations are shifted.
  - Canadian, Mexican and untimed US stations are not shifted, because Canadian values are already assigned to the previous day before they reach GHCN-Daily.
  - About 56% (early years) and 84% (later years) of US GHCN-Daily precipitation records are read before noon.
  - A fractional shift was tested and rejected: it cut daily MAE by about 8% and 18% but raised bias by about 76% and 24%, against about 5% and 6% for the whole-day shift.
  - Stage IV radar was used once, to check the timing, and is not an ongoing input ([Thornton et al., 2021](https://www.nature.com/articles/s41597-021-00973-0)).
- **Estimation.** Precipitation occurrence is estimated first, with a threshold parameter (POPcrit); the amount is then estimated for wet days. Station weights come from a truncated Gaussian kernel, set by GSP and a search radius sized to capture ANS stations. Estimates are cut at zero and at twice the day's highest station value, gradients are bounded, and V3's 200 mm/day cap was removed. Cross-validation is the main check, and the station inputs and cross-validation results are published each year ([ORNL DAAC xval guide](https://daac.ornl.gov/DAYMET/guides/Daymet_xval_V4R1.html)).
- **Automated or manual (high, but thin).** The paper says the workflow has "significant human interventions between steps" for QA/QC. No source lists those steps or says whether ORNL's Daymet team or the DAAC does each one. There is no Daymet-specific output flag; flagged inputs are simply dropped. This supports P-3.
- **Yearly addition and revision (high).** Each year is processed once the calendar year closes, and the guide records which GHCN-Daily version was used. Years 2020–2022 used v3.29, 2023 v3.31, 2024 v3.32 (downloaded April 11, 2025) and 2025 v3.34 (downloaded February 28, 2026). V4 R1 re-derived only 2020 and 2021, after NCEI fixed Environment Canada's ingest feed ([ORNL DAAC user guide](https://doi.org/10.3334/ORNLDAAC/2129)). For 2024, a broken feed led the team to take Canadian files directly from ECCC's Canadian Centre for Climate Services, process them "to Daymet input standards" and drop GHCN-Daily's CA0 stations; 2025 used both sources ([user guide](https://daac.ornl.gov/DAYMET/guides/Daymet_Daily_V4R1.html)). This shows the team can route around a failed upstream feed, but that ECCC step is not documented.

## Calibration (DIRS-1)

- **Daymet itself (moderate): none.** A full-text search of the paper, the submitted V4 manuscript and the V4 R1 guide finds no undercatch, wind-loss, PRISM or calibration terms. The inputs rely on GHCN-Daily's "consistent QA/QC across all input weather" stations ([submitted manuscript](https://daymet.ornl.gov/files/Thornton_Daymet_V4_submitted_2021-01-20.pdf)). Tuning ANS, GSP and POPcrit by cross-validation is method tuning, not outside calibration. This contradicts DIRS-1.
- **Undercatch, as context.** ECCC says its raw archive underestimates precipitation by more than 25% in the north and about 10–15% in the south ([ECCC adjusted daily data](https://open.canada.ca/data/en/dataset/d8616c52-a812-44ad-8754-7bcc0d8de305)). Daymet doesn't use ECCC's adjusted products, and the adjusted AHCCD updates have been paused since autumn 2017 ([ECCC](https://www.canada.ca/en/environment-climate-change/services/climate-change/canadian-centre-climate-services/display-download/technical-documentation-adjusted-climate-data.html)). Snowfall in particular is therefore uncorrected.
- **Canada (moderate).** MSC runs its own "national calibration lab for atmospheric" instruments in Richmond, BC, under ISO 9001 ([MSC](https://www.canada.ca/en/environment-climate-change/services/meteorological-service-standards/enterprise-system.html)). Volunteer observers look after manual gauges, and the manual names no calibration step ([MANCLIM](https://www.canada.ca/en/environment-climate-change/services/weather-manuals-documentation/manclim-climatological-observations/precipitation.html)). Geonor transducers that drift go back to the maker ([WMO-SPICE, 2012](https://old.wmo.int/extranet/pages/prog/www/IMOP/intercomparisons/SPICE/Docs/SPICE%20GEONOR%20Calibration%20and%20Configuration%20Recommendations%20Dec%205,%202012.pdf.pdf)).
- **Mexico (low).** No SMN/CONAGUA calibration programme was found.
  - A voluntary standard asks for a traceable calibration certificate when equipment is installed ([NMX-AA-166/1](https://www.gob.mx/cms/uploads/attachment/file/166835/nmx-aa-166-1-scfi-2013_1_.pdf)).
  - A 2021 draft requires calibration in labs approved by the Secretaría de Economía and maintenance at least every six months. For rain gauges, though, it lists only cleaning and levelling ([draft NMX-AA-166/3](https://dsiappsdev.semarnat.gob.mx/datos/portal/publicaciones/2021/proyectos/2_NMX_166.pdf)).
- **WMO.** Region IV's only Regional Instrument Centre is in Bridgetown, Barbados ([WMO](https://community.wmo.int/site/knowledge-hub/programmes-and-initiatives/instruments-and-methods-of-observation-programme-imop/regional-instrument-centres)). WMO-SPICE produced wind-adjustment functions from Canadian test sites, among others ([Smith et al., 2020](https://hess.copernicus.org/articles/24/4025/2020/hess-24-4025-2020.html)), but no source shows them applied to Daymet's inputs.
- **US.** Gauge calibration is covered in [GHCN-D Part 8 (Infrastructure)](dataset.html?id=ghcn-daily&part=8) (not searched again). These upstream calibrations bear on Daymet as inputs (DIRS-3), not as a service Daymet calls.

## Software and facilities (DIRS-4, P-3)

| Code | Owner / runner | Status |
|---|---|---|
| Core interpolation, prediction and cross-validation (C, gcc and netCDF) | Peter Thornton, ORNL; personal GitHub `thorntonpe` | Published on [GitHub](https://github.com/thorntonpe/daymet-v4-core-algorithm) and [Zenodo](https://doi.org/10.5281/zenodo.4737573), v1.0, 2021, "without license" (Zenodo lists "other-open"); "not intended to support an operational or production environment" |
| Station preparation, input processing, metadata and workflow utilities | Daymet team, ORNL | Unpublished; the README says production "requires many additional utilities" |
| Production parameter values (ANS, GSP, POPcrit, f_max) | Daymet team | Passed at run time; no values in the [paper](https://www.nature.com/articles/s41597-021-00973-0), guide or code |
| Binary-to-CF netCDF conversion and tile mosaics | ORNL DAAC | Described on the [overview page](https://daymet.ornl.gov/overview), not published |
| Horizon files (radiation only) | GRASS GIS r.horizon 7.6.1, third-party open source | Not used for precipitation |
| User tools (tutorials, batch single-pixel, OPeNDAP notebooks) | ORNL DAAC [GitHub](https://github.com/ornldaac); daymetr from bluegreen-labs ([GitHub](https://github.com/bluegreen-labs/daymetr)) | Published; not production |

- **Computers (low): not found.** No source read names the machines (ORNL ESD, CADES or other). So no step is shown to run on another organization's computers, but that is an absence, not evidence; DIRS-4 is unresolved. Distribution runs on NASA's Earthdata Cloud, which is hosting, not processing.
- **Documentation (P-3 partly supported, moderate).**
  - The 2021 paper and the published core code describe the algorithm fully enough to examine it.
  - A newcomer could not rerun production: the parameter values, the input-processing utilities and the manual QA/QC steps are missing.
  - The V4 R1 guide and daymet.ornl.gov give only an outline. The overview page still describes inputs "For Daymet version 3 processing" ([overview](https://daymet.ornl.gov/overview)).

## Formats and access routes (FAIR; D-4)

| Format and route | Rating | Tests failed | Login |
|---|---|---|---|
| netCDF-4, CF, via Earthdata Cloud (HTTPS/S3, us-west-2) | Partly FAIR | Accessible: login required; Reusable: licence given only as the EOSDIS data-use policy, no named licence | Earthdata Login |
| netCDF via NASA OPeNDAP (Hyrax) | Partly FAIR | Accessible: login required (HTTP 401 without one); ORNL DAAC staff report "performance issues with Daymet" still unresolved (Aug 2025) | Earthdata Login |
| netCDF4 via Harmony subsetting | Partly FAIR | Accessible: login required; a user's requests longer than a year failed (Aug 2025) | Earthdata Login |
| ORNL DAAC THREDDS / NCSS subsets and tiles | Non-FAIR (gone) | Accessible: shut down Aug 5, 2025; the old address returns HTTP 400, but daymet.ornl.gov still lists it | n/a |
| Single Pixel tool and API, CSV | Mostly FAIR | Interoperable: CSV with an 8-line header, not CF names; tool has its own DOI | None |
| Planetary Computer, Zarr/NetCDF, Azure westeurope | Partly FAIR | Findable: cites V4 DOI 1840, not V4 R1; data end 2020-12-30; Reusable: STAC licence "proprietary" with an EOSDIS link | None found |
| Google Earth Engine | Partly FAIR | Accessible: "please register for Earth Engine access" (free for research, education and nonprofit use; analysis platform, not open download) | Earth Engine registration |

*Sources by row:*
1. Earthdata Cloud: [CMR record](https://cmr.earthdata.nasa.gov/search/collections.umm_json?doi=10.3334/ORNLDAAC/2129), [AWS registry](https://registry.opendata.aws/nasa-daymet/), [Thornton et al., 2021](https://www.nature.com/articles/s41597-021-00973-0) (Usage Notes).
2. OPeNDAP and Harmony: the run's test request ([OPeNDAP](https://opendap.earthdata.nasa.gov/collections/C2532426483-ORNL_CLOUD/granules/Daymet_Daily_V4R1.daymet_v4_daily_na_prcp_2020.nc.dmr)) and the [Earthdata Forum](https://forum.earthdata.nasa.gov/viewtopic.php?p=23795). The Harmony login requirement is inferred from the Earthdata Login rule for downloads in the [paper's Usage Notes](https://www.nature.com/articles/s41597-021-00973-0), not tested.
3. THREDDS: [Earthdata Forum](https://forum.earthdata.nasa.gov/viewtopic.php?p=23795), [Get Data](https://daymet.ornl.gov/getdata).
4. Single Pixel: a test request ([API](https://daymet.ornl.gov/single-pixel/api/data?lat=35.9621&lon=-84.2916&vars=prcp&start=2024-01-01&end=2024-01-05)) and the [SPET guide](https://daac.ornl.gov/DAYMET/guides/Daymet_SPET.html).
5. Planetary Computer: [STAC record](https://planetarycomputer.microsoft.com/api/stac/v1/collections/daymet-daily-na) (January 2026 saved copy) and [dataset page](https://planetarycomputer.microsoft.com/dataset/daymet-daily-na).
6. Earth Engine: [catalog](https://developers.google.com/earth-engine/datasets/catalog/NASA_ORNL_DAYMET_V4) (September 2026 saved copy). Its availability field gives data to 2025-12-31, but the same page's description says "available from 1980 to 2024"; this answer relies on the availability field.

- **Formats (contradicts D-4, high).** Every format is open and current: netCDF-4 with CF, CSV and Zarr. No route needs proprietary software. The variable is `prcp` in mm/day; in Planetary Computer's metadata, `prcp` has a `long_name` but no CF `standard_name`.
  - **Calendar caveat:** each year has 365 days, so December 31 is dropped in leap years, which can trip up tools that assume a standard calendar ([overview](https://daymet.ornl.gov/overview)).
- **Licence.** The terms differ by route: "without restriction" under the EOSDIS policy (paper), "public domain" (Earth Engine) and STAC "proprietary" (Planetary Computer). They don't conflict: "proprietary" is STAC's code for a licence that isn't a standard one, and the same record links the EOSDIS policy.

## Gaps

- Computing platform, and who does each manual QA/QC step: not documented. ORNL's Daymet team holds both, and only they can confirm.
- How the 2024–2025 ECCC files were brought to Daymet's input standards: not described beyond one sentence of the guide.
- Not read:
  - Thornton et al. 1997 and 2000 (the UMT copy is request-only), which may give V1 parameter values;
  - Mekis et al. 2018, MANOBS and WMO IOM Report 131;
  - whether the draft NMX-AA-166/3 was adopted.
- Not rated: the AppEEARS route. The netCDF `Conventions` attribute was not read from an archive file.
- The token budget ended the research (the stop at 195,000 tokens came at minute 19 of 30). Each subagent had about 10 minutes, so the planned follow-up searches were cut short, mostly for Mexico and for the computing platform.

## Sources

- **ORNL / ORNL DAAC:**
  - [Daymet V4 R1 user guide (DOI)](https://doi.org/10.3334/ORNLDAAC/2129)
  - [Daymet V4 R1 user guide (HTML)](https://daac.ornl.gov/DAYMET/guides/Daymet_Daily_V4R1.html)
  - [Cross-validation V4 R1 guide](https://daac.ornl.gov/DAYMET/guides/Daymet_xval_V4R1.html)
  - [SPET guide](https://daac.ornl.gov/DAYMET/guides/Daymet_SPET.html)
  - [daymet.ornl.gov overview](https://daymet.ornl.gov/overview)
  - [Get Data](https://daymet.ornl.gov/getdata)
  - [Single Pixel API response](https://daymet.ornl.gov/single-pixel/api/data?lat=35.9621&lon=-84.2916&vars=prcp&start=2024-01-01&end=2024-01-05)
  - [ORNL DAAC GitHub](https://github.com/ornldaac)
- **Papers and code:**
  - [Thornton et al. 2021, Scientific Data](https://www.nature.com/articles/s41597-021-00973-0)
  - [Submitted V4 manuscript, 2021](https://daymet.ornl.gov/files/Thornton_Daymet_V4_submitted_2021-01-20.pdf)
  - [daymet-v4-core-algorithm, GitHub](https://github.com/thorntonpe/daymet-v4-core-algorithm)
  - [Zenodo v1.0](https://doi.org/10.5281/zenodo.4737573)
  - [interpolate2_nc.c](https://raw.githubusercontent.com/thorntonpe/daymet-v4-core-algorithm/v1.0/interpolate.d/interpolate2_nc.c)
- **NASA:**
  - [CMR collection record](https://cmr.earthdata.nasa.gov/search/collections.umm_json?doi=10.3334/ORNLDAAC/2129)
  - [Earthdata Forum THREDDS thread](https://forum.earthdata.nasa.gov/viewtopic.php?p=23795)
  - [OPeNDAP test request](https://opendap.earthdata.nasa.gov/collections/C2532426483-ORNL_CLOUD/granules/Daymet_Daily_V4R1.daymet_v4_daily_na_prcp_2020.nc.dmr)
- **Cloud copies:**
  - [AWS Open Data registry](https://registry.opendata.aws/nasa-daymet/)
  - [Planetary Computer STAC](https://planetarycomputer.microsoft.com/api/stac/v1/collections/daymet-daily-na) (read via Wayback)
  - [Planetary Computer dataset page](https://planetarycomputer.microsoft.com/dataset/daymet-daily-na)
  - [Earth Engine catalog](https://developers.google.com/earth-engine/datasets/catalog/NASA_ORNL_DAYMET_V4) (read via Wayback)
  - [daymetr](https://github.com/bluegreen-labs/daymetr)
- **Station networks and WMO:**
  - [MSC quality management system](https://www.canada.ca/en/environment-climate-change/services/meteorological-service-standards/enterprise-system.html)
  - [ECCC MANCLIM, precipitation](https://www.canada.ca/en/environment-climate-change/services/weather-manuals-documentation/manclim-climatological-observations/precipitation.html)
  - [ECCC adjusted daily data](https://open.canada.ca/data/en/dataset/d8616c52-a812-44ad-8754-7bcc0d8de305)
  - [ECCC AHCCD technical documentation](https://www.canada.ca/en/environment-climate-change/services/climate-change/canadian-centre-climate-services/display-download/technical-documentation-adjusted-climate-data.html)
  - [NMX-AA-166/1-SCFI-2013](https://www.gob.mx/cms/uploads/attachment/file/166835/nmx-aa-166-1-scfi-2013_1_.pdf)
  - [Draft NMX-AA-166/3-SCFI-2021](https://dsiappsdev.semarnat.gob.mx/datos/portal/publicaciones/2021/proyectos/2_NMX_166.pdf)
  - [SMN EMA page](https://smn.conagua.gob.mx/es/observando-el-tiempo/estaciones-meteorologicas-automaticas-ema-s)
  - [WMO Regional Instrument Centres](https://community.wmo.int/site/knowledge-hub/programmes-and-initiatives/instruments-and-methods-of-observation-programme-imop/regional-instrument-centres)
  - [WMO-SPICE Geonor recommendations, 2012](https://old.wmo.int/extranet/pages/prog/www/IMOP/intercomparisons/SPICE/Docs/SPICE%20GEONOR%20Calibration%20and%20Configuration%20Recommendations%20Dec%205,%202012.pdf.pdf)
  - [Smith et al. 2020, HESS](https://hess.copernicus.org/articles/24/4025/2020/hess-24-4025-2020.html)
