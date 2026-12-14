# How resilient is ORNL DAAC as a home for data in 2026?

**Short answer.** ORNL DAAC looks resilient on paper but is thinly documented now. In 2022 it held at least three record copies (two on-site RAID copies at Oak Ridge and an off-site AWS Glacier backup) plus a fourth in Earthdata Cloud (us-west-2), and it checked all copies against SHA256 hashes at least monthly. That design has not been restated since. Its CoreTrustSeal certificate **lapsed on 2025-03-29** and was not renewed, no disaster-recovery test has ever been published, and in more than 20 years of outages no data loss was reported. Confidence: moderate. The certification lapse is high confidence; the state of the copies in 2026 is the weakest part.

| Statement | Verdict | Why |
|---|---|---|
| RRS-1 "two or more geographically independent sites hold verified copies" | **Supported for 2022, unconfirmed for 2026** | Oak Ridge on-prem and AWS (Glacier and us-west-2) copies, checked monthly (2022). In 2026 the cloud holds almost everything and the on-prem pool still answers, but no source confirms the backups or the Glacier region. |
| RRS-2 "checksum checks quarterly or more often" | **Supported for 2022, unconfirmed since** | Monthly SHA256 fixity (2022); nothing newer. |
| RRS-3 "DR plan tested in the past 2 years with documented results" | **Not supported** | No test published. The plans are not public and are described only as "reviewed at least annually". |
| RRS-5 "has survived a major disruption without data loss" | **Partly supported** | Many outages since 2003, all losses of access, with no loss reported; one notice says outright "No data was lost". None was a site disaster. |
| D-2 "storage at end of life or a single point of failure" | **Contradicted for 2022; unresolved for 2026** | Several online copies and a storage refresh about every 5 years (2022). No current confirmation of a second-region copy. |
| D-3 "access infrastructure fragile or unfunded" | **Partly supported (fragile)** | THREDDS shut down, AppEEARS gap of 53 days, Single Pixel outage reported by a user in 2026, stale third-party copies. Funding is left to the A1 run. |

## Copies (RRS-1, D-2)

