Daymet V4 R1 is a 1 km daily grid of precipitation, temperature and four derived variables for North America, Hawaii and Puerto Rico. It is interpolated each year from GHCN-Daily station observations, plus, for 2024 and 2025, Canadian station files taken directly from Environment and Climate Change Canada. Researchers in Oak Ridge National Laboratory's Environmental Sciences Division make it, and ORNL DAAC (a NASA data center at ORNL) archives it in NASA's Earthdata Cloud. That cloud copy, in AWS us-west-2, is the archive of record. In 2022 the DAAC also described two on-site copies and an AWS Glacier backup, but that statement covers its whole archive and hasn't been confirmed for Daymet or for 2026. The DAAC's own THREDDS server was shut down in August 2025. Google Earth Engine holds a separate, current copy, and Microsoft's Planetary Computer holds a stale copy of the earlier V4. **Confidence: high** for hosts, inputs and roles; **moderate** on the backup copies.

## What it is (q3)

- **Kind of dataset:** a grid interpolated from stations, not one instrument or a blend.
  - Tmax, tmin and precipitation are estimated from station data. Precipitation is done in two steps: whether a day is wet, then the amount on wet days.
  - Shortwave radiation, vapor pressure and snow water equivalent are derived from those three, and day length is computed from location and date ([Thornton et al., 2021](https://www.nature.com/articles/s41597-021-00973-0); [ORNL DAAC user guide, 2026](https://data.ornldaac.earthdata.nasa.gov/public/daymet/Daymet_Daily_V4R1/comp/Daymet_Daily_V4R1.pdf)).
  - Station weights come from a truncated Gaussian kernel, within a pre-calculated search radius sized to capture the average number of stations. Cross-validation withholds one observation at a time.
- **Update schedule:** each year is processed once "at the close of a calendar year", as station data reach archive quality ([user guide](https://data.ornldaac.earthdata.nasa.gov/public/daymet/Daymet_Daily_V4R1/comp/Daymet_Daily_V4R1.pdf)).
  - The 2025 year was expected around the end of March 2026 and was published May 22, 2026 ([Earthdata Forum, 2026](https://forum.earthdata.nasa.gov/viewtopic.php?p=25394); [NASA Earthdata catalog](https://www.earthdata.nasa.gov/data/catalog/ornl-cloud-daymet-daily-v4r1-2129-4.1)). **High.**
- **DOI and coverage:**
  - The reported DOI is correct: 10.3334/ORNLDAAC/2129, created and registered 2022-11-01, version 4.1, publisher ORNL DAAC.
  - DataCite's own "datePublished" field reads 2022-01-01, a year-only default, and its coverage still ends at 2023-12-31 ([DataCite record](https://api.datacite.org/dois/10.3334/ornldaac/2129)).
  - Current coverage is 1980–2025 for North America and Hawaii and 1950–2025 for Puerto Rico, in 1,176 netCDF files ([user guide](https://data.ornldaac.earthdata.nasa.gov/public/daymet/Daymet_Daily_V4R1/comp/Daymet_Daily_V4R1.pdf); [CMR record](https://cmr.earthdata.nasa.gov/search/collections.umm_json?doi=10.3334/ORNLDAAC/2129)). **High.**
- **How other versions differ:**
  - V4 R1 regenerated only V4's 2020 and 2021 files (42 files), after a fault in Environment Canada's feed left many Canadian stations missing January readings. The algorithm is unchanged.
  - NASA now lists V4 (DOI 1840), V3 and V2 as deprecated ([NASA Earthdata, Daymet tools](https://www.earthdata.nasa.gov/data/projects/daymet/data-access-tools)).
  - The monthly summaries (DOI 2131) are computed from the daily data: precipitation as monthly totals, the other four variables as monthly means.
    - They cover 1980–2024 (Puerto Rico 1950–2024), a year behind the daily data ([ORNL DAAC, V4 R1 monthly guide, 2025](https://daac.ornl.gov/DAYMET/guides/Daymet_Monthly_V4R1.html)).
    - The annual summaries (2130) also end at 2024 at NASA. Their guide wasn't read. **High.**

## Where it is stored and served (q1)

| Host | Type | Own copy? | Run by | Version and years held | Routes that work today |
|---|---|---|---|---|---|
| NASA Earthdata Cloud (ORNL DAAC collection, provider ORNL_CLOUD) | shared archive; **archive of record** | yes: S3 buckets `ornl-cumulus-prod-protected` and `-public`, us-west-2 | NASA ESDIS / ORNL DAAC | V4 R1, 1950/1980–2025, 3.205 TB | Earthdata Search download, S3 in us-west-2, NASA Hyrax OPeNDAP (opendap.earthdata.nasa.gov), AppEEARS |
| ORNL DAAC record copies (stated in its 2022 CoreTrustSeal assessment) | the archive's own backups | stated archive-wide: an on-site RAID data pool, an on-site RAID backup, an off-site AWS Glacier backup (since Jan 1, 2021, replacing a Dropbox account; region not given); the S3 copy is a fourth | ORNL DAAC | not confirmed for Daymet or for 2026 | none public (backups) |
| ORNL DAAC dataset page (daac.ornl.gov, ds_id=2129) | the DAAC's landing page | no | ORNL DAAC | n/a | redirects to the NASA Earthdata catalog page |
| ORNL DAAC THREDDS (thredds.daac.ornl.gov) | the DAAC's own server | was | ORNL DAAC | n/a | **none**: shut down Aug 5, 2025; on 2026-12-02 it redirected to NASA's Hyrax server |
| daymet.ornl.gov Single Pixel tool and API | the producer's own tool site | yes, its own data store (location not stated) | ORNL DAAC / Daymet project | V4 R1 through Dec 2025 | Single Pixel web tool and REST API (live 2026-12-02); its web-services page still points to THREDDS and says "version 3" |
| Google Earth Engine (NASA/ORNL/DAYMET_V4) | a copy of the DAAC's data | yes (ingested) | Google | labeled V4; 2020 onward "ingested from V4 R1 sources"; 1980–2025 | Earth Engine API (account needed) |
| Microsoft Planetary Computer (daymet-daily-na, plus separate Hawaii and Puerto Rico sets) | a copy of the DAAC's data | yes: Zarr in Azure westeurope | Microsoft | **V4 (DOI 1840), 1980-01-01 to 2020-12-30; stale** | Azure Blob/Zarr, STAC API |
| AWS Open Data registry ("NASA Daymet Project") | a listing | no: points at NASA's us-west-2 bucket | NASA | same as NASA's | Earthdata Login needed |

Sources by row:
- NASA Earthdata Cloud: [CMR record](https://cmr.earthdata.nasa.gov/search/collections.umm_json?doi=10.3334/ORNLDAAC/2129); [NASA catalog page](https://www.earthdata.nasa.gov/data/catalog/ornl-cloud-daymet-daily-v4r1-2129-4.1)
- ORNL DAAC record copies: [CoreTrustSeal assessment, 2022](https://www.coretrustseal.org/wp-content/uploads/2022/03/20220329-oak-ridge-national-laboratory-distributed-active-archive-center_final.pdf), R9; it also says fixity is checked against SHA256 at least monthly. A 2019 assessment added a backup of core data "at a sister DAAC", which 2022 doesn't repeat.
- ORNL DAAC dataset page: [NASA catalog page](https://www.earthdata.nasa.gov/data/catalog/ornl-cloud-daymet-daily-v4r1-2129-4.1)
- ORNL DAAC THREDDS: [Earthdata Forum, 2025](https://forum.earthdata.nasa.gov/viewtopic.php?p=23795); [redirect check](https://thredds.daac.ornl.gov/thredds/catalog.html)
- daymet.ornl.gov: [Single Pixel API](https://daymet.ornl.gov/single-pixel/api/data?lat=40.78&lon=-73.97&vars=prcp&start=2025-12-01&end=2025-12-31); [Daymet web services](https://daymet.ornl.gov/web_services); [Earthdata Forum, 2026](https://forum.earthdata.nasa.gov/viewtopic.php?p=25394)
- Google Earth Engine: [Earth Engine catalog](https://developers.google.com/earth-engine/datasets/catalog/NASA_ORNL_DAYMET_V4)
- Microsoft Planetary Computer: [dataset page](https://planetarycomputer.microsoft.com/dataset/daymet-daily-na); [STAC collection](https://planetarycomputer.microsoft.com/api/stac/v1/collections/daymet-daily-na)
- AWS Open Data registry: [AWS registry](https://registry.opendata.aws/nasa-daymet/)

ORNL DAAC's THREDDS shutdown is its own event, separate from GES DISC's 2026 change. ORNL DAAC staff wrote that the server "will be shut down today, Aug 5, 2025" and later that it "is down indefinitely". They named NASA's Hyrax OPeNDAP as the replacement, with Daymet "performance issues… as yet unresolved" ([Earthdata Forum, 2025](https://forum.earthdata.nasa.gov/viewtopic.php?p=23795)). AppEEARS lost Daymet access from Aug 4 to Sept 26, 2025 "due to changes in accessing the source data" ([NASA Earthdata alert](https://www.earthdata.nasa.gov/data/alerts-outages/daymet-data-access-temporarily-disabled-appeears)). **High.**

## What goes into it (q2)

- **What Daymet takes directly:**
  - **GHCN-Daily** from NOAA NCEI is the main station source, confirmed. It is split into three station files: continental North America, Hawaii and Puerto Rico.
    - The guide gives the GHCN-Daily version and download date for each year: v3.27 (Feb 5, 2020) for 1980–2019, v3.29 for the R1 years 2020–2022, v3.31 for 2023, v3.32 (Apr 11, 2025) for 2024 and v3.34 (Feb 28, 2026) for 2025.
    - The 2021 paper instead says V4 used GHCNd V3.26 (April 2019). This answer relies on the later guide ([user guide](https://data.ornldaac.earthdata.nasa.gov/public/daymet/Daymet_Daily_V4R1/comp/Daymet_Daily_V4R1.pdf); [Thornton et al., 2021](https://www.nature.com/articles/s41597-021-00973-0)).
  - **Environment and Climate Change Canada, via the Canadian Centre for Climate Services:** for 2024 and 2025, Canadian station files came from here "due to technical issues with Environment Canada's daily update feed", and GHCN-Daily's "CA0" stations were not used ([user guide](https://data.ornldaac.earthdata.nasa.gov/public/daymet/Daymet_Daily_V4R1/comp/Daymet_Daily_V4R1.pdf)).
  - **Elevation:** a 1 km DEM processed from NASA's SRTM 30 arc-second DEM V2.1, with a MODIS MOD44W land/water mask ([Thornton et al., 2021](https://www.nature.com/articles/s41597-021-00973-0)).
- **Behind GHCN-Daily (Daymet takes these only through GHCN-Daily):**
  - US networks, including COOP and, since 2000, CoCoRaHS for precipitation.
  - Canada: most stations are flagged as Environment Canada data.
  - Mexico: its networks dropped sharply in recent years.
  - No direct Mexican or Puerto Rican feed was found.
  - ORNL's 2020 release puts the total at about 20,000 NOAA stations ([ORNL news, 2020](https://www.ornl.gov/news/updated-daymet-climate-data-provide-more-accurate-picture-north-american-weather)).
  - Exact station counts per region and year are published only in a figure and in the 486 station-list files of the station-level dataset ([DOI 2132 guide](https://data.ornldaac.earthdata.nasa.gov/public/daymet/Daymet_xval_V4R1/comp/Daymet_xval_V4R1.pdf)). **High** for sources; counts not found.

## Who makes it (q4)

- **ORNL Environmental Sciences Division researchers:** produce it. The guide, the paper and the project site all call it "a research product of the Environmental Sciences Division".
- **ORNL DAAC:** one of NASA's 12 EOSDIS DAACs, founded 1993 at ORNL, which is a DOE lab run by UT-Battelle. It converts the binary output to netCDF, mosaics the tiles, publishes the DOI, archives and distributes the data, and "supports a separate Daymet Project website".
- **NASA:** ESDIS and the Terrestrial Ecology Program pay for curation and distribution. The project site also credits NASA with current development, while the 2021 paper credits NASA with "previous versions". NASA's FY2027 budget lists the DAAC with "Provider: Oak Ridge National Laboratory".
- **DOE:** the Office of Science's BER pays for algorithm and processing development, through the E3SM and NGEE Tropics projects. NGEE Tropics funded the Puerto Rico extension back to 1950.
- **How the DAAC is run and paid for:** under a series of five-year NASA–DOE interagency agreements in place since 1994. The one current in 2022 ran from Aug 1, 2019 to July 31, 2024, and no source says what replaced it ([CoreTrustSeal assessment, 2022](https://www.coretrustseal.org/wp-content/uploads/2022/03/20220329-oak-ridge-national-laboratory-distributed-active-archive-center_final.pdf)). **Moderate.**
- **Contractors:** none were found beyond UT-Battelle.
- Sources: [user guide](https://data.ornldaac.earthdata.nasa.gov/public/daymet/Daymet_Daily_V4R1/comp/Daymet_Daily_V4R1.pdf); [Thornton et al., 2021](https://www.nature.com/articles/s41597-021-00973-0); [Daymet overview](https://daymet.ornl.gov/overview); [NASA, ORNL DAAC](https://www.earthdata.nasa.gov/centers/ornl-daac); [ORNL news, 2023](https://www.ornl.gov/news/ornl-daac-30-years); [NASA FY2027 budget](https://www.nasa.gov/wp-content/uploads/2026/05/fy27-budget-tech-supp.pdf). **High.**

**The team and the DAAC overlap.** NASA calls the project lead an "ORNL DAAC Daymet Project Lead" working with "a team of ORNL DAAC developers" ([NASA Earthdata feature, 2020](https://www.earthdata.nasa.gov/learn/data-in-action/daymet)). daymet.ornl.gov carries ORNL DAAC branding. So the distribution systems (the Earthdata Cloud collection, the tools at daymet.ornl.gov, the former THREDDS server) are the DAAC's, while the algorithm and science are ESD's. No org chart was read that settles where the staff sit. **Moderate.**

## Against the subcategory statements

| Statement | Verdict | Evidence |
|---|---|---|
| RRS-1 "two or more geographically independent copies" | **partly supported** | In 2022 the DAAC described on-site copies at ORNL in Tennessee plus an AWS Glacier backup, besides the us-west-2 S3 copy: at least two places in different regions, if that still holds. Google Earth Engine (current through 2025) and Planetary Computer (V4 only, to 2020, Azure West Europe) hold copies made by others. Not confirmed for Daymet or for 2026, and the Glacier region isn't given. |
| D-2 "storage is a single point of failure" | **contradicted as of 2022; unconfirmed now** | The 2022 statement gives four record copies with monthly fixity checks. In 2026, though, every public route runs through NASA's cloud copy: THREDDS is gone, and its loss in 2025 broke AppEEARS access for seven weeks. |
| DIRS-3 "depends on external data feeds" | **supported** | All station data come each year from NOAA's GHCN-Daily, and for 2024–2025 also from ECCC/CCCS after a Canadian feed fault. V4 R1 itself exists because of an upstream feed fault. The DEM (SRTM) and mask (MODIS) are NASA inputs. |
| DIRS-4 "needs outside processing infrastructure" | **no evidence** for production; **partly supported** for distribution | No source says where the annual run is computed. Distribution depends on NASA's cloud systems (Cumulus, Hyrax, AppEEARS, Earthdata Login). |

## Gaps

- **The DAAC's backup copies today:** whether the on-site copies and the Glacier backup described in 2022 still exist in 2026 and include Daymet V4 R1, and which AWS region holds the Glacier copy. Also whether NASA's ORCA/LZARDS cloud backups cover it. No newer ORNL DAAC CoreTrustSeal assessment was found; other DAACs' 2023–2025 renewals are on dataverse.nl. ORNL DAAC and ESDIS hold this; the A2 ORNL DAAC resilience run should ask.
- **Copies not checked:** Climate Engine, USGS GDP, NCAR, CyVerse and Pangeo.
- **Single Pixel tool data:** where the tool's data store sits. Not stated by ORNL DAAC.
- **Production computers (DIRS-4):** where the annual production run is computed. Not stated. ORNL's 2020 news names the Summit supercomputer only for the E3SM land model that uses Daymet.
- **Station counts by region and year:** in the 486 station metadata files of DOI 2132 (ORNL DAAC), not read.
- **R1 annual guide:** the V4 R1 annual guide (2130) wasn't read. The sandbox refused daac.ornl.gov's redirect. The monthly guide was read from a PDF you saved.
- **Hosts the sandbox refused:** 2, both redirect targets: a CloudFront host serving ORNL DAAC's guides, and a Microsoft sign-in page.

## Sources

- [ORNL DAAC, Daymet Daily V4 R1 user guide, 2026](https://data.ornldaac.earthdata.nasa.gov/public/daymet/Daymet_Daily_V4R1/comp/Daymet_Daily_V4R1.pdf)
- [ORNL DAAC, Daymet Station-Level Inputs and Cross-Validation V4 R1 guide, 2024](https://data.ornldaac.earthdata.nasa.gov/public/daymet/Daymet_xval_V4R1/comp/Daymet_xval_V4R1.pdf)
- [ORNL DAAC, Daymet V4 R1 Monthly Climate Summaries guide, 2025](https://daac.ornl.gov/DAYMET/guides/Daymet_Monthly_V4R1.html) (read from a PDF the user saved)
- [ORNL DAAC, Daymet V4 Monthly Climate Summaries guide](https://daac.ornl.gov/DAYMET/guides/Daymet_V4_Monthly_Climatology.html)
- [ORNL DAAC, CoreTrustSeal requirements assessment, 2022](https://www.coretrustseal.org/wp-content/uploads/2022/03/20220329-oak-ridge-national-laboratory-distributed-active-archive-center_final.pdf)
- [Thornton et al., Scientific Data 8:190, 2021](https://www.nature.com/articles/s41597-021-00973-0)
- [NASA CMR, collection record for DOI 10.3334/ORNLDAAC/2129](https://cmr.earthdata.nasa.gov/search/collections.umm_json?doi=10.3334/ORNLDAAC/2129)
- [NASA Earthdata, Daymet V4 R1 catalog page](https://www.earthdata.nasa.gov/data/catalog/ornl-cloud-daymet-daily-v4r1-2129-4.1)
- [NASA Earthdata, Daymet data access and tools](https://www.earthdata.nasa.gov/data/projects/daymet/data-access-tools)
- [NASA Earthdata, AppEEARS Daymet alert, 2025](https://www.earthdata.nasa.gov/data/alerts-outages/daymet-data-access-temporarily-disabled-appeears)
- [NASA Earthdata, ORNL DAAC center page](https://www.earthdata.nasa.gov/centers/ornl-daac)
- [NASA Earthdata, Daymet feature, 2020](https://www.earthdata.nasa.gov/learn/data-in-action/daymet)
- [NASA, FY2027 budget technical supplement](https://www.nasa.gov/wp-content/uploads/2026/05/fy27-budget-tech-supp.pdf)
- [DataCite, DOI record 10.3334/ornldaac/2129](https://api.datacite.org/dois/10.3334/ornldaac/2129)
- [Earthdata Forum, Harmony and DayMet, 2025](https://forum.earthdata.nasa.gov/viewtopic.php?p=23795)
- [Earthdata Forum, Expected Daymet 2025 release schedule, 2026](https://forum.earthdata.nasa.gov/viewtopic.php?p=25394)
- [ORNL DAAC, Daymet web services](https://daymet.ornl.gov/web_services)
- [ORNL DAAC, Daymet Single Pixel API response, Dec 2025](https://daymet.ornl.gov/single-pixel/api/data?lat=40.78&lon=-73.97&vars=prcp&start=2025-12-01&end=2025-12-31)
- [Daymet project, overview page](https://daymet.ornl.gov/overview)
- [ORNL news, ORNL DAAC at 30, 2023](https://www.ornl.gov/news/ornl-daac-30-years)
- [ORNL news, updated Daymet V4, 2020](https://www.ornl.gov/news/updated-daymet-climate-data-provide-more-accurate-picture-north-american-weather)
- [Google Earth Engine, Daymet V4 catalog](https://developers.google.com/earth-engine/datasets/catalog/NASA_ORNL_DAYMET_V4)
- [Microsoft Planetary Computer, daymet-daily-na dataset page](https://planetarycomputer.microsoft.com/dataset/daymet-daily-na)
- [Microsoft Planetary Computer, daymet-daily-na STAC collection](https://planetarycomputer.microsoft.com/api/stac/v1/collections/daymet-daily-na)
- [AWS Open Data registry, NASA Daymet Project](https://registry.opendata.aws/nasa-daymet/)
- [ORNL DAAC THREDDS catalog (redirect check, 2026-12-02)](https://thredds.daac.ornl.gov/thredds/catalog.html)
