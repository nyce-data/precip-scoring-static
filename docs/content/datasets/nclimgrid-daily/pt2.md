NCEI makes nClimGrid-Daily precipitation in-house. It takes GHCN-Daily values that passed GHCN-Daily's automated QC, interpolates them with ANU's ANUSPLIN thin-plate splines, applies one extra automated step (a wet/dry mask), and scales each month to NCEI's own nClimGrid-Monthly. No outside calibration service is involved. The files are open and standard (CF netCDF-4 and plain CSV over HTTPS, THREDDS and three clouds), so **D-4 and DIRS-1 are contradicted**. **P-3 is supported**: the method is published, but the production code and processing system are not. **DIRS-4 is supported only for software**: the interpolation needs ANUSPLIN, made by another organization; no outside computers or processing centre are named. Overall confidence: moderate to high.

## Processing and QC (high)

- **Inputs.** Only GHCN-Daily values that "passed all of GHCNd's logical, serial, and spatial quality assurance checks" are used ([Durre et al., 2022](https://repository.library.noaa.gov/view/noaa/49305)). GHCN-Daily's own checks were covered in the [Part 2 run](dataset.html?id=ghcn-daily&part=2):
  - the QA suite is "fully automated" ([Durre et al., 2010](https://www.ncei.noaa.gov/pub/data/ghcn/daily/papers/durre-menne-etal2010.pdf));
  - it flags 0.24% of values, with a false-positive rate of "roughly 1%–2%";
  - failed values stay in GHCN-Daily with a QFLAG ([NCEI GHCN-Daily readme](https://www.ncei.noaa.gov/pub/data/ghcn/daily/readme.txt)), and nClimGrid-Daily leaves them out.
- **Networks and observation times.** Precipitation comes from COOP, ASOS and SNOTEL. Only reports taken at 0500–0900 local time or at midnight count, and each morning's reports are combined with the previous day's midnight reports. An NWS midnight station within 100 km and 100 m of elevation of a morning station is removed, which drops 300–400 midnight observers a day. No minimum record length is stated for daily stations; the monthly reference needs 10 years of data ([Vose et al., 2014](https://www.ncei.noaa.gov/monitoring-content/monitoring-references/docs/vose-et-al-2014.pdf)).
- **Interpolation.** Partial thin-plate smoothing splines are fitted directly to the daily square-rooted values, not to anomalies.
  - Predictors: latitude, longitude, elevation and two slope-aspect indices.
  - Knots: "the lesser of 4500 and 50% of the data points available".
  - Smoothing: set automatically by GCV.
  - The [user guide](https://ncei.noaa.gov/pub/data/daily-grids/v1-0-0/nclimgrid-daily_v1-0-0_user-guide.pdf) names the implementation as ANUSPLIN.
- **The QC step nClimGrid-Daily adds** is automated. An occurrence mask sets a value to zero where the spline-based wet probability is below 0.4 and an inverse-distance-based one is below 0.9 (Durre et al., 2022).
  - No manual review step is described anywhere.
  - The grids carry no per-point QC flags. The only quality indicator is a separate grid counting observations within 48.3 km of each point (nClimGrid-Daily-Auxiliary). Each file defines a day as the "24-hour period ending in the early morning".
  - The metadata name NCEI as producer and "Processor" for every step ([C01589](https://www.ncei.noaa.gov/metadata/geoportal/rest/metadata/item/gov.noaa.ncdc:C01589/html)).
- **Preliminary and final values.** "prelim" files have "not been scaled" to the monthly products; "scaled" files have. The current month becomes consistent about the fourth day of the next month (user guide). Whether older scaled files are revised when nClimGrid-Monthly is reprocessed was not found.

## Calibration (moderate): DIRS-1 contradicted

- **Monthly adjustment.** Each nonzero daily value is multiplied by the ratio of the nClimGrid-Monthly total to the daily sum, and the monthly precipitation inputs "were not homogeneity adjusted" (Durre et al., 2022). The reference is NCEI's own product, not an outside service.
- **Gauge undercatch or wind correction.** None is applied or mentioned in Durre et al. (2022), the user guide or Vose et al. (2014). This rests on keyword searches finding nothing, not on a statement in the documents.
- **WMO.** A WMO solid-precipitation intercomparison had a US site at Bismarck in 1988–97 ([USGS SIR 2009-5180](https://pubs.usgs.gov/sir/2009/5180/), abstract only). Nothing ties WMO intercomparisons or Regional Instrument Centres to this dataset.
- **Gauges.** Calibration and maintenance are in-house NWS and NRCS work, as the [GHCN-Daily Part 8 run](dataset.html?id=ghcn-daily&part=8) found (for example, "ASOS sensors require minimal calibration", [NWSI 30-2111](https://www.weather.gov/media/directives/030_pdfs/pd03021011curr.pdf)).
- **There is no other outside calibration.**

## Software and facilities

| Piece | Owner and operator | Published? | Bears on |
|---|---|---|---|
| Station selection, masking, scaling and file writing (the "nClimGrid-Daily processing system") | NCEI; Durre et al. (2022) credit "a former member of the team" for building it | Unpublished. The paper has no code-availability statement (its data statement covers the dataset only), and none of the 15 public GitHub repositories named nClimGrid is NCEI's code ([GitHub search](https://github.com/search?q=nclimgrid&type=repositories)). The method is only described in papers | P-3 supports |
| ANUSPLIN thin-plate splines | ANU Fenner School of Environment and Society (Hutchinson and Xu) | The [ANU page](https://fennerschool.anu.edu.au/research/products/anusplin-version-4-4) and the [4.4 guide](https://fennerschool.anu.edu.au/files/anusplin44.pdf) give no licence, fee or download; programs are "normally distributed as binary executables". A [Zenodo record](https://zenodo.org/records/21732217) created 1 Aug 2026 posts ANUSPLIN 4.4 as open access under CC-BY-4.0, as "statically linked linux executables" (no source code) | DIRS-4 supports (software); P-3 supports (no source; NCEI's version and settings unstated) |
| Underlying software (Python) | Third-party open source | The user guide calls it "underlying third-party software", with Python 2.7→3.7 as its example | Context |
| Computers | Not named in any source | The January 2024 grid file's `id` attribute is a path in a staff member's home directory (`/workspace/home2/home/…/runs/run20240404scaled/…`) ([2024 DAS](https://www.ncei.noaa.gov/thredds/dodsC/nclimgrid-daily/2024/ncdd-202401-grd-scaled.nc.das)); the October 2026 file gives only `run20261105scaled` ([2026 DAS](https://www.ncei.noaa.gov/thredds/dodsC/nclimgrid-daily/2026/ncdd-202610-grd-scaled.nc.das)) | P-3 supports (a person's workspace); DIRS-4 contradicted (no outside centre) |
| Cloud copies (AWS, Google, Azure) | Hosted by the cloud companies through NOAA's NODD program | Distribution only; no source says processing runs there | Not DIRS-4 evidence for processing |

**On "needing a licence":**
- **Older wording (low confidence):** an undated third-party Zenodo record says users "need to contact the Fenner School" to get ANUSPLIN. I saw it only as a search snippet.
- **The 2026 Zenodo record** makes 4.4 binaries freely downloadable. But ANU's own page doesn't link to the record, and it isn't shown to be an ANU channel.
- **NCEI's version is unknown:** its documents cite the 4.37 guide (2007).
- **Result:** the licence premise is unconfirmed, and possibly out of date.

## Documentation (high): P-3 partly supported

- **C01589** gives a two-sentence lineage.
- **The product page and user guide** describe the method and refer readers to Durre et al. (2022). The guide's revision history shows two internal reviews in September 2022 and no revision since. No algorithm theoretical basis document (ATBD) was found.
- **Durre et al. (2022)** gives the key settings: predictors, knots, GCV, mask thresholds and station rules. It gives no code, ANUSPLIN command files, station lists or run configuration.
- **Result:** the documents describe the method well, but a newcomer could not rerun it.

## FAIR by format and access route

| Format via route | Rating | Tests it fails |
|---|---|---|
| netCDF-4 grids via NCEI HTTPS | **FAIR** | None. DOI 10.25921/c4gt-r169 is "findable" in DataCite. Files declare CF-1.7/ACDD-1.3, `prcp` has `standard_name "precipitation_amount"` and `units "millimeter"`, and the header gives the licence ("no restrictions") and source attributes. Minor: DataCite's rights and formats fields are empty |
| netCDF grids via THREDDS (OPeNDAP, HTTP, WMS, NetCDF Subset) | **FAIR** | None; open protocols, no login ([THREDDS](https://www.ncei.noaa.gov/thredds/catalog/nclimgrid-daily/2024/catalog.html?dataset=nclimgrid-daily/2024/ncdd-202401-grd-scaled.nc)) |
| Area averages: headerless CSV via NCEI HTTPS | **Partly FAIR** | I: no header row, no standard names, units only in the user guide (31 `%8.2f` daily columns, mm). R: no licence in the file. Plain text, readable by any tool ([example file](https://www.ncei.noaa.gov/data/nclimgrid-daily/access/averages/2024/prcp-202401-ste-scaled.csv)) |
| Grids and averages on AWS (`noaa-nclimgrid-daily-pds`) | **Partly FAIR** | F: the [registry](https://registry.opendata.aws/noaa-nclimgrid/)'s Documentation link points to the monthly record C00332, not C01589. A (no account needed) and R (NODD licence, "can be used as desired") pass |
| Grids on Google Cloud (`noaa-ncei-nclimgrid-daily`) | **Partly FAIR** | F: no catalogue entry found. R: no licence stated for this copy. A passes: anonymous public listing, current to Nov 2026 |
| Grids and CSV on Azure (AI for Earth) | **Partly FAIR** | R: only "original terms" ([page](https://microsoft.github.io/AIforEarthDataSets/data/noaa-nclimgrid.html)). I: the CSV documentation link is an older nClimDiv PDF, and the path is still "beta" |

- **No proprietary software is needed** to read any of these: **D-4 contradicted** (high).
- **The licence wording differs by catalogue, unresolved:**
  - file header: "no restrictions";
  - [data.gov](https://catalog.data.gov/dataset/noaa-nclimgrid-daily-version-1-daily-gridded-temperature-and-precipitation-for-the-co-1951): CC0 1.0, with "otherRestrictions";
  - AWS: NODD terms, attribution requested;
  - DataCite: no licence recorded.

  All of them allow open use.

## Criteria summary

| Criterion | Verdict | Main evidence |
|---|---|---|
| D-4 formats obsolete or proprietary | Contradicted (high) | CF netCDF-4 and plain CSV over HTTPS, THREDDS and three clouds |
| P-3 critical knowledge undocumented | Supported (moderate) | Unpublished production code; in-house system credited to a former team member; ANUSPLIN version and settings unstated; 2024 file written from a staff home directory |
| DIRS-1 external calibration service | Contradicted (moderate) | Scaling to NCEI's own monthly product; no undercatch or WMO link; gauge calibration in-house at NWS and NRCS |
| DIRS-4 outside processing infrastructure | Supported for software only (moderate) | ANUSPLIN from ANU (now openly posted as binaries); no outside computers or processing centre named; clouds serve distribution only |

## Gaps

- **Computers:** no source names the hardware or facility. NCEI holds this; it might appear in an internal system-security or operations document, or could be asked of NCEI's user engagement contact.
- **ANUSPLIN:** the version and licence NCEI runs are not stated. ANU's Fenner School holds the terms.
- **Not read:** the cloud copies' own file headers; the AWS registry YAML, Planetary Computer and the bucket roots, which the sandbox refused.

## Sources

- [Durre et al., Daily High-Resolution Temperature and Precipitation Fields for the CONUS, JTECH 39(12), 2022 (NOAA IR copy)](https://repository.library.noaa.gov/view/noaa/49305)
- [NCEI, nClimGrid-Daily v1.0.0 User Guide, 2022](https://ncei.noaa.gov/pub/data/daily-grids/v1-0-0/nclimgrid-daily_v1-0-0_user-guide.pdf)
- [NCEI, metadata record C01589](https://www.ncei.noaa.gov/metadata/geoportal/rest/metadata/item/gov.noaa.ncdc:C01589/html)
- [NCEI, nClimGrid-Daily product page](https://www.ncei.noaa.gov/products/land-based-station/nclimgrid-daily)
- [Vose et al., Improved historical temperature and precipitation time series for U.S. climate divisions, JAMC, 2014](https://www.ncei.noaa.gov/monitoring-content/monitoring-references/docs/vose-et-al-2014.pdf)
- [Durre et al., Comprehensive automated quality assurance of daily surface observations, JAMC, 2010](https://www.ncei.noaa.gov/pub/data/ghcn/daily/papers/durre-menne-etal2010.pdf) (via the GHCN-Daily Part 2 run)
- [NCEI, GHCN-Daily readme](https://www.ncei.noaa.gov/pub/data/ghcn/daily/readme.txt) (via the GHCN-Daily Part 2 run)
- [NWS, NWSI 30-2111](https://www.weather.gov/media/directives/030_pdfs/pd03021011curr.pdf) (via the GHCN-Daily Part 8 run's answer)
- [USGS, SIR 2009-5180, Solid Precipitation Measurement Intercomparison in Bismarck, 2009](https://pubs.usgs.gov/sir/2009/5180/) (abstract only)
- [ANU Fenner School, ANUSPLIN Version 4.4 product page](https://fennerschool.anu.edu.au/research/products/anusplin-version-4-4)
- [Hutchinson and Xu, ANUSPLIN Version 4.4 User Guide, 2013](https://fennerschool.anu.edu.au/files/anusplin44.pdf)
- [Hutchinson and Xu, ANUSPLIN 4.4, Zenodo, 2026](https://zenodo.org/records/21732217)
- [chinguyen193, CHRain_v1, Zenodo](https://zenodo.org/records/17686122) (snippet only)
- [GitHub, repository search "nclimgrid"](https://github.com/search?q=nclimgrid&type=repositories)
- [NCEI THREDDS, OPeNDAP DAS for ncdd-202401-grd-scaled.nc](https://www.ncei.noaa.gov/thredds/dodsC/nclimgrid-daily/2024/ncdd-202401-grd-scaled.nc.das)
- [NCEI THREDDS, OPeNDAP DAS for ncdd-202610-grd-scaled.nc](https://www.ncei.noaa.gov/thredds/dodsC/nclimgrid-daily/2026/ncdd-202610-grd-scaled.nc.das)
- [NCEI THREDDS, catalog services for ncdd-202401-grd-scaled.nc](https://www.ncei.noaa.gov/thredds/catalog/nclimgrid-daily/2024/catalog.html?dataset=nclimgrid-daily/2024/ncdd-202401-grd-scaled.nc)
- [NCEI, area-average file prcp-202401-ste-scaled.csv](https://www.ncei.noaa.gov/data/nclimgrid-daily/access/averages/2024/prcp-202401-ste-scaled.csv)
- [DataCite, DOI 10.25921/c4gt-r169](https://api.datacite.org/dois/10.25921/c4gt-r169)
- [data.gov, NOAA nClimGrid-Daily Version 1](https://catalog.data.gov/dataset/noaa-nclimgrid-daily-version-1-daily-gridded-temperature-and-precipitation-for-the-co-1951)
- [AWS, Registry of Open Data: NOAA nClimGrid](https://registry.opendata.aws/noaa-nclimgrid/)
- [Microsoft, AI for Earth: NOAA nClimGrid](https://microsoft.github.io/AIforEarthDataSets/data/noaa-nclimgrid.html)
- [Google Cloud Storage, noaa-ncei-nclimgrid-daily listing](https://storage.googleapis.com/storage/v1/b/noaa-ncei-nclimgrid-daily/o?prefix=access/grids/2026/ncdd-202611&fields=items(name,updated,size))