- **2022 design.** The DAAC's CoreTrustSeal self-assessment lists record copies "in at least three locations": the on-prem RAID data pool, an on-prem RAID backup and "An off-site backup maintained in AWS Glacier". It adds that for Earthdata Cloud data "a fourth copy is in S3 buckets in AWS West 2" ([ORNL DAAC, CoreTrustSeal assessment, 2022](https://www.coretrustseal.org/wp-content/uploads/2022/03/20220329-oak-ridge-national-laboratory-distributed-active-archive-center_final.pdf)). The Glacier copy replaced an ORNL Dropbox account on 1 January 2021; **its AWS region is not stated anywhere.** High confidence for 2022.
- **2026.** The DAAC had moved "over 98%" of its nearly 300 TB to Earthdata Cloud by September 2023, after doubling its archived volume in each of the two years before ([ORNL, 2023](https://www.ornl.gov/news/ornl-daac-marks-30-years-stewarding-nasa-terrestrial-ecology-data/)). On 2024-05-14 a DAAC scientist described two data pools running side by side, "our on-prem data pool at ORNL" and "our data pool on the AWS cloud" ([Earthdata Forum, 2024](https://forum.earthdata.nasa.gov/viewtopic.php?p=18993)). On 2026-12-03 the on-prem Daymet path at daac.ornl.gov still answered (Apache, redirect to Earthdata Login), so the on-prem pool still exists, but what is behind the login could not be seen ([ORNL DAAC on-prem path, checked 2026-12-03](https://daac.ornl.gov/daacdata/daymet/Daymet_Daily_V4R1/)). **No source after 2022 says the on-prem backup or the Glacier backup still exists.** The DAAC's current Submit Data page promises only "long-term, secure archiving including back-up and recovery" ([NASA Earthdata, 2026](https://www.earthdata.nasa.gov/centers/ornl-daac/submit-data)). Moderate confidence.
- **ORCA and LZARDS.** No source ties either NASA cloud backup service to ORNL DAAC or its ORNL_CLOUD collections. In 2023 LAADS DAAC listed both as long-term backups still "under evaluation" ([LAADS DAAC, 2023](https://www.earthdata.nasa.gov/s3fs-public/2023-05/LAADS%20DAAC%20Webinar%20_Final%20Presentation_4_26_23_0.pdf)). ORCA's own guide puts its backup bucket in a separate "Disaster Recovery" AWS account, with an example bucket in us-west-2 ([NASA ORCA docs](https://nasa.github.io/cumulus-orca/docs/developer/deployment-guide/deployment-s3-bucket)). NASA has since removed ORCA from its Cumulus ingest software: PR #4654 removes the "ORCA Backup" report type and was merged into master after the v22.5.1 release of 2026-11-23 ([NASA Cumulus, 2026](https://github.com/nasa/cumulus/pull/4654)). An extract of the changelog placed the change in v22.5.1 itself, but the release notes don't list it. This is a change since January 2025 that the A1 run should follow up. It says nothing about whether ORNL DAAC ever used ORCA.
- **Single Pixel tool.** Its guide says only that a routine "is executed on the Daymet server" ([ORNL DAAC, 2024](https://daac.ornl.gov/DAYMET/guides/Daymet_SPET.html)). The tool page and the DOI landing page give no storage location ([ORNL DAAC, 2025](https://daac.ornl.gov/cgi-bin/dsviewer.pl?ds_id=2361)). Its API worked on 2026-12-03 and labels the data Daymet V4 R1.
- **Google Earth Engine and Microsoft Planetary Computer.** Neither catalog describes checksums or any comparison with the ORNL DAAC original, so **no one is shown to check them**:
  - Earth Engine runs to 2025-12-31, but its catalog source still links the retired THREDDS catalog ([Google Earth Engine catalog](https://developers.google.com/earth-engine/datasets/catalog/NASA_ORNL_DAYMET_V4); [catalog source](https://github.com/google/earthengine-catalog/blob/main/catalog/NASA/NASA_ORNL_DAYMET_V4.jsonnet)).
  - Planetary Computer's daily copy (Zarr in Azure westeurope) still ends 2020-12-30 and its metadata has errors: it says it covers Hawaii only and cites another DOI ([Microsoft Planetary Computer](https://planetarycomputer.microsoft.com/api/stac/v1/collections/daymet-daily-na)).
  - Neither counts as a verified copy for RRS-1.

## Fixity and certification (RRS-2)

- **Fixity.** In 2022, "Fixity and consistency checks are run at least monthly" against the published SHA256 hashes, and record copies were moved to new storage with checksums at each refresh, about every 5 years ([ORNL DAAC, 2022](https://www.coretrustseal.org/wp-content/uploads/2022/03/20220329-oak-ridge-national-laboratory-distributed-active-archive-center_final.pdf)). No newer statement was found. Moderate confidence that this still holds.
- **CoreTrustSeal: lapsed, not renewed.** High confidence. Three sources agree:
  - re3data says "ORNL DAAC was CTS certified until 2025-03-29" ([re3data, 2025](https://www.re3data.org/repository/r3d100000037)).
  - CoreTrustSeal's Dataverse has ORNL DAAC records for the 2017–2019 and 2020–2022 requirements only, the second named "2025-03-29". LAADS DAAC, by contrast, has a 2023–2025 record valid to 2027 ([CoreTrustSeal Dataverse search](https://dataverse.nl/api/search?q=%22Oak%20Ridge%20National%20Laboratory%20Distributed%20Active%20Archive%20Center%22)).
  - CoreTrustSeal's live list of certified repositories on 2026-12-03 has no ORNL DAAC row. It does list ORNL's ARM Data Center (to 2028-06-18) and the NASA centers ASDC, GHRC, PO.DAAC, LAADS DAAC and SEDAC ([CoreTrustSeal, 2026](https://amt.coretrustseal.org/certificates/)).
  - **Conflict:** the DAAC's Earthdata page, updated 2026-12-02, still says "We are proud to be a CoreTrustSeal Certified Repository", with no date ([NASA Earthdata, 2026](https://www.earthdata.nasa.gov/centers/ornl-daac)). I take that page as out of date.
  - Whether a new application is in review is not published.
- **World Data System:** a Regular Member as of the directory dated 21 October 2026 ([WDS, 2026](https://worlddatasystem.org/members/member_directory/)).
- **ISO 16363:** no audit found.

## Disaster recovery (RRS-3)

- **No test date or result is published.** The 2022 assessment says ORNL's site disaster and continuity plans "cover the underlying infrastructure for the ORNL DAAC, including network connectivity, server rooms, and cybersecurity incident response". It says the DAAC's own DR and continuity-of-operations plans are CUI/OUO and "reviewed at least annually" by outside officials ([ORNL DAAC, 2022](https://www.coretrustseal.org/wp-content/uploads/2022/03/20220329-oak-ridge-national-laboratory-distributed-active-archive-center_final.pdf)). Reviewed is not tested. RRS-3 is not supported; a test may exist that isn't published.
- **Context, not about the DAAC:**
  - DOE's Inspector General found in December 2020 "a lack of progress related to development, implementation, and testing of contingency plans" at the sites it audited, ORNL among them. Across the four sites, contingency plans for 10 of the 17 systems reviewed were incomplete, and ORNL's computing-center DR plan was short on recovery detail. The report never mentions NASA or the DAAC, and its 2 recommendations' status isn't shown ([DOE OIG, 2020](https://www.energy.gov/sites/default/files/2020/12/f81/DOE-OIG-21-08.pdf); [Oversight.gov](https://www.oversight.gov/reports/audit/contingency-planning-efforts-information-technology-mission-support-systems-selected)).
  - NASA's Inspector General found in FY2023 that two NASA systems' contingency plans had not been tested as required; one was last tested in September 2017. The systems are not named ([NASA OIG IG-23-017, 2023](https://oig.nasa.gov/wp-content/uploads/2024/02/IG-23-017.pdf)).
  - NASA OIG's 2020 DAAC audit, which included fieldwork at ORNL, lists disaster recovery among DAAC duties but has no finding on ORNL DAAC contingency testing ([NASA OIG IG-20-011, 2020](https://oig.nasa.gov/wp-content/uploads/2024/02/IG-20-011.pdf)).

## Track record (RRS-5, D-3)

| Date | Event | Data loss? |
|---|---|---|
| 2003-06-14 | Planned equipment move; Web and FTP offline 4–12 h | not stated |
| 2007-01-25 | Disk-controller failure "caused corruption of the operating system disks"; multi-day website outage | not stated |
| 2008-03-15/16 | Planned electrical and cooling upgrade, building 5600 | not stated |
| 2010-06-12; 2011-04-18 to about 04-29 | ORNL-wide network maintenance; ORNL network outage took all external servers, THREDDS included, offline or slow | not stated |
| 2013-08-09; 2013-08-22 | MODIS tools moved after hardware problems; 1-hour upgrade outage | "No data was lost" (08-22) |
| 2018–19 shutdown | Daymet 2018 release delayed (NOAA inputs unavailable); the DAAC site stayed up (capture 2019-01-12) | none reported |
| 2022-07-28 to 09-27 | Daymet Monthly Latency withdrawn (missing Canadian inputs) | quality issue, not storage |
| By 2023-09-28 | Over 98% of about 300 TB in Earthdata Cloud | none reported |
| 2024-05-14 | Staff say on-prem and AWS data pools run in parallel and on-prem THREDDS "will be turned off in the next 12 months" | none reported |
| 2025-08-04 to 09-26 | AppEEARS could not serve Daymet "due to changes in accessing the source data" | access only |
| 2025-08-05 | THREDDS shut down (staff forum reply); old addresses now redirect to OPeNDAP behind a login | access only |
| 2026-05-15 to 05-18 | A user found daymet.ornl.gov down; no official notice | not stated |

Sources by row: ORNL DAAC News notices read through Wayback captures ([2003](https://daac-news.ornl.gov/content/ornl-daac-outage-june-14), [2007](https://daac-news.ornl.gov/content/hardware-failure-causes-web-site-downtime), [2008](https://daac-news.ornl.gov/content/ornl-outage-march-15-16), [2010](https://daac-news.ornl.gov/content/ornl-network-outage-612), [2011](https://daac-news.ornl.gov/content/ornl-network-outage), [2013-08-09](https://daac-news.ornl.gov/content/modis-tools-temporarily-unavailable), [2013-08-22](https://daac-news.ornl.gov/content/systems-upgrade-and-brief-outage), [2019](https://daac-news.ornl.gov/content/timeline-2018-daymet-update), [2022](https://daac-news.ornl.gov/content/access-daymet-monthly-latency-dataset-restored)); [Wayback capture of daac.ornl.gov, 2019-01-12](https://web.archive.org/web/20190112231908/https://daac.ornl.gov/); [ORNL, 2023](https://www.ornl.gov/news/ornl-daac-marks-30-years-stewarding-nasa-terrestrial-ecology-data/); [Earthdata Forum, 2024](https://forum.earthdata.nasa.gov/viewtopic.php?p=18993); [Earthdata alert history](https://www.earthdata.nasa.gov/data/alerts-outages/content/data-alert-history/22008) and [alert](https://www.earthdata.nasa.gov/data/alerts-outages/daymet-data-access-temporarily-disabled-appeears); Earthdata Forum threads on [THREDDS](https://forum.earthdata.nasa.gov/viewtopic.php?p=23795), [OPeNDAP in 2026](https://forum.earthdata.nasa.gov/viewtopic.php?t=7585) and [the 2026 outage](https://forum.earthdata.nasa.gov/viewtopic.php?p=26005).

**Reading.** Every event found was a loss of access, and none reports lost data. Only one notice says so outright, and the 2007 disk failure, the closest call, says nothing either way. No site-level disaster has tested the DAAC, so RRS-5 is only partly supported. Lack of a loss report is not proof of no loss. Moderate confidence.

## Gaps

- **Copies in 2026:** whether the on-prem backup and the Glacier copy still exist, and the Glacier region. ORNL DAAC holds this; it is in its CUI/OUO plans and would be restated in a new CoreTrustSeal application. Ask the DAAC's user services.
- **Certification:** whether a CoreTrustSeal application is in review. CoreTrustSeal publishes only approved certificates; the DAAC would know.
- **DR test results:** not public (CUI/OUO). NASA ESDIS and ORNL hold them; a FOIA request to NASA is the formal route.
- **Track record:** no dated notice of when on-prem distribution ended or when ORNL_CLOUD went live; the 2013 shutdown's effect is unknown; some archived notices were not read.

## Sources

**ORNL DAAC and NASA**
- [ORNL DAAC, CoreTrustSeal Requirements 2020–2022 assessment, 2022](https://www.coretrustseal.org/wp-content/uploads/2022/03/20220329-oak-ridge-national-laboratory-distributed-active-archive-center_final.pdf)
- [NASA Earthdata, Oak Ridge National Laboratory DAAC, 2026](https://www.earthdata.nasa.gov/centers/ornl-daac)
- [NASA Earthdata, ORNL DAAC: Submit Data, 2026](https://www.earthdata.nasa.gov/centers/ornl-daac/submit-data)
- [ORNL DAAC, on-prem Daymet path, response of 2026-12-03](https://daac.ornl.gov/daacdata/daymet/Daymet_Daily_V4R1/)
- [ORNL, ORNL DAAC marks 30 years stewarding NASA terrestrial ecology data, 2023](https://www.ornl.gov/news/ornl-daac-marks-30-years-stewarding-nasa-terrestrial-ecology-data/)
- [ORNL DAAC, Daymet Single Pixel Extraction Tool user guide, 2024](https://daac.ornl.gov/DAYMET/guides/Daymet_SPET.html)
- [ORNL DAAC, Daymet Single Pixel Extraction Tool landing page, 2025](https://daac.ornl.gov/cgi-bin/dsviewer.pl?ds_id=2361)
- [ORNL DAAC News notices, 2003–2022 (Wayback)](https://daac-news.ornl.gov/content/systems-upgrade-and-brief-outage)
- [NASA Earthdata, Data Alert History](https://www.earthdata.nasa.gov/data/alerts-outages/content/data-alert-history/22008)
- [NASA Earthdata, Daymet Data Access Temporarily Disabled in AppEEARS, 2025](https://www.earthdata.nasa.gov/data/alerts-outages/daymet-data-access-temporarily-disabled-appeears)
- [Earthdata Forum, Harmony and DayMet, 2025](https://forum.earthdata.nasa.gov/viewtopic.php?p=23795)
- [Earthdata Forum, Daymet OPENDAP, 2024](https://forum.earthdata.nasa.gov/viewtopic.php?p=18993)
- [Earthdata Forum, Where can I pull Daymet data? 2026](https://forum.earthdata.nasa.gov/viewtopic.php?t=7585)
- [Earthdata Forum, daymet.ornl.gov is down, 2026](https://forum.earthdata.nasa.gov/viewtopic.php?p=26005)
- [LAADS DAAC webinar, 2023](https://www.earthdata.nasa.gov/s3fs-public/2023-05/LAADS%20DAAC%20Webinar%20_Final%20Presentation_4_26_23_0.pdf)
- [NASA Cumulus, PR #4654 remove ORCA, 2026](https://github.com/nasa/cumulus/pull/4654)
- [NASA ORCA, deployment guide: S3 bucket](https://nasa.github.io/cumulus-orca/docs/developer/deployment-guide/deployment-s3-bucket)

**Certifiers and registries**
- [CoreTrustSeal, current certified repositories, read 2026-12-03](https://amt.coretrustseal.org/certificates/)
- [CoreTrustSeal Dataverse search for ORNL DAAC](https://dataverse.nl/api/search?q=%22Oak%20Ridge%20National%20Laboratory%20Distributed%20Active%20Archive%20Center%22)
- [re3data, ORNL DAAC r3d100000037, 2025](https://www.re3data.org/repository/r3d100000037)
- [World Data System, Member Directory, 2026](https://worlddatasystem.org/members/member_directory/)

**Oversight**
- [DOE OIG, DOE-OIG-21-08, 2020](https://www.energy.gov/sites/default/files/2020/12/f81/DOE-OIG-21-08.pdf) and [Oversight.gov entry](https://www.oversight.gov/reports/audit/contingency-planning-efforts-information-technology-mission-support-systems-selected)
- [NASA OIG, IG-23-017, 2023](https://oig.nasa.gov/wp-content/uploads/2024/02/IG-23-017.pdf)
- [NASA OIG, IG-20-011, 2020](https://oig.nasa.gov/wp-content/uploads/2024/02/IG-20-011.pdf)

**Copies held elsewhere**
- [Google Earth Engine, NASA/ORNL/DAYMET_V4](https://developers.google.com/earth-engine/datasets/catalog/NASA_ORNL_DAYMET_V4) and [catalog source](https://github.com/google/earthengine-catalog/blob/main/catalog/NASA/NASA_ORNL_DAYMET_V4.jsonnet)
- [Microsoft Planetary Computer, Daymet Daily North America](https://planetarycomputer.microsoft.com/api/stac/v1/collections/daymet-daily-na) (STAC record read through WebFetch)
