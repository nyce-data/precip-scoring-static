# How resilient is NODD as the home of MRMS QPE's record (noaa-mrms-pds)?

**Direct answer:** not very, on the evidence published. The CONUS 1-hour Pass 2 record in `noaa-mrms-pds` is complete at the day level and came through NCEP's 2024 College Park outages without lost hours. But it sits in one bucket, in one AWS region, and S3 versioning is not keeping earlier copies. NOAA has published no disaster recovery plan, no checksum schedule, no records schedule and no exit clause for it. For October 2020 to July 2022, the only other copy found is Iowa State's IEM archive, outside NOAA, which nobody checks against the bucket. **Overall confidence: moderate.** Several findings are absences of published evidence, which doesn't prove that no plan or check exists.

## Subcategory stances

| Subcategory (as worded) | Stance | Main evidence | Confidence |
|---|---|---|---|
| RRS-1 "two or more geographically independent sites hold verified copies" | **Contradicts** for Oct 2020–Jul 2022: one AWS region, and an unverified IEM copy checked on 3 sample days. **Partly supports** from 21 Jul 2022: NODD's Google and Azure copies exist, but nothing shows they are loaded independently or verified | registry YAML; Planetary Computer; IEM listings | moderate |
| RRS-2 "checksum checks quarterly or more often" | **Not supported.** The pipelines are "validated using checksums", at no stated frequency. Objects carry S3 checksums, but no schedule or manifest is published. Versioning is off | Willett et al. 2023; S3 version listing | moderate |
| RRS-3 "disaster recovery plan tested in the past 2 years with documented results" | **Not supported:** nothing published | searches of NOAA pages, slides, OIG, GAO | moderate |
| RRS-5 "has survived a major disruption without data loss" | **Supports, with limits.** All hours arrived during the April 2024 outage, and late but complete in June 2024. The March 2023 backfill left at least one missing hour (2021-06-15 08Z). The September 2025 rewrite replaced files with no prior version kept | NCO notices; bucket listings | moderate |
| D-2 "storage at end of life or a single point of failure" | **Supports** (single point of failure): one bucket and region holds the only NOAA copy of 2020–2022, with no versioning | as above | moderate |
| D-3 "access infrastructure fragile or unfunded" | **Partly supports.** NODD has no budget line. The contracts are "very low cost" with "no outyear costs" and end about 2029 if every option is used. No clause covers the holdings at the end. The IDP feed that pushes to AWS is being divested, with no published replacement for MRMS | NOAA slides; FY26–FY27 CJs; NCO apps page | moderate |

## Feed and copies (RRS-1, D-2)

