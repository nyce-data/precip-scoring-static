**Direct answer.** TerraClimate v1.1's monthly precipitation is built automatically by MATLAB code. The code takes
ERA5's monthly precipitation ratios (each month divided by its normal), caps the extreme ones, interpolates them and
multiplies them onto CHELSA v2.1's 1981–2010 normals. The only checks are clamps in the code: there are no QC flags and
no documented manual review. The precipitation level is calibrated outside the lab: WSL adjusts CHELSA's normals to GPCC
gauge data and adds an undercatch correction. The code is public on GitHub, but its README calls it untested. The
outputs are open CF netCDF over THREDDS with no login, but v1.1's DOI doesn't resolve yet, and every cloud copy is
still v1.0.

**Verdicts.**

| Risk | v1.1 verdict | Confidence |
|---|---|---|
| D-4, formats obsolete or proprietary | **Contradicted** | high |
| P-3, critical knowledge undocumented | **Partly supported** | moderate |
| DIRS-1, external calibration service | **Supported as a one-time dependency** (CHELSA/GPCC); weak as an ongoing risk | moderate |
| DIRS-4, outside processing infrastructure | **Partly supported** (MATLAB licence; Copernicus Climate Data Store account) | moderate |

## Processing and QC

| Step | What happens | Who | Version |
|---|---|---|---|
| Input QC before arrival | **v1.1, ERA5:** ECMWF; ERA5 precipitation is a forecast field, with a US radar-and-gauge product used from 2009 ([ECMWF](https://confluence.ecmwf.int/spaces/CKB/pages/250030334/Essential+Climate+Variables+for+assessment+of+climate+variability+from+1979+to+present+Product+user+guide)). **v1.0, CRU TS:** UEA's CRU range-checks new station data or adds it under operator control, drops precipitation outliers above +4 SD, and builds anomalies on a 1961–1990 base that needs at least 75% of observations, with a 450 km decay distance for precipitation. It says CRU TS "is not specifically homogeneous" ([Harris et al., 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7125108/)) | ECMWF; CRU (UEA); WSL for CHELSA | v1.1 / v1.0 |
| Download | **v1.1:** Python scripts pull ERA5 one year at a time through the Copernicus Climate Data Store (CDS) API. This needs a personal CDS account, and each dataset's terms are accepted by hand; MATLAB then summarizes it ([lab's GitHub, directions.md](https://github.com/ClimatologyLab/TerraClimatev1.1/blob/main/modules/era5_downloads/directions.md)) | Climatology Lab | v1.1 |
| Combine and calculate | **v1.1:** ratio anomaly `myr./mclimo`. Infinite or missing ratios are set to 1, ratios above 10 are capped at 10 (1,000% of normal) and negatives set to 0. The normal is floored at 0.1 mm, then the ratio is interpolated with `interp2` and multiplied onto the CHELSA normal ([make_terraclimate_obs.m](https://github.com/ClimatologyLab/TerraClimatev1.1/blob/main/make_terraclimate_obs.m)). **v1.0:** multiplicative anomalies on WorldClim v2 1970–2000 normals, capped at 2,000% of normal ([Abatzoglou et al., 2018](https://www.nature.com/articles/sdata2017191)). The cap is halved in v1.1; neither source explains why. WorldClim 1.4 was used only for temperature range; the DOI record names both WorldClim versions ([DataCite](https://api.datacite.org/dois/10.7923/G43J3B0R)) | Climatology Lab, automated | both |
| Gap-filling | **v1.0 (confirmed):** CRU TS4.0 first; JRA-55 fills cells where CRU had no station within decorrelation distance, islands beyond a 0.5° buffer, and Antarctica ([Abatzoglou et al., 2018](https://www.nature.com/articles/sdata2017191)). **v1.1:** none needed, because ERA5 is complete | lab | both |
| Flags | **v1.0:** CRU station counts (0–8) were shipped as ancillary uncertainty layers, not QC flags. **v1.1:** no flag variable or station layer was found in the ppt file's attributes or the THREDDS listing | lab | both |
| Updates | **v1.0:** years released before CRU data arrived were marked "preliminary", and on 13 March 2018 solar radiation and wind were revised for inhomogeneities. **v1.1:** the lab "plan[s] to update these data annually". v1.1 rewrote 1950–2025 in Nov 2026. v1.1 was made because JRA-55 was discontinued and CRU was delayed, and the lab advises against mixing v1.0 with v1.1 ([Climatology Lab](https://www.climatologylab.org/terraclimate.html)) | lab | v1.1 |

No manual QC step, QC log or reviewer is documented for either version. Under P-3, that **supports** the risk.

## Calibration dependencies

| Dependency | What it adjusts | Who runs it | Version | DIRS-1 |
|---|---|---|---|---|
| CHELSA v2.1 normals | Set the precipitation level. "Bias correction in CHELSA V2.1 is applied exclusively to precipitation", as a ratio to GPCC gauge data at station cells, plus the Beck et al. (2020) undercatch surface in snow areas ([CHELSA](https://www.chelsa-climate.org/models/chelsa)) | WSL; GPCC (DWD) data | v1.1 | supports (static 1981–2010 grids, already downloaded) |
| WorldClim v2 normals | Thin-plate splines fitted to station data; the paper credits WorldClim for the lower error ([Abatzoglou et al., 2018](https://www.nature.com/articles/sdata2017191)) | WorldClim team | v1.0 | supports (static) |
| CRU TS 4.0 anomalies | Station-based monthly signal; no undercatch correction found in Harris et al. (2020) | CRU, UEA | v1.0 | supports (ongoing; its delays drove v1.1) |
| CRU TS 4.09 climatology | Vapor pressure only, not precipitation | CRU, UEA | v1.1 | neutral for precipitation |
| GHCN, SNOTEL, RAWS, FLUXNET, runoff | **Validation only.** v1.0 used 6,102 GHCN precipitation stations, many of them "used in both the WorldClim and CRU datasets". It also used 2,100 SNOTEL/RAWS mountain stations (median ρ 0.79 for precipitation, a dry bias of about −30% across interior mountains) and 587 streamflow stations for runoff. No v1.1 validation is published yet | GHCN etc. | v1.0 | not a dependency |

ERA5 is an input (DIRS-3), not a calibration. The CHELSA dependency is real, but it is a one-time download: an
annual update doesn't need CHELSA or GPCC again unless the normals are rebuilt. That is why DIRS-1 is only weakly
supported as an *ongoing* risk.

## Software and facilities

| Piece | Owner / operator | Status | Stance |
|---|---|---|---|
| Combining code and water balance (`make_terraclimate_obs.m`, `make_wb.m`, PET, PDSI) | Climatology Lab | **Published** on [GitHub](https://github.com/ClimatologyLab/TerraClimatev1.1) under CC BY 4.0 (a content licence, not a software licence). The README says the code "has not been tested" and was assembled "with the help of chatGPT", and the `.mat` inputs are not supplied | P-3 partly contradicts, partly supports |
| Water-balance model | lab | A modified Thornthwaite-Mather single-bucket model (Dobrowski et al. 2013). Its parameters are in the 2018 paper (e.g. soil water bounded at 10 mm, 50 mm default); v1.1 adds Wolock–McCabe runoff carryover | P-3 contradicts |
| MATLAB | MathWorks | Proprietary; the pipeline is 85.6% MATLAB | DIRS-4 supports |
| Copernicus CDS API and `cdsapi` | ECMWF, for the EU | Needs an account and terms acceptance for each yearly update | DIRS-4 supports |
| Computers | unknown | Not published. The code uses Unix paths (`/data/obs/...`), and the file history attribute reads "Created by John Abatzoglou, University of California Merced" | P-3 supports |
| Distribution (THREDDS 4.6.11 at Idaho's RCDS/NKN) | University of Idaho | Hosting, not processing | not DIRS-4 |

## Documentation for a newcomer (P-3)

- **The 2018 paper** ([Abatzoglou et al., 2018](https://www.nature.com/articles/sdata2017191)) describes the v1.0
  method fully, but has no code-availability section.
- **The [Climate Data Guide](https://climatedataguide.ucar.edu/climate-data/terraclimate-global-high-resolution-gridded-temperature-precipitation-and-other-water)**
  is v1.0 only and gives no parameters or code.
- **The lab's page** mixes v1.0 and v1.1 wording: its Methods paragraph still says WorldClim.
- **The v1.1 README contradicts its own code.** It lists "WorldClim v2.0 climatology … 1970–2000", while
  `make_terraclimate_obs.m` loads "CHELSA climatologies … for 1981-2010". The code, the v1.1 notes and the file
  metadata agree on CHELSA.
- **The v1.1 paper** is "Accepted pending revision, Scientific Data" and not yet out.

**Result:** someone with MATLAB and a CDS account could follow the steps, but couldn't reproduce the released files
with confidence. **Partly supported** (moderate).

## FAIR by format and route

| Route (format) | Version | F | A | I | R | Rating | Request needed? |
|---|---|---|---|---|---|---|---|
| NKN THREDDS (netCDF-4; OPeNDAP, HTTP, NCSS, WCS, WMS) | v1.1 | **fails:** the id `10.5281/zenodo.23961197` returns 404; no catalog record found | passes (no login) | passes: CF-1.6/ACDD-1.3, `precipitation_amount`, mm, scale 0.1 | passes: CC BY 4.0, source and history attributes | **partly FAIR** | no |
| NKN download pages (wget/HTTP links) | v1.1 | as THREDDS; climate.northwestknowledge.net refuses connections (Part 1) | partly | passes | passes | **partly FAIR** | no |
| DOI 10.7923/G43J3B0R → VERSO + NKN 78 GB zip | v1.0 (1958–2015) | passes (DataCite), but no format or rights in the record | passes (HTTPS, no login) | passes (netCDF, CF) | **fails partly:** CC BY-NC-SA shown on VERSO, but NKN's metadata says that licence covers the metadata and the data are CC0 | **partly FAIR** | no |
| FTP server (netCDF) | v1.0 legacy | fails (address unpublished) | fails (by request) | passes | unknown | **non-FAIR** | **yes:** Abatzoglou or Hegewisch |
| Google Earth Engine (`IDAHO_EPSCOR/TERRACLIMATE`) | v1.0, 1958–2024 | passes (catalog) | **fails:** needs a Google account | partly: Google's proprietary platform; export possible | CC0, but no version label | **partly FAIR** | no |
| Planetary Computer (Zarr on Azure) | v1.0, 1958–2021 | passes (STAC) | passes: anyone can get a token without registering; a 24-hour lifetime is announced as "upcoming" ([docs](https://planetarycomputer.microsoft.com/docs/concepts/sas/)) | passes (Zarr) | CC0, no version label | **partly FAIR** (nearly FAIR) | no |

The v1.0 routes are on the 1/24° grid, and v1.1 is on 1/30°. THREDDS 4.6.11 is a 2017 build, which is old server
software, not an old format.

**D-4 is contradicted** for every data format. The only proprietary needs are MATLAB for processing (DIRS-4, not
D-4) and Google's platform for the Earth Engine copy. That copy is an access route, and open copies of the same data
exist.

## Gaps

- **v1.1 DOI:** returns 404. The lab holds it; it will likely appear when the v1.1 paper is published.
- **Computers:** not published; ask the lab.
- **Whether GitHub matches the released files:** unknown, because the code is said to be untested. Running it needs
  inputs that aren't supplied.
- **CHELSA V2.1's technical PDF:** not opened.
- **ERA5's gauge use outside the US:** not settled.
- **Time budget:** research ended with the 30-minute budget, not because the evidence ran out. No host was refused.

## Sources

- [Climatology Lab, TerraClimate page and v1.1 notes, 2026](https://www.climatologylab.org/terraclimate.html)
- [Abatzoglou et al., TerraClimate, Scientific Data, 2018](https://www.nature.com/articles/sdata2017191)
- [Climatology Lab, TerraClimate v1.1 code repository (README), 2026](https://github.com/ClimatologyLab/TerraClimatev1.1)
- [Climatology Lab, make_terraclimate_obs.m, 2026](https://github.com/ClimatologyLab/TerraClimatev1.1/blob/main/make_terraclimate_obs.m)
- [Climatology Lab, ERA5 download directions, 2026](https://github.com/ClimatologyLab/TerraClimatev1.1/blob/main/modules/era5_downloads/directions.md)
- [Climatology Lab, LICENSE.md, 2026](https://github.com/ClimatologyLab/TerraClimatev1.1/blob/main/LICENSE.md)
- [NKN THREDDS, TerraClimate_ppt_2025.nc attributes (DAS), 2026](https://thredds.northwestknowledge.net/thredds/dodsC/TERRACLIMATE_ALL/data/TerraClimate_ppt_2025.nc.das)
- [NKN THREDDS, TERRACLIMATE_ALL catalog, 2026](https://thredds.northwestknowledge.net/thredds/catalog/TERRACLIMATE_ALL/data/catalog.xml)
- [CHELSA, CHELSA V2.1 model page](https://www.chelsa-climate.org/models/chelsa)
- [Harris et al., CRU TS version 4, Scientific Data, 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7125108/)
- [ECMWF, ECV product user guide (ERA5 precipitation)](https://confluence.ecmwf.int/spaces/CKB/pages/250030334/Essential+Climate+Variables+for+assessment+of+climate+variability+from+1979+to+present+Product+user+guide)
- [NCAR, Climate Data Guide: TerraClimate](https://climatedataguide.ucar.edu/climate-data/terraclimate-global-high-resolution-gridded-temperature-precipitation-and-other-water)
- [DataCite, 10.7923/G43J3B0R](https://api.datacite.org/dois/10.7923/G43J3B0R)
- [University of Idaho VERSO, v1.0 dataset record](https://verso.uidaho.edu/esploro/outputs/dataset/Monthly-climate-and-climatic-water-balance/996774848401851?institution=01ALLIANCE_UID)
- [NKN, v1.0 folder listing](https://www.northwestknowledge.net/data/5956e20ceb1bc6513f464d11/) and [metadata.xml](https://www.northwestknowledge.net/data/5956e20ceb1bc6513f464d11/metadata.xml)
- [Google, Earth Engine catalog: TerraClimate](https://developers.google.com/earth-engine/datasets/catalog/IDAHO_EPSCOR_TERRACLIMATE)
- [Microsoft, Planetary Computer STAC collection](https://planetarycomputer.microsoft.com/api/stac/v1/collections/terraclimate) and [token docs](https://planetarycomputer.microsoft.com/docs/concepts/sas/)
