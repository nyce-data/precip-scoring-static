CMORPH-CDR is a satellite precipitation blend that CPC makes once a month and NCEI archives and publishes as the record of record. Its passive-microwave rain rates come from other groups (NASA GPROF, and NESDIS MSPPS until 2020). CPC moves them along motion vectors from its own merged geostationary IR, then bias-corrects them against CPC's daily gauge analysis over land and the GPCP pentad analysis over ocean. It covers 60°S–60°N from 1 January 1998. **Confidence: high** for the hosts, method and organizations; **moderate** for the input list after 2016.

Five full copies run 1 Jan 1998 to 30 Jun 2026 as of 5 Dec 2026: NCEI, NSF NCAR GDEX d502002 and three NOAA Open Data Dissemination (NODD) cloud buckets (AWS, Google Cloud, Azure). All of them come from NCEI's ingest. CPC's own server no longer holds a full V1.0 record.

## Hosts and access points

| Host | URL | Kind | Holds (5 Dec 2026) | Tags |
|---|---|---|---|---|
| **NOAA NCEI (archive of record)** | [product page](https://www.ncei.noaa.gov/products/climate-data-records/precipitation-cmorph); [files](https://www.ncei.noaa.gov/data/cmorph-high-resolution-global-precipitation-estimates/access/) | Shared archive | All three forms. Daily runs 19980101 to 20260630; hourly ends 2026063023; 30-min ends 2026062923; all written 11 Nov 2026. **The 30-min June 2026 folder lists only 12 of 30 days.** | RRS-1 supports; D-2 contradicts |
| **CPC's server** | [/precip/CDR_CMORPH/](https://ftp.cpc.ncep.noaa.gov/precip/CDR_CMORPH/); [/precip/CMORPH_V1.0/](https://ftp.cpc.ncep.noaa.gov/precip/CMORPH_V1.0/) | Producer's own data site | **Not a full copy.** CDR_CMORPH holds monthly packages (.tar with a .tar.mnf manifest) for Jan–Jun 2026 only, including all 30 June 30-min days. CMORPH_V1.0 now lists only README, CTL/ and REF/. Its CRT/RAW/BLD data folders return 404. | D-2 supports (the upstream source is single) |
| **NSF NCAR GDEX d502002** | [gdex.ucar.edu/datasets/d502002](https://gdex.ucar.edu/datasets/d502002/) | Shared archive holding a copy of NCEI's data | Three forms, 1998-01-01 to 2026-06-30, netCDF4 | RRS-1 supports |
| **AWS** (NODD) | [noaa-cdr-precip-cmorph-pds](https://noaa-cdr-precip-cmorph-pds.s3.amazonaws.com/index.html) | Copy of NCEI | 30min/, hourly/, daily/. Daily 1998–2026, last file 20260630, uploaded 14 Nov 2026. 30-min 2026 holds months 01–06. | RRS-1 supports (not independent) |
| **Google Cloud** (NODD) | [noaa-cdr-precip-cmorph](https://console.cloud.google.com/storage/browser/noaa-cdr-precip-cmorph) | Copy of NCEI | Daily 1998–2026, last file 20260630, updated 14 Nov 2026. **30-min June 2026 has the same 12 days as NCEI.** | RRS-1 supports (not independent) |
| **Microsoft Azure** (NODD) | [noaacdr/precip-cmorph](https://microsoft.github.io/AIforEarthDataSets/data/noaa-cdr.html) | Copy of NCEI | Daily June 2026: 30 files to 20260630, last modified 14 Nov 2026 | RRS-1 supports (not independent) |

Sources by row:
- NCEI: [ISO record C00948](https://www.ncei.noaa.gov/access/metadata/landing-page/bin/iso?id=gov.noaa.ncdc:C00948), [DOI](https://doi.org/10.25921/w9va-q159), and the listings for [1998/01](https://www.ncei.noaa.gov/data/cmorph-high-resolution-global-precipitation-estimates/access/daily/0.25deg/1998/01/), [daily 2026/06](https://www.ncei.noaa.gov/data/cmorph-high-resolution-global-precipitation-estimates/access/daily/0.25deg/2026/06/), [30-min 2026/06](https://www.ncei.noaa.gov/data/cmorph-high-resolution-global-precipitation-estimates/access/30min/8km/2026/06/), [30-min 06/29](https://www.ncei.noaa.gov/data/cmorph-high-resolution-global-precipitation-estimates/access/30min/8km/2026/06/29/) and [hourly 06/30](https://www.ncei.noaa.gov/data/cmorph-high-resolution-global-precipitation-estimates/access/hourly/0.25deg/2026/06/30/).
- CPC: its listings, plus Wayback snapshots of [Sep 2024](http://web.archive.org/web/20240908185954/https://ftp.cpc.ncep.noaa.gov/precip/CMORPH_V1.0/), [Jun 2025](https://web.archive.org/web/20250612225951/https://ftp.cpc.ncep.noaa.gov/precip/CMORPH_V1.0/CRT/), [Apr 2025](https://web.archive.org/web/20250421054653/https://ftp.cpc.ncep.noaa.gov/precip/CMORPH_V1.0/CRT/8km-30min/) and [Jan 2026](https://web.archive.org/web/20260105222045/https://www.ftp.cpc.ncep.noaa.gov/precip/CMORPH_V1.0/).
- GDEX: [d502002](https://gdex.ucar.edu/datasets/d502002/), [DataCite](https://api.datacite.org/dois/10.5065/0EFN-KZ90).
- Cloud: [S3 listing](https://noaa-cdr-precip-cmorph-pds.s3.amazonaws.com/?list-type=2&prefix=data/daily/0.25deg/2026/), [AWS registry](https://registry.opendata.aws/noaa-cdr-atmospheric/), [GCS listings](https://console.cloud.google.com/storage/browser/noaa-cdr-precip-cmorph), [Azure listing](https://noaacdr.blob.core.windows.net/precip-cmorph?restype=container&comp=list&delimiter=/&prefix=data/daily/0.25deg/2026/06/).

- **Archive of record:** NCEI. The dataset's DOI resolves to NCEI's record, which names NCEI as "Distributor" and the NOAA CDR Program Office as point of contact ([NCEI, C00948](https://doi.org/10.25921/w9va-q159)). NCEI's product page links the Google and Amazon buckets, and its record links the AWS and Azure pages ([NCEI product page](https://www.ncei.noaa.gov/products/climate-data-records/precipitation-cmorph)). **High.**
- **GDEX d502002 is a copy of this CDR,** not a different V1.0 product. It says it "is obtained from the NOAA Climate Data Record" and has the same three forms and end date ([GDEX d502002](https://gdex.ucar.edu/datasets/d502002/); [DataCite](https://api.datacite.org/dois/10.5065/0EFN-KZ90)). The different product is GDEX **d502003** (DOI 10.5065/B4B7-KB23): CPC's own V1.0, 0.25° 3-hourly, ending 2017-07-31, which GDEX marks "superseded" by the CDR ([GDEX d502003](https://gdex.ucar.edu/datasets/d502003/)). **High.**
- **Copies beyond NCEI, CPC and GDEX: yes, three.** The AWS, Google Cloud and Azure buckets hold full daily records, with identical file names and the same upload time. All three are NODD copies of NCEI's files, not independent production. Google's 30-min June 2026 folder has exactly the 12 days NCEI shows, while CPC's hand-off folder has all 30. So any gap at NCEI's ingest spreads to every copy. NOAA's own NODD list omits CMORPH under Google ([NOAA NODD list](https://www.noaa.gov/nodd/datasets)), but the bucket exists and NCEI links it. A Google Earth Engine community asset called "CMORPH CDR" is 25 km daily with a 2-day lag, so it is not a copy ([GEE catalog](https://gee-community-catalog.org/projects/cpc_morph/); low).
- **CPC's server:** in Sep 2024 it still listed BLD/ and CRT/. CRT/ was last saved on 12 Jun 2025 and was gone by 5 Jan 2026, and its 8 km 30-min run had stopped at 2019. The 2026 packages in `/precip/CDR_CMORPH/` look like the monthly hand-off that NCEI ingests: they have manifests, and their dates match NCEI's postings. CPC doesn't say so (**moderate**).

**Assessment (RRS-1 and D-2):**
- **RRS-1 is supported:** there are five copies at NCEI, NCAR and three cloud providers.
- **D-2 is contradicted for storage.** But production runs from one source: CPC's monthly packages, through NCEI's ingest.

## Kind of dataset and inputs

It is a **satellite blend, bias-corrected with a gauge analysis and a gauge–satellite analysis** ([NCEI C00948](https://www.ncei.noaa.gov/access/metadata/landing-page/bin/iso?id=gov.noaa.ncdc:C00948); [C-ATBD, CDRP-ATBD-0812](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Precipitation-CMORPH/AlgorithmDescription_01B-23.pdf)).

| Input | What and from whom | Dates | Tag |
|---|---|---|---|
| Passive microwave sensors | TMI (TRMM); AMSR-E (Aqua); SSM/I (DMSP F13–F15); SSMIS (F16–F18); AMSU-B (NOAA-15–17); MHS (NOAA-18/19, MetOp-A/B); MWRI (FY-3B). **AMSR2, GMI and ATMS are not listed.** | 1998 onward. Three platforms in 1998–99, about 10 after 2007. Per-sensor dates are only in a figure. | DIRS-3 supports |
| Microwave retrievals | Imagers: NASA **GPROF 2004** (trmmopen). Sounders: NOAA NESDIS **MSPPS** (CLASS) until it was retired; **NASA GPROF from 1 Jan 2021**. | as stated | DIRS-3, DIRS-4 support |
| IR for motion | CPC's own full-resolution 4 km, 30-min composite of five geostationary satellites (Janowiak et al. 2001). It starts 1 Jan 1998, so no other source is used before 2000. GPM_MERGIR is not named. | 1998– | DIRS-3 supports |
| Snow/ice mask | NESDIS IMS 4 km daily maps | — | DIRS-3 supports |
| Land correction | CPC unified daily gauge analysis | — | DIRS-3 supports |
| Ocean correction | GPCP pentad merged analysis (Xie et al. 2003): 2.5°, calibrated to monthly GPCP, from CPC's GPCP_PEN folders | — | DIRS-3 supports |

Sources by column: [Xie et al. 2017, Table 1 and sec. 2](https://journals.ametsoc.org/view/journals/hydr/18/6/jhm-d-16-0168_1.xml); [C-ATBD Table 1, secs. 3–4, p. 9](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Precipitation-CMORPH/AlgorithmDescription_01B-23.pdf); [CDR Technical Note CDRP-RPT-1259, 2022](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Precipitation-CMORPH/TechnicalNote_01B-23.pdf). **Moderate after 2016:** the three sources that list sensors date from 2017–2018, and the 2022 note doesn't say which sensors GPROF now covers.

## Method and schedule

**Morphing:**
- Motion vectors come from cross-correlating consecutive 30-min IR images.
- Each sensor's microwave retrievals are inter-calibrated to TMI. Since TMI ended in April 2015, fixed tables are used instead.
- The retrievals are then moved forward and backward in time and blended.
- The Kalman filter is only a planned "second generation" feature ([C-ATBD sec. 7.1](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Precipitation-CMORPH/AlgorithmDescription_01B-23.pdf)).

**Bias correction:**
- Over land: PDF matching against CPC's daily gauges, in two steps. First a climatological step, then a 31-day real-time refinement.
- Over ocean: adjustment to the GPCP pentad analysis ([Xie et al. 2017](https://journals.ametsoc.org/view/journals/hydr/18/6/jhm-d-16-0168_1.xml)).

**Measured and computed:** the satellites measure brightness temperatures, and the gauges measure rain. Every rain rate in the CDR is computed: retrievals, morphing and correction.

**Schedule:** NCEI says it "is produced manually once a month at a latency of 3-4 months" ([NCEI](https://www.ncei.noaa.gov/access/metadata/landing-page/bin/iso?id=gov.noaa.ncdc:C00948)). June 2026 arrived on 11 Nov 2026, about 4.4 months after the month ended, and the record is about 5 months behind today.

**How it differs from other versions:**
- **The CDR** uses a fixed algorithm (CPC's operational code of 2009) and fixed input versions from Jan 1998. It comes as raw, bias-corrected and blended products.
- **V0.x / real-time CMORPH** has run since Dec 2002 with an evolving algorithm, satellite-only ([CPC README, 2012](https://ftp.cpc.ncep.noaa.gov/precip/CMORPH_V1.0/CMORPH_V1.0_README.txt); [Xie et al. 2017](https://journals.ametsoc.org/view/journals/hydr/18/6/jhm-d-16-0168_1.xml)).
- **CMORPH2** wasn't covered by this run's sources.

**DIRS-4 is supported:** the retrievals run on NASA's systems (and NESDIS's until 2020), outside CPC.

## Organizations

| Organization | Role |
|---|---|
| NOAA NWS/NCEP **CPC** | Produces it (principal investigator at CPC); makes the IR composite, the gauge analysis and the GPCP pentad; hands monthly packages to NCEI |
| NOAA NESDIS **NCEI** / **CDR Program** | Publisher, archive of record and distributor; the CDR Program Office is point of contact and keeps the C-ATBD and technical note |
| **CISESS** (cooperative institute) | Scientists from CISESS and NCEI "contributed to the development" of the CDR |
| **NASA** (GPROF) | Makes the microwave retrievals (all sensors since 2021) |
| NOAA **NESDIS** (MSPPS until 2020; IMS) | Made the sounder retrievals until 2020; makes the snow/ice maps |
| **GPCP** (via CPC's pentad product) | Ocean reference |
| **NOAA NODD**; AWS, Google, Microsoft | Serve the cloud copies |
| **NSF NCAR GDEX** | Holds a copy (d502002) |

Sources: [NCEI ISO record](https://www.ncei.noaa.gov/metadata/geoportal/rest/metadata/item/gov.noaa.ncdc:C00948/html), [NCEI news](https://www.ncei.noaa.gov/news/recording-global-precipitation-cmorph), [C-ATBD](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Precipitation-CMORPH/AlgorithmDescription_01B-23.pdf), [AWS registry](https://registry.opendata.aws/noaa-cdr-atmospheric/). **Moderate:** the funding route and any contractors weren't found.

## Gaps

- **Missing 30-min days at NCEI:** 18 of June 2026's 30-min days are missing at NCEI and its cloud copies, though CPC delivered them. Whether they are still being ingested is a question for NCEI (ncei.info@noaa.gov), and Part 4 can recheck.
- **Later sensors:** whether AMSR2, GMI or ATMS feed the CDR since 2017 isn't in any CDR document found. CPC and the CDR Program Office (cdr-ipt-cmorph@noaa.gov) hold the answer; Part 5 asks.
- **Cloud listings:** the 30-min and hourly folders on AWS and Azure weren't listed, because the sandbox refused those hosts from the shell.
- **Funding and contractors:** left to Part 3.

## Sources

- **NCEI:**
  - [Precipitation – CMORPH CDR product page](https://www.ncei.noaa.gov/products/climate-data-records/precipitation-cmorph)
  - [ISO record C00948](https://www.ncei.noaa.gov/access/metadata/landing-page/bin/iso?id=gov.noaa.ncdc:C00948)
  - [DOI 10.25921/w9va-q159](https://doi.org/10.25921/w9va-q159)
  - [ISO HTML](https://www.ncei.noaa.gov/metadata/geoportal/rest/metadata/item/gov.noaa.ncdc:C00948/html)
  - [news, Recording Global Precipitation: CMORPH](https://www.ncei.noaa.gov/news/recording-global-precipitation-cmorph)
  - [CDR flyer, 2019](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Precipitation-CMORPH/CDR_Flyer_01B-23.pdf)
  - file listings: [daily 1998/01](https://www.ncei.noaa.gov/data/cmorph-high-resolution-global-precipitation-estimates/access/daily/0.25deg/1998/01/), [daily 2026/06](https://www.ncei.noaa.gov/data/cmorph-high-resolution-global-precipitation-estimates/access/daily/0.25deg/2026/06/), [30-min 2026](https://www.ncei.noaa.gov/data/cmorph-high-resolution-global-precipitation-estimates/access/30min/8km/2026/), [30-min 2026/06](https://www.ncei.noaa.gov/data/cmorph-high-resolution-global-precipitation-estimates/access/30min/8km/2026/06/), [30-min 06/29](https://www.ncei.noaa.gov/data/cmorph-high-resolution-global-precipitation-estimates/access/30min/8km/2026/06/29/), [hourly 06/30](https://www.ncei.noaa.gov/data/cmorph-high-resolution-global-precipitation-estimates/access/hourly/0.25deg/2026/06/30/)
- **NOAA CDR Program:**
  - [C-ATBD CDRP-ATBD-0812, 2018](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Precipitation-CMORPH/AlgorithmDescription_01B-23.pdf)
  - [Technical Note CDRP-RPT-1259, 2022](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Precipitation-CMORPH/TechnicalNote_01B-23.pdf)
- **CPC:**
  - [/precip/CDR_CMORPH/](https://ftp.cpc.ncep.noaa.gov/precip/CDR_CMORPH/), [/precip/CMORPH_V1.0/](https://ftp.cpc.ncep.noaa.gov/precip/CMORPH_V1.0/) and its [README, 2012](https://ftp.cpc.ncep.noaa.gov/precip/CMORPH_V1.0/CMORPH_V1.0_README.txt)
  - Wayback snapshots: [2024-09-08](http://web.archive.org/web/20240908185954/https://ftp.cpc.ncep.noaa.gov/precip/CMORPH_V1.0/), [2025-04-21](https://web.archive.org/web/20250421054653/https://ftp.cpc.ncep.noaa.gov/precip/CMORPH_V1.0/CRT/8km-30min/), [2025-06-12](https://web.archive.org/web/20250612225951/https://ftp.cpc.ncep.noaa.gov/precip/CMORPH_V1.0/CRT/), [2026-01-05](https://web.archive.org/web/20260105222045/https://www.ftp.cpc.ncep.noaa.gov/precip/CMORPH_V1.0/)
- **Paper:** [Xie et al. 2017, J. Hydrometeor. 18](https://journals.ametsoc.org/view/journals/hydr/18/6/jhm-d-16-0168_1.xml), read via the NOAA repository PDF
- **GDEX:** [d502002](https://gdex.ucar.edu/datasets/d502002/), [d502003](https://gdex.ucar.edu/datasets/d502003/), [DataCite 10.5065/0EFN-KZ90](https://api.datacite.org/dois/10.5065/0EFN-KZ90)
- **Cloud:**
  - [AWS S3 listing](https://noaa-cdr-precip-cmorph-pds.s3.amazonaws.com/?list-type=2&prefix=data/daily/0.25deg/2026/)
  - [AWS registry](https://registry.opendata.aws/noaa-cdr-atmospheric/)
  - [Google Cloud bucket](https://console.cloud.google.com/storage/browser/noaa-cdr-precip-cmorph), via the GCS JSON API in the browser
  - [Azure listing](https://noaacdr.blob.core.windows.net/precip-cmorph?restype=container&comp=list&delimiter=/&prefix=data/daily/0.25deg/2026/06/)
  - [Microsoft AI for Earth NOAA CDR page](https://microsoft.github.io/AIforEarthDataSets/data/noaa-cdr.html)
  - [NOAA NODD dataset list](https://www.noaa.gov/nodd/datasets)
- **Other:** [GEE community catalog, CPC MORPH](https://gee-community-catalog.org/projects/cpc_morph/)