- **Who loads the buckets.** NODD's Data Broker (CISESS at NC State) pulls data "from inside NOAA boundary" and sends it to all three cloud providers ([NOAA NODD FAQ](https://www.noaa.gov/big-data-project-frequently-asked-questions)).
  - NOAA's own paper says NODD reads from WCOSS, CLASS, PDA, RDHPCS and NCEP's FTPPRD, and transfers new data "to cloud holdings on all three cloud" providers through NiFi. It adds that data are "validated using checksums" ([Willett et al., 2023](https://repository.library.noaa.gov/view/noaa/59059/noaa_59059_DS1.pdf), p. 7).
  - NCO lists an IDP application, AWSPush, that moves data from IDP to AWS ([NCO apps](https://www.nco.ncep.noaa.gov/omb/apps/)).
  - No source names the MRMS-specific path, or says whether the Google and Azure MRMS copies come from NOAA separately or from AWS. **Not published.**
- **Single region.** The registry's source file lists one S3 bucket, `noaa-mrms-pds`, in `us-east-1`, plus an SNS topic. It is managed by NOAA, with delivery questions sent to the NODD team. Nothing covers replication or backup ([AWS Open Data Registry YAML](https://github.com/awslabs/open-data-registry/blob/main/datasets/noaa-mrms-pds.yaml)). NODD's data-docs repo has no MRMS folder ([nodd-data-docs](https://github.com/NOAA-Big-Data-Program/nodd-data-docs)). High confidence that nothing on replication is published.
- **Copies by period.** The Azure 1-hour Pass 2 collection starts 2022-07-21T20:00Z and is "delivered to Azure as part of" NODD ([Planetary Computer STAC](https://planetarycomputer.microsoft.com/api/stac/v1/collections/noaa-mrms-qpe-1h-pass2)).
  - The bucket's own object dates show real-time writing by 22 Jul 2022, and files for Oct 2020–Jun 2022 written in March 2023 ([S3 listing](https://noaa-mrms-pds.s3.amazonaws.com/?list-type=2&prefix=CONUS/MultiSensor_QPE_01H_Pass2_00.00/20201101/)).
  - So among NODD's copies, only AWS holds 2020–2022.
- **A copy outside NOAA for 2020–2022, new to this run.** Iowa State's IEM MTArchive holds CONUS 1-hour Pass 2 files written about an hour after each valid hour, so captured in real time. Each of 2020-11-15, 2021-06-01 and 2022-03-01 has 24 of 24 files ([MTArchive 2021-06-01](https://mtarchive.geol.iastate.edu/2021/06/01/mrms/ncep/MultiSensor_QPE_01H_Pass2/)).
  - IEM says it keeps "a select number of MRMS grib fields" back to 2014 ([IEM MRMS archives](https://mesonet.agron.iastate.edu/archive/mrms.php)).
  - The rest of the window is unchecked.
  - IEM's changelog plans "A rolling 30 day cache" for its hourly zips (6 Aug 2026). It doesn't say whether MTArchive is affected. The only comparison of copies found is one practitioner's byte match for a MESH file ([dynamical.org issue 1215](https://github.com/dynamical-org/reformatters/issues/1215)).
  - The checker also found a derived regional copy. NC State Climate Office's THREDDS server holds "MRMS Data for NC" as netCDF Pass 2 QPE, in month folders from 202010 to 202612, with 202106 absent. Its files were written in 2026, so it was converted later, from an unstated source ([NCSCO THREDDS](https://thredds.climate.ncsu.edu/thredds/catalog/mrms/nc/catalog.html)). It is a North Carolina subset, not the CONUS grid.
  - This qualifies the earlier runs' "only full record" for the period. Neither copy is NOAA's, and neither is verified against the bucket.
- **NSSL and NCEP.** NSSL's viewer keeps a rolling archive of operational products back to Oct 2020, and NCO distributes MRMS by SBN and LDM ([NSSL MRMS](https://mrms.nssl.noaa.gov/)). Whether NSSL keeps the GRIB2 QPE grids for 2020–2022: **not published.**

## Gaps in the CONUS 1-hour Pass 2 record

- **Day folders.** Every calendar day from 20201014 to 20261211 has a folder: 2250 folders, read in 500-folder chunks through WebFetch ([S3 listing](https://noaa-mrms-pds.s3.amazonaws.com/?list-type=2&prefix=CONUS/MultiSensor_QPE_01H_Pass2_00.00/&delimiter=/)).
- **Missing hour.** Folders are not always full: 2021-06-15 holds 23 files, and hour 08Z is missing ([listing 20210615](https://noaa-mrms-pds.s3.amazonaws.com/?list-type=2&prefix=CONUS/MultiSensor_QPE_01H_Pass2_00.00/20210615/)).
- **What was checked hour by hour.** About 20 days, mostly in 2024. All other days are unchecked.

## Integrity and record status (RRS-2)

- **No versioning.** The bucket's public version listing gives each object `VersionId` null and a single latest version, so S3 versioning is not keeping earlier copies ([version listing 20210615](https://noaa-mrms-pds.s3.amazonaws.com/?versions&prefix=CONUS/MultiSensor_QPE_01H_Pass2_00.00/20210615/), read in the browser).
  - The 2021-06-15 files, rewritten on 30 Sep 2025, carry a CRC32 full-object checksum and the STANDARD storage class.
  - The March 2023 files (2022-06-01) carry only an ETag and INTELLIGENT_TIERING ([version listing 20220601](https://noaa-mrms-pds.s3.amazonaws.com/?versions&max-keys=2&prefix=CONUS/MultiSensor_QPE_01H_Pass2_00.00/20220601/)). The 2025 upload therefore went through a different process.
  - Object lock can't be seen publicly.
- **Checksums.** Users can compare against the stored ETags and checksums. No manifest, check frequency or check results are published.
- **Record or copy.** The sources disagree:
  - NOAA's paper says "NODD is not a data archive" (Willett et al., 2023, p. 2).
  - The FAQ calls NODD data "authoritative and trusted data from NOAA" ([FAQ](https://www.noaa.gov/big-data-project-frequently-asked-questions)).
  - No NARA or NOAA schedule found names MRMS grids, NODD or cloud copies. NWS's 2005 schedule, item 1301-02, sends some model output to NCDC, and its "all other data" are deleted two years after the run ([N1-370-04-003](https://www.archives.gov/files/records-mgmt/rcs/schedules/departments/department-of-commerce/rg-0370/n1-370-04-003_sf115.pdf)).
  - In practice the bucket is a dissemination copy with no scheduled retention. Low–moderate confidence.

## Recovery (RRS-3)

- **No plan found.** No disaster recovery or continuity plan, test, FISMA system ID or SLA for NODD's buckets was found, in NOAA's NODD pages, slides, the 2022 Cloud Action Plan ([NOAA, 2022](https://sciencecouncil.noaa.gov/wp-content/uploads/2023/09/NOAA-Cloud-Action-Plan-V1_041922.pdf)) or oversight searches.
- **NESDIS's rule may not reach NODD.** NESDIS's own procedure requires annual contingency-plan tests for its FISMA systems ([NQP 3406](https://www.nesdis.noaa.gov/s3/2021-08/NQP_Series_3406_NESDIS%20Contingency%20Planning%20Policy%20and%20Procedures_March_2015.pdf)), but NODD sits in NOAA's OCIO.
- **Related: NESDIS's cloud archive.** The 2022 DAARWG review of NESDIS's cloud archive asked for an exit strategy and an on-premises disaster-recovery copy ([SAB DAARWG, 2022](https://repository.library.noaa.gov/view/noaa/61393/noaa_61393_DS1.pdf)). That concerns NESDIS's archive, not NODD.

## Agreements, money and staff (D-3)

- **Contract terms.** The 2019 contracts are a "2 year base IDIQ Contract, 4x2 option periods", with options added "in response to Industry and NOAA comments regarding commitment" and a NOAA allocation of "NLT 5 PB" ([NOAA OCIO, EGU 2020](https://presentations.copernicus.org/EGU2020/EGU2020-12386_presentation.pdf)).
  - 1 Oct 2022 was "start of year four of ten", and the contracts are "Very low cost … with no outyear costs" ([Keown, NODD, 2023](https://www.weather.gov/media/climateservices/CPASW/2023/Thursday/Keown-NODD-CPASW.pdf)).
  - That puts the last option's end at about September 2029 (computed).
  - **No clause on data retention or holdings at contract end is published.**
- **Award records.** USAspending and SAM.gov records for the contracts were not found (3 queries each).
- **Budget line.** None of its own for NODD in the FY26 or FY27 CJs; NODD sits within OCIO ([FY27 CJ](https://www.noaa.gov/sites/default/files/2026-04/FY2027-NOAA-CJ-Submission.pdf)).
- **Staff in 2023.** A program manager and two NOAA staff, plus the CISESS/NCSU Data Broker team.
- **IDP move.** NWS "will begin divesting in IDP" in FY26, moving applications to the "DIS Cloud" ([FY26 CJ](https://www.noaa.gov/sites/default/files/2025-06/NOAA%20FY26%20Congressional%20Justification.pdf)). In FY27 it continues to "the commercial cloud" (FY27 CJ).
  - IDP's availability fell "below 99 percent" from FY 2018, and its 2020 plan moved only the "MRMS Development Environment" to public cloud ([NWS ODIS, 2020](https://www.weather.gov/media/wrn/NOAA-NWS-ODIS-Future-Needs-of-IDP.pdf)).
  - Since AWSPush runs on IDP, the MRMS feed's path after divestment is **not published.** That is a D-3 risk, and a D-2 risk if the feed breaks unnoticed.

## Track record (RRS-5)

| Date | Event | Data lost? |
|---|---|---|
| Apr 2015 – 4 May 2019 | CRADAs (AWS, Google, IBM, Microsoft, OCC), then contracts from autumn 2019 ([NOAA NODD about](https://www.noaa.gov/nodd/about)) | not published |
| Mar 2023 | Backfill of Oct 2020–Jun 2022 (NWS: "backfilling MRMS to Fall 2020") ([NWS office hours](https://www.weather.gov/media/wrn/NWS_NODD_AWS_Office_Hours_Notes.pdf)) | 2021-06-15 08Z missing |
| 2 Apr 2024 | Six-hour NWS circuit outage at College Park ([GovExec](https://www.govexec.com/technology/2024/04/nws-says-partial-circuit-failure-caused-network-outage/395527/)) | none in the bucket (24/24) |
| 15–24 Apr 2024 | College Park data-center outage. NCO: CONUS QPE "continues to not update on MRMS … linked to the College Park Data Center Outage" ([NCO ADMSDM](https://mesonet.agron.iastate.edu/api/1/nwstext/202404171021-KWNO-NOUS42-ADMSDM)). A CONDUIT user saw data "flowing in full again on the 19th". NCO declared services restored at 0258Z on 24 Apr ([CONDUIT list](https://support.unidata.ucar.edu/archives/conduit/msg01255.html)): one feed against all services | none: the bucket got all files on time |
| 24–25 Jun 2024 | Second College Park outage ([IEM news](https://mesonet.agron.iastate.edu/onsite/news.phtml?id=1465)) | none; files up to about 1.5 h late |
| Aug–1 Sep 2025 | NEXRAD Level II moved to `unidata-nexrad-level2` "at the request of the AWS Open Datasets team" ([Unidata](https://mailinglists.unidata.ucar.edu/archives/data-service-announce/2025/msg00005.html)) | not published |
| 30 Sep – 1 Oct 2025 | Unannounced rewrite of some 2020–2021 MRMS files; no versions kept | unknown |

**Why the April 2024 bucket stayed whole is unexplained.** It kept receiving files while NCEP's own MRMS server did not. This suggests the bucket feed doesn't depend on NCEP's College Park web server, but no source says so. The May 2026 outage is covered in MRMS Part 4.

## Gaps and next steps

- **MRMS feed path and copy independence.** NODD holds this (nodd@noaa.gov, or the Data Broker's metrics portal at nodd.ncics.org, which needs a login).
- **Hour-level completeness of the whole record.** It can be counted from the S3 listing. The sandbox refuses `noaa-mrms-pds.s3.amazonaws.com` to scripts.
- **IEM coverage of 2020–2022 beyond 3 days.** MTArchive rate-limited the run (HTTP 429).
- **Contract records and any exit clause.** Ask through FPDS, or a FOIA request to NOAA Acquisition and Grants.
- **The cause of the 2025 rewrite.** Ask NODD.
- **Earlier copies to update.** If the MRMS Part 1 answer is copied in `query_answers`, its "only full record" wording now needs the IEM qualification.

## Sources

- [NOAA, NODD FAQ](https://www.noaa.gov/big-data-project-frequently-asked-questions)
- [NOAA, Evolution of the NODD Program](https://www.noaa.gov/nodd/about)
- [Willett et al., NOAA Open Data Dissemination, 2023](https://repository.library.noaa.gov/view/noaa/59059/noaa_59059_DS1.pdf)
- [Keown, NODD Overview, CPASW 2023](https://www.weather.gov/media/climateservices/CPASW/2023/Thursday/Keown-NODD-CPASW.pdf)
- [NOAA OCIO, EGU 2020 presentation](https://presentations.copernicus.org/EGU2020/EGU2020-12386_presentation.pdf)
- [AWS Open Data Registry, noaa-mrms-pds.yaml](https://github.com/awslabs/open-data-registry/blob/main/datasets/noaa-mrms-pds.yaml)
- [NOAA, nodd-data-docs repository](https://github.com/NOAA-Big-Data-Program/nodd-data-docs)
- [noaa-mrms-pds S3 day-folder listing](https://noaa-mrms-pds.s3.amazonaws.com/?list-type=2&prefix=CONUS/MultiSensor_QPE_01H_Pass2_00.00/&delimiter=/)
- [noaa-mrms-pds listing 20210615](https://noaa-mrms-pds.s3.amazonaws.com/?list-type=2&prefix=CONUS/MultiSensor_QPE_01H_Pass2_00.00/20210615/)
- [noaa-mrms-pds listing 20201101](https://noaa-mrms-pds.s3.amazonaws.com/?list-type=2&prefix=CONUS/MultiSensor_QPE_01H_Pass2_00.00/20201101/)
- [noaa-mrms-pds version listing 20210615](https://noaa-mrms-pds.s3.amazonaws.com/?versions&prefix=CONUS/MultiSensor_QPE_01H_Pass2_00.00/20210615/)
- [noaa-mrms-pds version listing 20220601](https://noaa-mrms-pds.s3.amazonaws.com/?versions&max-keys=2&prefix=CONUS/MultiSensor_QPE_01H_Pass2_00.00/20220601/)
- [Microsoft Planetary Computer, noaa-mrms-qpe-1h-pass2](https://planetarycomputer.microsoft.com/api/stac/v1/collections/noaa-mrms-qpe-1h-pass2)
- [IEM MTArchive 2021-06-01](https://mtarchive.geol.iastate.edu/2021/06/01/mrms/ncep/MultiSensor_QPE_01H_Pass2/)
- [IEM, MRMS archives](https://mesonet.agron.iastate.edu/archive/mrms.php)
- [NC State Climate Office, THREDDS catalog mrms/nc](https://thredds.climate.ncsu.edu/thredds/catalog/mrms/nc/catalog.html)
- [dynamical.org, reformatters issue 1215](https://github.com/dynamical-org/reformatters/issues/1215)
- [NSSL, MRMS](https://mrms.nssl.noaa.gov/)
- [NCO, Applications and Services](https://www.nco.ncep.noaa.gov/omb/apps/)
- [NOAA FY2026 Congressional Justification](https://www.noaa.gov/sites/default/files/2025-06/NOAA%20FY26%20Congressional%20Justification.pdf)
- [NOAA FY2027 Congressional Justification](https://www.noaa.gov/sites/default/files/2026-04/FY2027-NOAA-CJ-Submission.pdf)
- [NOAA Cloud Action Plan V1, 2022](https://sciencecouncil.noaa.gov/wp-content/uploads/2023/09/NOAA-Cloud-Action-Plan-V1_041922.pdf)
- [NESDIS NQP 3406 Contingency Planning, 2015](https://www.nesdis.noaa.gov/s3/2021-08/NQP_Series_3406_NESDIS%20Contingency%20Planning%20Policy%20and%20Procedures_March_2015.pdf)
- [NOAA SAB DAARWG report on the NESDIS Common Cloud Framework, 2022](https://repository.library.noaa.gov/view/noaa/61393/noaa_61393_DS1.pdf)
- [NARA, NWS schedule N1-370-04-003](https://www.archives.gov/files/records-mgmt/rcs/schedules/departments/department-of-commerce/rg-0370/n1-370-04-003_sf115.pdf)
- [NWS, NODD AWS Office Hours notes](https://www.weather.gov/media/wrn/NWS_NODD_AWS_Office_Hours_Notes.pdf)
- [NWS ODIS, Future Needs of the Integrated Dissemination Program, 2020](https://www.weather.gov/media/wrn/NOAA-NWS-ODIS-Future-Needs-of-IDP.pdf)
- [Unidata CONDUIT list, relayed NCO notice of 24 Apr 2024](https://support.unidata.ucar.edu/archives/conduit/msg01255.html)
- [NCO ADMSDM, 17 Apr 2024](https://mesonet.agron.iastate.edu/api/1/nwstext/202404171021-KWNO-NOUS42-ADMSDM) (via IEM's NWS text archive)
- [GovExec, NWS circuit failure, Apr 2024](https://www.govexec.com/technology/2024/04/nws-says-partial-circuit-failure-caused-network-outage/395527/)
- [IEM news, 24 Jun NWS Data Outage](https://mesonet.agron.iastate.edu/onsite/news.phtml?id=1465)
- [Unidata, Changes to NOAA NEXRAD AWS Archive, 2025](https://mailinglists.unidata.ucar.edu/archives/data-service-announce/2025/msg00005.html)
