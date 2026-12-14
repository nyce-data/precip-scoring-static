nClimGrid-Daily is NOAA NCEI's 1/24° (0.0417°) grid of daily maximum and minimum temperature and precipitation for the contiguous US, from 1 January 1951 to the present. NCEI makes it by interpolating station observations from its own GHCN-Daily dataset and then scaling each month to monthly nClimGrid. NCEI produces it and is its archive of record. Four cloud copies sit on AWS, Google Cloud and Microsoft Azure (East US and West Europe), and all but Azure West Europe were current to 30 November 2026. For precipitation, the inputs are COOP, ASOS and SNOTEL gauges. CoCoRaHS is still left out: no document after the 2024 talk says otherwise. **Confidence: high** for hosts, method and producer; **moderate** for the current network list, which no document after 2024 states.

## What it is (version 1.0.0)

- **The dataset:** daily gridded fields plus area averages, made from GHCN-Daily morning and midnight observations with thin-plate smoothing splines (ANUSPLIN) ([NCEI user guide, 2022](https://www.ncei.noaa.gov/data/nclimgrid-daily/doc/nclimgrid-daily_v1-0-0_user-guide.pdf); [NCEI C01589 record](https://www.ncei.noaa.gov/access/metadata/landing-page/bin/iso?id=gov.noaa.ncdc:C01589)).
  - Coverage: 1951-01-01 to present, at 1/24° (0.0417°) over about 24–49°N and 67–125°W.
  - Grid spacing: the user guide gives 4.6 km between latitudes and 3.0–4.2 km between longitudes; the paper says "nominally 5 km".
  - Area averages come as 36 CSV files per month (4 variables × 9 region types, from census tracts to CONUS).
  - An auxiliary product counts the observations within 48.3 km (30 miles) of each grid point ([NCEI README](https://www.ncei.noaa.gov/data/nclimgrid-daily/doc/nclimgrid-daily_v1-0-0_readme-web.txt)).
  - Version history: a public beta from October 2018; v1.0.0 released on 26–28 September 2022 ([NCEI status file](https://www.ncei.noaa.gov/data/nclimgrid-daily/doc/nclimgrid-daily_status-web.txt)).
  - The November 2026 files still say "v1-0-0" but come from a software build dated 2025-04-16, and the documentation folders haven't changed since 2022 ([NCEI version file, Nov 2026](https://www.ncei.noaa.gov/data/nclimgrid-daily/access/grids/2026/ncdd-202611-version.txt)). **High.**
- **Identifiers confirmed:** DOI 10.25921/c4gt-r169 resolves to NCEI record gov.noaa.ncdc:C01589, "NOAA nClimGrid-Daily Version 1", published by NCEI in 2022. DataCite's version field is empty ([DataCite](https://api.datacite.org/dois/10.25921/c4gt-r169)).
- **How it differs from the monthly products:**
  - Monthly nClimGrid runs from 1895 on a ~5 km grid and uses climatologically aided interpolation: station anomalies gridded by inverse-distance weighting, combined with normals ([Vose et al. 2014](https://www.ncei.noaa.gov/monitoring-content/monitoring-references/docs/vose-et-al-2014.pdf); [nClimGrid readme, 2015](https://www.ncei.noaa.gov/pub/data/metadata/documents/C00332_nClimGrid_v1.0_readme_c20150715.txt)).
  - nClimDiv is the area-average counterpart of monthly nClimGrid.
  - The daily product applies the splines directly to each day's observations, then rescales to the monthly grid.

## Hosts

| Host | URL | Stores or lists | Role | Grids + area averages | Current (checked 2 Dec 2026) |
|---|---|---|---|---|---|
| NCEI HTTPS | [/data/nclimgrid-daily/access/](https://www.ncei.noaa.gov/data/nclimgrid-daily/access/), [auxiliary](https://www.ncei.noaa.gov/data/nclimgrid-daily-auxiliary/access/) | stores | producer's own site and archive of record | both, plus auxiliary observation counts | yes: scaled Jan–Oct 2026, Nov prelim dated 2026-11-30 |
| NCEI THREDDS | [catalog](https://www.ncei.noaa.gov/thredds/catalog/nclimgrid-daily/catalog.html) | serves NCEI's files | producer's own service | year folders 1951–2026 (an auxiliary catalog also exists) | lists 2026 |
| AWS S3 `noaa-nclimgrid-daily-pds` (us-east-1) | [listing](https://noaa-nclimgrid-daily-pds.s3.amazonaws.com/?list-type=2&prefix=access/&delimiter=/) | stores | NODD copy of NCEI's files | both, plus archive/, doc/ and EpiNOAA | yes: Nov prelim dated 2026-11-30 |
| Google Cloud `noaa-ncei-nclimgrid-daily` | [listing](https://storage.googleapis.com/storage/v1/b/noaa-ncei-nclimgrid-daily/o?prefix=access/&delimiter=/) | stores | NODD copy | both, plus cloud-optimized GeoTIFFs (cog/) | yes: Nov prelim dated 2026-11-30 |
| Azure East US `nclimgrideastus/nclimgrid` | [listing](https://nclimgrideastus.blob.core.windows.net/nclimgrid?restype=container&comp=list&prefix=nclimgrid-daily/access/&delimiter=/) | stores | NODD copy | both | yes: Nov prelim dated 2026-11-30 |
| Azure West Europe `nclimgridwesteurope/nclimgrid` | [listing](https://nclimgridwesteurope.blob.core.windows.net/nclimgrid?restype=container&comp=list&prefix=nclimgrid-daily/access/grids/2026/ncdd-2026&delimiter=-grd) | stores | NODD copy | grids (averages not checked) | **no**: 2026 files stop at May; last version file 2026-05-06 |
| drought.gov | [page](https://www.drought.gov/data-maps-tools/gridded-climate-datasets-noaas-nclimgrid-daily) | links only | points to NCEI, THREDDS, Google Cloud GeoTIFFs and the retired FTP | none | n/a |

How the table was read: the NCEI rows come from subagent reads of the directory listings. The cloud rows are listings I read myself in the browser, except the AWS row's older months (from sa1's WebFetch read).

- **Archive of record (high):**
  - NCEI's record says "The data were produced and are archived by the NOAA National Centers for Environmental Information (NCEI)" ([C01589](https://www.ncei.noaa.gov/access/metadata/landing-page/bin/iso?id=gov.noaa.ncdc:C01589)).
  - NESDIS's notice of 28 April 2025 calls NCEI's HTTPS folders the official access points and NODD the secondary ones. It retired the FTP and `/pub/data/daily-grids/` paths on 30 June 2025 ([NESDIS notice](https://www.nesdis.noaa.gov/news/nclimgrid-daily)). This matches the GHCN-Daily FTP retirement on 30 June 2025 that the `2026-11-22_ghcn-daily-repository-pt7` run found.
- **Catalog gaps:**
  - NCEI's record lists the AWS and Azure copies but not Google Cloud.
  - AWS's registry entry is shared with monthly NClimGrid, says "Update Frequency: Monthly", and links to the monthly record C00332 ([AWS registry](https://registry.opendata.aws/noaa-nclimgrid/)).
  - Microsoft's page still gives an old `nclimgrid-daily/beta/by-month/` path that now lists nothing ([Microsoft AI for Earth](https://microsoft.github.io/AIforEarthDataSets/data/noaa-nclimgrid.html)).
- **Copies differ from NCEI (low; unresolved):**
  - The cloud copies' scaled files for early 2026 are dated November 2026, against April–August on NCEI. AWS also keeps prelim files that NCEI deleted.
  - The July 2026 scaled file differs in size and date. On NCEI it is 57,088,568 bytes, dated 2026-10-06 ([NCEI 2026 listing](https://www.ncei.noaa.gov/data/nclimgrid-daily/access/grids/2026/)). On Azure East US it is 57,115,170 bytes, dated 10 Nov 2026 ([Azure listing](https://nclimgrideastus.blob.core.windows.net/nclimgrid?restype=container&comp=list&prefix=nclimgrid-daily/access/grids/2026/&maxresults=200)). sa1 reported the same 57,115,170 bytes on S3 and Google Cloud.
  - The cause isn't documented. The cloud copies may have been reloaded or reprocessed in November.

## Inputs (precipitation)

- **Direct input: GHCN-Daily** (version 3).
  - The November 2026 file names "GHCN-Daily 3.35-upd-2026112618".
  - Only observations that passed all GHCN-Daily quality checks are used, and only those taken at midnight or 05–09 local time ([Durre et al. 2022, NOAA IR copy](https://repository.library.noaa.gov/view/noaa/49305/noaa_49305_DS1.pdf)).
- **Networks behind it** (paper, Table 1):
  - Precipitation: COOP (NWS, 1951–present), ASOS (NWS, 1992–present) and SNOTEL (NRCS, 1978–present).
  - RAWS (BLM, 1983–present) gives temperature only, because its gauges are unheated.
  - USCRN isn't named.
- **CoCoRaHS: still excluded** (moderate).
  - The paper says CoCoRaHS "were not included in the interpolation because the resulting rapid increase in station density after the year 2000 would have introduced a noticeable temporal inhomogeneity".
  - The 2024 NCEI talk agrees ("No CoCoRaHS, to maintain greater temporal network consistency"). It notes that adding CoCoRaHS would triple the input observations: on 29 Sept 2022, it would have cut the share of grid points with fewer than 3 stations within 30 miles from 47% to 18%. It also says that a CoCoRaHS-enhanced grid informs NCEI's reports and that an "Operational enhanced gridded product is under consideration" ([Durre, WERA 2024](https://media.cocorahs.org/docs/WERA_2024_7_NOAA_NCEI_Durre.pdf)).
  - No later document says CoCoRaHS was added, and current NCEI pages name no networks at all.
- **Other inputs:**
  - Monthly nClimGrid, which each month is scaled to.
  - Latitude, longitude and elevation as spline predictors, plus two slope-aspect indices for precipitation. The paper defers their sources to Vose et al. 2014.
  - PRISM is used only for comparison.

## Method

- **Interpolation:** thin-plate smoothing splines on each day's observations. Precipitation is interpolated as square roots, and dry grid points are masked using spline and inverse-distance occurrence indicators. Over 1951–2020, masking raised the average share of zero grid points to 73.8%, and 97.8% of the values set to zero were below 1 mm.
- **Selection:** NWS midnight stations within 100 km and 100 m of a morning station are dropped. No record-length rule is stated.
- **Preliminary to final:**
  - Values appear 2–3 days after the observation date.
  - They stay "prelim" (not scaled) until about the 4th of the next month. They are then multiplicatively scaled so monthly totals match monthly nClimGrid, and the two previous months are reprocessed.
  - The "scaled" file then replaces the prelim one ([NCEI README](https://www.ncei.noaa.gov/data/nclimgrid-daily/doc/nclimgrid-daily_v1-0-0_readme-web.txt)). The live folders show this pattern.
- **Measured and computed values:**
  - Observed: the station inputs (Tmax, Tmin, Prcp).
  - Computed: every grid value; Tavg, the mean of Tmax and Tmin; area averages, cosine-latitude-weighted means of grid points; and the auxiliary observation counts. **High.**
- **Updates:** daily (prelim), with the monthly scaling run on about the 4th.

## Organizations

- **NCEI (Asheville, NC):** produces and archives it, and its Customer Engagement Branch is the contact. No source names the producing division.
- **CISESS / NC State (a cooperative institute):**
  - Co-author Schreck was funded through CISESS (NA19NES4320002). The work was also "partially supported" by NIDIS.
  - CISESS is NODD's "trusted data broker", sending NOAA data to the three clouds from its own computer cluster ([NODD FAQ](https://www.noaa.gov/big-data-project-frequently-asked-questions); [Willett et al. 2023](https://repository.library.noaa.gov/view/noaa/59059/noaa_59059_DS1.pdf)).
  - CISESS's research centre runs EpiNOAA, a county-scale derivative kept in the AWS bucket ([NCICS ARC](https://arc.ncics.org/nclimgrid-overview/)).
  - No source says which path the base files take to the clouds.
- **Contractors:** none named. A former team member (Tom Burnet) built the processing system, with no affiliation given.
- **NODD cloud providers:** AWS, Google and Microsoft store and serve the copies free to NOAA and users under ten-year agreements from 2019 ([NODD FAQ](https://www.noaa.gov/big-data-project-frequently-asked-questions)). Their own funding amounts are left to later runs.
- **Networks:** NWS (COOP, ASOS), NRCS (SNOTEL) and BLM (RAWS) operate the stations behind GHCN-Daily.

## Verdicts on the criteria

| Criterion | Verdict | Evidence |
|---|---|---|
| RRS-1 "two or more geographically independent copies" | **Supported, with a caveat** | NCEI (Asheville) plus current copies in AWS us-east-1, Google Cloud and Azure East US. But every cloud copy is fed from NCEI through one NODD pipeline, NODD describes itself as dissemination, not an archive ([Willett et al. 2023](https://repository.library.noaa.gov/view/noaa/59059/noaa_59059_DS1.pdf)), and Azure West Europe is six months stale. |
| D-2 "storage is a single point of failure" | **Contradicted for access; partly supported for production** | Losing one host leaves three current copies. Production, the archive of record and the push to the clouds all start at NCEI. |
| DIRS-3 "depends on external data feeds" | **Supported** | Daily input is GHCN-Daily, whose station reports must reach NCEI ("interruption to the data streams can delay the production", [NCEI 2022](https://www.ncei.noaa.gov/news/new-nclimgrid-products-contiguous-us)). Final values need monthly nClimGrid. Both are NCEI products, fed by NWS and NRCS networks. |
| DIRS-4 "needs outside processing infrastructure" | **Not supported for production; supported for distribution** | No source places production outside NCEI. The cloud copies depend on CISESS's broker cluster and the providers' platforms. NCEI's site says it is "moving its data and applications to the cloud". |

## Gaps

- **Not found:**
  - the producing NCEI division;
  - any contractor;
  - which path the base files take to the clouds;
  - the cause of the date and July-size differences between the cloud copies and NCEI (ask ncei.grids@noaa.gov);
  - whether Azure West Europe still gets updates;
  - a list of networks dated after 2024.
- **Not checked:** the Google Cloud bucket's region, and third-party copies (the Data Rescue Project portal, Academic Torrents and others). The NCEI ISO landing page timed out, but the same record's XML was read.
- **Sites:** the sandbox refused `storage.googleapis.com`, `noaa-nclimgrid-daily-pds.s3.amazonaws.com`, `microsoft.github.io` and the Azure blob hosts. Those pages were read with the built-in browser or WebFetch.

## Sources

- **NCEI:**
  - [NCEI, nClimGrid-Daily v1.0.0 User Guide, 2022](https://www.ncei.noaa.gov/data/nclimgrid-daily/doc/nclimgrid-daily_v1-0-0_user-guide.pdf)
  - [NCEI, README for nClimGrid-Daily web folder v1.0.0, 2022](https://www.ncei.noaa.gov/data/nclimgrid-daily/doc/nclimgrid-daily_v1-0-0_readme-web.txt)
  - [NCEI, Status of nClimGrid-Daily v1.0.0 web folder, 2022](https://www.ncei.noaa.gov/data/nclimgrid-daily/doc/nclimgrid-daily_status-web.txt)
  - [NCEI, metadata record gov.noaa.ncdc:C01589](https://www.ncei.noaa.gov/access/metadata/landing-page/bin/iso?id=gov.noaa.ncdc:C01589) (read as its ISO XML)
  - [NCEI, nClimGrid-Daily access folder](https://www.ncei.noaa.gov/data/nclimgrid-daily/access/)
  - [NCEI, auxiliary access folder](https://www.ncei.noaa.gov/data/nclimgrid-daily-auxiliary/access/)
  - [NCEI, version file Nov 2026](https://www.ncei.noaa.gov/data/nclimgrid-daily/access/grids/2026/ncdd-202611-version.txt)
  - [NCEI, THREDDS catalog nclimgrid-daily](https://www.ncei.noaa.gov/thredds/catalog/nclimgrid-daily/catalog.html)
  - [NCEI, New nClimGrid Products for the Contiguous U.S., 2022](https://www.ncei.noaa.gov/news/new-nclimgrid-products-contiguous-us)
- **NESDIS and NOAA:**
  - [NESDIS, nClimGrid-Daily notice of change, 2025](https://www.nesdis.noaa.gov/news/nclimgrid-daily)
  - [NOAA, NODD Frequently Asked Questions](https://www.noaa.gov/big-data-project-frequently-asked-questions)
- **Papers and talks:**
  - [Durre et al., JTECH 39(12), 2022 (NOAA IR copy)](https://repository.library.noaa.gov/view/noaa/49305/noaa_49305_DS1.pdf)
  - [Durre, NCEI, WERA 2024 CoCoRaHS talk](https://media.cocorahs.org/docs/WERA_2024_7_NOAA_NCEI_Durre.pdf)
  - [Vose et al., JAMC 53(5), 2014](https://www.ncei.noaa.gov/monitoring-content/monitoring-references/docs/vose-et-al-2014.pdf)
  - [NCEI, monthly nClimGrid v1.0 readme, 2015](https://www.ncei.noaa.gov/pub/data/metadata/documents/C00332_nClimGrid_v1.0_readme_c20150715.txt)
  - [Willett et al., Science Advances, 2023 (NOAA IR copy)](https://repository.library.noaa.gov/view/noaa/59059/noaa_59059_DS1.pdf)
- **Identifiers:** [DataCite, record for 10.25921/c4gt-r169](https://api.datacite.org/dois/10.25921/c4gt-r169)
- **Cloud copies:**
  - [AWS, Registry of Open Data: NClimGrid](https://registry.opendata.aws/noaa-nclimgrid/)
  - [AWS, S3 listing noaa-nclimgrid-daily-pds](https://noaa-nclimgrid-daily-pds.s3.amazonaws.com/?list-type=2&prefix=access/&delimiter=/)
  - [Google Cloud, listing noaa-ncei-nclimgrid-daily](https://storage.googleapis.com/storage/v1/b/noaa-ncei-nclimgrid-daily/o?prefix=access/&delimiter=/)
  - [Microsoft, AI for Earth NClimGrid page](https://microsoft.github.io/AIforEarthDataSets/data/noaa-nclimgrid.html)
  - [Azure East US listing](https://nclimgrideastus.blob.core.windows.net/nclimgrid?restype=container&comp=list&prefix=nclimgrid-daily/access/&delimiter=/)
  - [Azure West Europe listing](https://nclimgridwesteurope.blob.core.windows.net/nclimgrid?restype=container&comp=list&prefix=nclimgrid-daily/access/grids/2026/ncdd-2026&delimiter=-grd)
- **Others:**
  - [drought.gov, NOAA's nClimGrid-Daily page](https://www.drought.gov/data-maps-tools/gridded-climate-datasets-noaas-nclimgrid-daily)
  - [NCICS ARC, EpiNOAA overview](https://arc.ncics.org/nclimgrid-overview/)
