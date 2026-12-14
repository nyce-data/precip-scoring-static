**TerraClimate is a monthly, about-4-km grid of climate and water balance for global land. The Climatology Lab (John Abatzoglou, now at UC Merced) makes it from other gridded datasets; no station network of its own goes into it.** The current version, v1.1, was announced on the lab's page on 15 Nov 2026. Its files were rewritten on 14–15 Nov 2026 (precipitation on the 14th, the other variables on the 15th, UTC) and run from 1950 to 2025. v1.1 lays ERA5 reanalysis monthly anomalies onto CHELSA v2.1 normals and uses CRU TS only to correct vapor pressure. It is held and served only by the University of Idaho's shared NKN THREDDS server. The outside copies, Google Earth Engine (1958–2024) and Microsoft Planetary Computer (1958–2021), are v1.0, and v1.0 itself is now on an unpublished FTP server. **Overall confidence: moderate.** RRS-1 is contradicted for v1.1, and D-2, DIRS-3 and DIRS-4 are supported.

## Hosts and copies

| Host | Kind | Version and dates (precipitation) | Stores its own copy? | Run by | Current? | Tags |
|---|---|---|---|---|---|---|
| [NKN THREDDS](http://thredds.northwestknowledge.net:8080/thredds/catalog.html) (also `tds-proxy.nkn.uidaho.edu`; `www.reacchpna.org` lists identical files and timestamps, likely the same server) | Shared archive, the producer's distribution point | **v1.1**, `TerraClimate_ppt_1950.nc`–`_2025.nc`, modified 2026-11-14 | Yes, the only v1.1 copy found | University of Idaho (NKN, now RCDS) | Yes, live on 2026-12-05 | RRS-1 contradicts (v1.1); D-2 supports |
| [climate.northwestknowledge.net/TERRACLIMATE](https://climate.northwestknowledge.net/TERRACLIMATE/) (NKN download pages) | Download pages | v1.0 era | n/a | UI | **No**: connection refused and the browser couldn't open it on 2026-12-05; the last saved working copy is 2025-01-09 | D-2 supports |
| FTP server for "legacy" files | Producer's own (by request) | **v1.0** | Presumably | Not stated | Access only by contacting Abatzoglou or Hegewisch | D-2 supports (v1.0) |
| [Earth Engine IDAHO_EPSCOR/TERRACLIMATE](https://developers.google.com/earth-engine/datasets/catalog/IDAHO_EPSCOR_TERRACLIMATE) | Copy on a commercial platform | **v1.0 lineage**, 1958-01 to 2024-12 (CRU/JRA-55 method) | Yes (Earth Engine asset) | Google | No v1.1 | RRS-1 partly (v1.0 only) |
| [Planetary Computer](https://planetarycomputer.microsoft.com/dataset/terraclimate) | Copy on a commercial platform | **v1.0**, 1958-01 to 2021-12, 1/24° Zarr | Yes, Azure Blob, westeurope | Microsoft (host, processor) | No | RRS-1 partly (v1.0 only) |
| Climate Engine | View of the Earth Engine asset | v1.0 lineage | No, as far as its page says | Climate Engine | n/a | none |
| DOI [10.7923/G43J3B0R](https://api.datacite.org/dois/10.7923/G43J3B0R) | Archive record | **v1.0**, 1958–2015 | Metadata; the landing page is now UI's VERSO | UI | Frozen | none |

- **NKN is a shared archive.** Its THREDDS root also serves the USGS NW Climate Science Center, CBI, REACCH PNA, CIRC, MACA and CIRES-NCCASC catalogs. It runs THREDDS 4.6.11 (2017) ([NKN THREDDS root](http://thredds.northwestknowledge.net:8080/thredds/catalog.html); [v1.1 catalog](http://thredds.northwestknowledge.net:8080/thredds/terraclimate_catalog.html); [ppt 2025 file](http://thredds.northwestknowledge.net:8080/thredds/catalog/TERRACLIMATE_ALL/data/catalog.html?dataset=TERRACLIMATE_ALL_SCAN/data/TerraClimate_ppt_2025.nc); [tds-proxy root](https://tds-proxy.nkn.uidaho.edu/thredds/catalog.html)). High.
- **Archive of record: no source names one.** In practice it is the NKN THREDDS server for v1.1, since the producer's page, its v1.1 README and the NCAR Climate Data Guide all point there ([Climatology Lab](https://www.climatologylab.org/terraclimate.html); [NCAR CDG](https://climatedataguide.ucar.edu/climate-data/terraclimate-global-high-resolution-gridded-temperature-precipitation-and-other-water)). For v1.0 it would be the FTP server, but no address is published ([Climatology Lab](https://www.climatologylab.org/terraclimate.html)). Moderate.
- **Outside copies are v1.0 only.** Earth Engine still describes WorldClim plus CRU/JRA-55 and ends 2024-12 ([Earth Engine](https://developers.google.com/earth-engine/datasets/catalog/IDAHO_EPSCOR_TERRACLIMATE)). Planetary Computer ends 2021-12 on the 8,640-column 1/24° grid ([Planetary Computer](https://planetarycomputer.microsoft.com/dataset/terraclimate)). Licences differ by version: the Earth Engine and Planetary Computer copies are labelled CC0, while the v1.1 files carry CC BY 4.0 ([v1.1 file metadata](http://thredds.northwestknowledge.net:8080/thredds/iso/TERRACLIMATE_ALL/data/TerraClimate_ppt_2025.nc)). A producer's February 2026 request to add v1.1 scenario files to the community Earth Engine catalog is still open ([GitHub issue 417](https://github.com/samapriya/awesome-gee-community-datasets/issues/417)). No copy was found on AWS Open Data, Hugging Face, dynamical.org, PANGAEA or Copernicus, nor in a follow-up DuckDuckGo pass. That pass found three things: a "TerraClimate gridded dataset download" record on Zenodo, which is a third party's 8 KB code notebook ([Zenodo 18274044](https://zenodo.org/records/18274044)); the v1.1 code repository's `data/final` folder, which is empty ([GitHub](https://github.com/ClimatologyLab/TerraClimatev1.1/tree/main/data/final)); and the lab's Climate Toolbox. The Toolbox offers v1.1 (1950–2025, 1/30°) as an "Experimental" tool that extracts CSVs for a point or area, and doesn't say whether it keeps its own copy ([Climate Toolbox](https://climatetoolbox.org/tool/Data-Download)). The searches were not exhaustive. So **RRS-1 is contradicted for v1.1** (one copy, one site) and only partly supported for v1.0 (two stale commercial copies plus an FTP server). High for the outside copies; moderate for "only".

## DOIs and catalog records

- **DOI 10.7923/G43J3B0R is v1.0's 1958–2015 archive.** Its DataCite record gives publisher Northwest Knowledge Network, year 2017, no version and no related identifiers. It was last updated 2025-09-25, and its landing URL now goes to VERSO ([DataCite](https://api.datacite.org/dois/10.7923/G43J3B0R)). 10.1038/sdata.2017.191 is the paper's DOI ([Abatzoglou et al. 2018](https://www.nature.com/articles/sdata2017191)). High.
- **No v1.1 DOI was found.** The v1.1 file's own metadata names `10.5281/zenodo.23961197` and Zenodo as its data center. That DOI returned HTTP 404 at doi.org, DataCite and Zenodo on 2026-12-05, so it may be reserved but not yet published. The lab's page cites only the 2018 paper ([v1.1 file metadata](http://thredds.northwestknowledge.net:8080/thredds/iso/TERRACLIMATE_ALL/data/TerraClimate_ppt_2025.nc); [Climatology Lab](https://www.climatologylab.org/terraclimate.html)). **A v1.1 data paper is in review.** The lab's Climate Toolbox cites Abatzoglou, Hegewisch, Yin & Kalashnikov, "TerraClimate v1.1: An Updated High-Resolution Global Monthly Climate and Climatic Water Balance Dataset with Pseudo-Global Warming Scenarios", as "Accepted pending revision, Scientific Data" ([Climate Toolbox](https://climatetoolbox.org/tool/Data-Download)). That fits a dataset DOI reserved for the paper and not yet published, but this is my inference; no source links the two. Moderate: DataCite searches were read only in part.
- **Two catalog records end in December 2024, and both are v1.0.** One is Earth Engine's IDAHO_EPSCOR/TERRACLIMATE, 1958-01-01 to 2024-12-01, Google-hosted ([Earth Engine](https://developers.google.com/earth-engine/datasets/catalog/IDAHO_EPSCOR_TERRACLIMATE)). The other is a metadata-only Harvard Dataverse record, version 1.0, coverage 1958-01-01/2024-12-31, which holds no data files ([DataCite: 10.7910/DVN/WFX1FJ](https://api.datacite.org/dois/10.7910/DVN/WFX1FJ)). NASA CMR has no entry, and data.gov couldn't be searched ([CMR](https://cmr.earthdata.nasa.gov/search/collections.json?keyword=terraclimate)). High.

## What kind of dataset, and its inputs

TerraClimate is **a product made from other gridded datasets**. Its precipitation is interpolated from them, not measured.

| Input | Role | v1.1 | v1.0 |
|---|---|---|---|
| ERA5 (ECMWF / Copernicus) | Monthly anomalies for all primary variables | **Yes**, sole time-varying source, 1950–2025 | No |
| CHELSA v2.1 (1981–2010 normals) | High-resolution climatology | **Yes** | No |
| CRU TS 4.09 (station-based) | Bias-correction of vapor pressure only | **Yes** | No |
| CRU TS4.0 (station-based) | Temperature, vapor pressure and **precipitation** anomalies | No | **Yes**, primary |
| JRA-55 (JMA reanalysis) | Anomalies where CRU had no station; wind and radiation (with JRA-55C and ERA-Interim from March 2018) | No (discontinued) | **Yes** |
| WorldClim v2 (1970–2000) and v1.4 | Climatology | No, in the 14 Nov 2026 files | **Yes** |

Sources: v1.1 rows come from the [v1.1 file metadata](http://thredds.northwestknowledge.net:8080/thredds/iso/TERRACLIMATE_ALL/data/TerraClimate_ppt_2025.nc) (abstract), the [Climatology Lab](https://www.climatologylab.org/terraclimate.html) ("What's new in v1.1") and [make_terraclimate_obs.m](https://raw.githubusercontent.com/ClimatologyLab/TerraClimatev1.1/main/make_terraclimate_obs.m). v1.0 rows come from [Abatzoglou et al. 2018](https://www.nature.com/articles/sdata2017191) (Methods). No source gives input shares.

- **No station dataset feeds v1.1 precipitation in any source read.** CRU TS is used only for vapor pressure ([v1.1 file metadata](http://thredds.northwestknowledge.net:8080/thredds/iso/TERRACLIMATE_ALL/data/TerraClimate_ppt_2025.nc)). So v1.1 precipitation rests on ERA5 plus the CHELSA climatology. **DIRS-3 is supported**: ECMWF's ERA5 is a single time-varying feed. Moderate.
- **Conflict, resolved.** The v1.1 README (last edited April 2026) and the lab's 1 Nov 2026 page named WorldClim (v2.0, 1970–2000; README ERA5 baseline 1971–2000) ([README](https://github.com/ClimatologyLab/TerraClimatev1.1); [Wayback, 1 Nov 2026](https://web.archive.org/web/20261101/https://www.climatologylab.org/terraclimate.html)). The processing scripts were updated on 4 Nov 2026 ([commit history](https://github.com/ClimatologyLab/TerraClimatev1.1/commits/main)), and the 14 Nov 2026 files name CHELSA v2.1. I rely on the files: the WorldClim texts describe an earlier v1.1 build, which the lab had posted by February 2026 ([GitHub issue 417](https://github.com/samapriya/awesome-gee-community-datasets/issues/417)). The current page's first Methods sentence still says "WorldClim".

## Method

- **How the climatology and the changes are combined.** Both versions use climatically aided interpolation: the coarse dataset's monthly anomalies are interpolated to the fine grid and laid onto the high-resolution normals. Precipitation uses ratios. In v1.0, precipitation anomalies were multiplicative, capped at 2,000% of normal, and CRU anomalies were extended to a 0.5° buffer around land ([Abatzoglou et al. 2018](https://www.nature.com/articles/sdata2017191)). In v1.1 the script caps the ratio at 10 ([make_terraclimate_obs.m](https://raw.githubusercontent.com/ClimatologyLab/TerraClimatev1.1/main/make_terraclimate_obs.m)). High.
- **Where reanalysis fills in for stations.** In **v1.0**, CRU TS4.0 came first. JRA-55 filled months with no station within the decorrelation distance, islands and Antarctica, and Africa and South America relied on it more. Station counts (0–8) shipped as ancillary data ([Abatzoglou et al. 2018](https://www.nature.com/articles/sdata2017191)). In **v1.1** reanalysis is not a fill: ERA5 is the only time-varying source everywhere ([Climatology Lab](https://www.climatologylab.org/terraclimate.html)). High.
- **Measured and computed values.** Precipitation, temperature, vapor pressure, wind and radiation are interpolated from the inputs. Reference ET (Penman-Monteith), AET, runoff, climatic water deficit, soil moisture, SWE and PDSI are computed by a modified Thornthwaite-Mather water balance model ([Climatology Lab](https://www.climatologylab.org/terraclimate.html); [Abatzoglou et al. 2018](https://www.nature.com/articles/sdata2017191)). The lab measures nothing itself. Production is MATLAB code the lab runs ([README](https://github.com/ClimatologyLab/TerraClimatev1.1)). **DIRS-4 is partly supported**: processing is in-house, but serving depends on UI's infrastructure. Moderate.
- **Grid.** "About 4 km" is the approximation; the grid changed between versions.
  - **v1.1 is 1/30°**: 10,800 columns at 0.0333°, about 3.7 km at the equator ([v1.1 file metadata](http://thredds.northwestknowledge.net:8080/thredds/iso/TERRACLIMATE_ALL/data/TerraClimate_ppt_2025.nc); [Climatology Lab](https://www.climatologylab.org/terraclimate.html)).
  - **v1.0 is 1/24°**: 8,640 columns, the 2.5-arc-minute WorldClim grid, about 4.6 km. Earth Engine gives a 4,638 m pixel ([Abatzoglou et al. 2018](https://www.nature.com/articles/sdata2017191); [Planetary Computer](https://planetarycomputer.microsoft.com/dataset/terraclimate)).
  - The reported "1/24°" for v1.1 comes from pre-November 2026 texts: the Feb 2026 notice, the 1 Nov page and the Climate Data Guide (Dec 2025). High.
- **Start and updates.** v1.1 starts in **1950**, confirmed by the server's `TerraClimate_ppt_1950.nc`. The lab suggests skipping 1950 because of water-balance spin-up ([Wayback, 1 Nov 2026](https://web.archive.org/web/20261101/https://www.climatologylab.org/terraclimate.html)). The lab "plan[s] to update these data annually". There is no 2026 file yet. v1.0 was in fact extended roughly once a year: 2016–2017 data were first "preliminary" because CRU data were late, and the 2020 data went to both Earth Engine and THREDDS on 15 Apr 2021. From March 2018, v1.0's wind and solar radiation combined JRA-55, JRA-55C and ERA-Interim ([Climatology Lab](https://www.climatologylab.org/terraclimate.html), update log). v1.1 was made because JRA-55 was discontinued and CRU data were delayed, and the lab says not to mix v1.0 and v1.1 ([Climatology Lab](https://www.climatologylab.org/terraclimate.html)). High.
- **How the scenario files and gridMET differ.** The counterfactual and warmer-world files are derived from the v1.1 observed record using CMIP6 changes; they are not a separate observed record. The file metadata and THREDDS folders say **+2C and +3C**, while parts of the lab's page still say +4C. That conflict is unresolved, but it doesn't touch observed precipitation. The v1.1 scenarios use 19 CMIP6 models; the 2020 v1.0-era +2C/+4C files used 23 ([GitHub issue 417](https://github.com/samapriya/awesome-gee-community-datasets/issues/417); [Climatology Lab](https://www.climatologylab.org/terraclimate.html); [v1.1 file metadata](http://thredds.northwestknowledge.net:8080/thredds/iso/TERRACLIMATE_ALL/data/TerraClimate_ppt_2025.nc); [tds-proxy catalog](https://tds-proxy.nkn.uidaho.edu/thredds/catalog/TERRACLIMATE_ALL/catalog.html)). gridMET is the lab's separate daily, contiguous-US product, not part of TerraClimate.

## Organizations

| Organization | Role |
|---|---|
| Climatology Lab, UC Merced (Abatzoglou; Hegewisch as project scientist) | **Produces and processes** v1.1. Named originator and contact in the v1.1 file metadata ([metadata](http://thredds.northwestknowledge.net:8080/thredds/iso/TERRACLIMATE_ALL/data/TerraClimate_ppt_2025.nc)) |
| University of Idaho: NKN, now RCDS; VERSO | **Hosts** v1.1 (THREDDS) and the v1.0 DOI record. v1.0 was made there, when both lead authors were in UI Geography ([NKN THREDDS](http://thredds.northwestknowledge.net:8080/thredds/catalog.html); [DataCite](https://api.datacite.org/dois/10.7923/G43J3B0R); [Abatzoglou et al. 2018](https://www.nature.com/articles/sdata2017191)) |
| University of Montana (Dobrowski); USDA Forest Service Rocky Mountain Research Station (Parks) | Co-authors of v1.0 ([Abatzoglou et al. 2018](https://www.nature.com/articles/sdata2017191)) |
| Google (Earth Engine) | **Hosts and processes** a v1.0 copy. **Paid** in part: the paper's only named support is "Google Earth Engine faculty research awards" to Abatzoglou and Dobrowski ([Abatzoglou et al. 2018](https://www.nature.com/articles/sdata2017191)). "EPSCOR" appears only in the asset ID |
| Microsoft (Planetary Computer) | **Hosts and processes** a v1.0 copy ([Planetary Computer](https://planetarycomputer.microsoft.com/dataset/terraclimate)) |
| ECMWF / Copernicus (ERA5); CHELSA team (Karger et al.); CRU, Univ. of East Anglia | **Make the v1.1 inputs**, acknowledged in the file metadata ([metadata](http://thredds.northwestknowledge.net:8080/thredds/iso/TERRACLIMATE_ALL/data/TerraClimate_ppt_2025.nc)). Their own pages were not read |
| JMA (JRA-55); WorldClim | v1.0 inputs only |

No sponsor of v1.1 is named anywhere read. Funding amounts are left to later parts.

## Gaps

- **FTP server for v1.0:** the host, operator and contents are not published, and the follow-up DuckDuckGo pass found no page that names it. The lab holds them; ask Abatzoglou or Hegewisch.
- **NKN download pages:** climate.northwestknowledge.net refused connections on 2026-12-05, and Wayback's last working copy is from 2025-01-09. Whether the outage is permanent isn't stated; UI RCDS would know. data.nkn.uidaho.edu (the v1.0 catalog record) is also down.
- **v1.1 DOI:** `10.5281/zenodo.23961197` is named in the files but doesn't resolve. The v1.1 paper is "accepted pending revision" at Scientific Data, so the paper's DOI and the dataset's DOI are likely to appear when it is published. Check Zenodo and Scientific Data then. DataCite title hits beyond the first five weren't checked.
- **Input shares:** not published for either version. The v1.1 paper, once out, is the likely place for them.
- **Archive of record:** no source names one.

## Sources

**Producer and host records**
- [Climatology Lab, TerraClimate page (incl. "What's new in v1.1"), read 2026-12-03/05](https://www.climatologylab.org/terraclimate.html)
- [Climatology Lab page, Wayback copy of 2026-11-01](https://web.archive.org/web/20261101/https://www.climatologylab.org/terraclimate.html)
- [NKN THREDDS root catalog, 2026-12-05](http://thredds.northwestknowledge.net:8080/thredds/catalog.html)
- [NKN THREDDS, TERRACLIMATE v1.1 catalog](http://thredds.northwestknowledge.net:8080/thredds/terraclimate_catalog.html)
- [NKN THREDDS, TerraClimate_ppt_2025.nc](http://thredds.northwestknowledge.net:8080/thredds/catalog/TERRACLIMATE_ALL/data/catalog.html?dataset=TERRACLIMATE_ALL_SCAN/data/TerraClimate_ppt_2025.nc)
- [ISO metadata of TerraClimate_ppt_2025.nc (v1.1 file attributes)](http://thredds.northwestknowledge.net:8080/thredds/iso/TERRACLIMATE_ALL/data/TerraClimate_ppt_2025.nc)
- [NKN THREDDS via tds-proxy.nkn.uidaho.edu](https://tds-proxy.nkn.uidaho.edu/thredds/catalog.html)
- [tds-proxy TERRACLIMATE_ALL catalog](https://tds-proxy.nkn.uidaho.edu/thredds/catalog/TERRACLIMATE_ALL/catalog.html)
- [ClimatologyLab/TerraClimatev1.1 README](https://github.com/ClimatologyLab/TerraClimatev1.1)
- [ClimatologyLab/TerraClimatev1.1 commit history](https://github.com/ClimatologyLab/TerraClimatev1.1/commits/main)
- [make_terraclimate_obs.m](https://raw.githubusercontent.com/ClimatologyLab/TerraClimatev1.1/main/make_terraclimate_obs.m)
- [DataCite record 10.7923/G43J3B0R](https://api.datacite.org/dois/10.7923/G43J3B0R)
- [Climate Toolbox, Data Download (documentation: TerraClimate v1.1)](https://climatetoolbox.org/tool/Data-Download)
- [ClimatologyLab/TerraClimatev1.1, data/final folder](https://github.com/ClimatologyLab/TerraClimatev1.1/tree/main/data/final)
- [Zenodo 18274044, "TerraClimate gridded dataset download" (third-party notebook)](https://zenodo.org/records/18274044)

**Copies and catalogs**
- [Google Earth Engine catalog, IDAHO_EPSCOR/TERRACLIMATE](https://developers.google.com/earth-engine/datasets/catalog/IDAHO_EPSCOR_TERRACLIMATE)
- [Microsoft Planetary Computer, TerraClimate](https://planetarycomputer.microsoft.com/dataset/terraclimate)
- [Climate Engine, TerraClimate](https://climateengine.org/datasets/climatehydrology/terraclimate_monthly_4000/)
- [awesome-gee-community-datasets issue 417](https://github.com/samapriya/awesome-gee-community-datasets/issues/417)
- [DataCite record 10.7910/DVN/WFX1FJ (Harvard Dataverse)](https://api.datacite.org/dois/10.7910/DVN/WFX1FJ)
- [NASA CMR keyword search: terraclimate](https://cmr.earthdata.nasa.gov/search/collections.json?keyword=terraclimate)
- [NCAR Climate Data Guide: TerraClimate](https://climatedataguide.ucar.edu/climate-data/terraclimate-global-high-resolution-gridded-temperature-precipitation-and-other-water)

**Paper**
- [Abatzoglou, Dobrowski, Parks & Hegewisch, Scientific Data, 2018](https://www.nature.com/articles/sdata2017191)
