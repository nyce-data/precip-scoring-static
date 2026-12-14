# How resilient is OSU's PRISM data site as the home of PRISM's precipitation grids (2026)?

**Not very, on the published record (moderate confidence).** All of PRISM's public file access (website, FTP and HTTPS file tree) resolves to one Oregon State University address, and the web service to a second address on the same campus network. Nothing is published about backups, an off-site copy, checksums, certification or a disaster recovery plan for these servers. Each new release overwrites the last. Outside copies protect only part of the record: **4 km daily and 4 km monthly** grids are current in Google Earth Engine (the monthly set runs from **1895**, which corrects the question's premise). **800 m** grids have no current outside copy apart from a community Earth Engine copy of the daily grids, and nobody publishes a check of any copy against OSU's files. The site has no documented outage or data loss, but it also has no documented major disruption, so that record proves little.

## Verdicts on the statements

| Statement | Verdict | Grids it applies to | Main evidence |
|---|---|---|---|
| RRS-1 two or more independent sites with verified copies | **Contradicted** for 800 m (current daily and all monthly); **partly supported** for 4 km (copies exist, none verified) | 4 km daily and monthly: partly; 800 m: no | [Earth Engine ANm](https://developers.google.com/earth-engine/datasets/catalog/OREGONSTATE_PRISM_ANm), [ANd](https://developers.google.com/earth-engine/datasets/catalog/OREGONSTATE_PRISM_ANd), [GDEX d382413](https://gdex.ucar.edu/datasets/d382413/) |
| RRS-2 checksum checks quarterly or more often | **Contradicted as published** (no checksums or fixity checks found) | all | [directory listings](https://data.prism.oregonstate.edu/time_series/us/an/800m/ppt/daily/2024/), [re3data](https://www.re3data.org/api/beta/repository/r3d100011304) |
| RRS-3 DR plan tested in past 2 years, documented results | **Not supported**: no plan found for NACSE; OSU-wide tests cover other systems | all | [OSU board IT report, Mar 2025](https://leadership.oregonstate.edu/sites/leadership.oregonstate.edu/files/2025-02/eagc-4a-it-ecosystem-security-including-risk-report.pdf) |
| RRS-5 survived a major disruption without data loss | **Not supported**: no major disruption documented to test it | all | [PRISM notices](https://prism.oregonstate.edu/notices/) |
| D-2 storage at end of life or a single point of failure | **Supported** (single point of failure, by inference); end-of-life: no evidence | all at OSU; strongest for 800 m and in-window releases | [ARIN RDAP](https://rdap.arin.net/registry/ip/128.193.34.4), [FTP readme](https://data.prism.oregonstate.edu/readme.txt) |
| D-3 access infrastructure fragile or unfunded | **Partly supported**: one listed systems person; funding is Part 4's subject | all | [NACSE staff](https://www.nacse.org/staff.html) |

## OSU's own storage

- **One address for the files (moderate).** prism.oregonstate.edu, which the readme names as the FTP server hostname, and data.prism.oregonstate.edu (a CNAME for prismweb.nacse.org) both resolve to 128.193.34.4. services.nacse.org (prismdataserv.nacse.org) resolves to 128.193.34.62. ARIN lists both in OSU's own 128.193.0.0/16 block ([ARIN RDAP](https://rdap.arin.net/registry/ip/128.193.34.4); [readme](https://data.prism.oregonstate.edu/readme.txt)). So the FTP tree and HTTPS tree are one server address, and the web service is a separate address on the same network. This shows network location, not hardware: one address can front several machines.
- **Who owns the machines, where they sit and how they are backed up: not published.** The College of Engineering's IT group offers "Research servers and disk space, acquired through an agreement between the researcher and the support group", and nightly backups for College file storage, but doesn't name NACSE ([COE IT services](https://it.engineering.oregonstate.edu/policies/services)). A 2008–09 NACSE proposal said NACSE and OSU would give "fully-backed up disk storage", too old to count ([NACSE proposal](https://gis.nacse.org/nwacc08/proposal/)).

## Copies

- **Earth Engine (4 km, current).** ANd runs 1981-01-01 to 2026-11-29 and ANm 1895-01-01 to 2026-11-01, both at 4638.3 m pixels and both naming PRISM / OREGONSTATE as producer ([ANd](https://developers.google.com/earth-engine/datasets/catalog/OREGONSTATE_PRISM_ANd); [ANm](https://developers.google.com/earth-engine/datasets/catalog/OREGONSTATE_PRISM_ANm)). **The question's "no copy holds the monthly series from 1895" is right for 800 m only.** Neither page describes checks against OSU's files. (High.)
- **GDEX d382413 (daily, 4 km and 800 m, to 2024-12-31).** GDEX calls it a "convenience-copy" in netCDF (10.28 TB), contributed by OR-STATE/NACSE ([GDEX](https://gdex.ucar.edu/datasets/d382413/)). DataCite names NACSE/OSU as creator and NCAR's Data Engineering and Curation Section as host, with no named person ([DataCite](https://api.datacite.org/dois/10.5065/MHPX-GW20)). So OSU made the copy; no refresh plan or checksum is published. GDEX's predecessor kept MD5 checks at ingest and dual copies in Cheyenne and Boulder (with 15 PB of disaster-recovery storage at the Mesa Lab) in 2019 ([RDA CoreTrustSeal assessment](https://www.coretrustseal.org/wp-content/uploads/2019/06/Research-Data-Archive-at-the-National-Center-for-Atmospheric-Research-NCAR.pdf)), context for the copy only.
- **The GDEX copy may already differ from OSU's files (low confidence).** 61 of OSU's 800 m daily precipitation files for April–July 2024 carry a 2026-10-30 12:13 timestamp, while the days on either side keep 2025 stamps (for example 20240331 at 2025-01-03, 20240801 at 2025-09-18) ([800 m listing](https://data.prism.oregonstate.edu/time_series/us/an/800m/ppt/daily/2024/)). No notice explains it. GDEX archived its copy on 2026-05-17 (Part 1 run), so for those days it may not match. A timestamp shows a rewrite, not necessarily changed values. 800 m daily only.
- **Community 800 m daily copy** at `projects/sat-io/open-datasets/OREGONSTATE/PRISM_800_DAILY`, kept by one individual's catalog; date range not stated ([gee-community-catalog](https://gee-community-catalog.org/projects/prism_daily/)).
- **Restoring OSU's files from copies** would need format conversion (netCDF or Earth Engine assets back to zipped COGs) and couldn't recover 800 m monthly or 2025–26 800 m data from any institution's copy. This is inference; no source discusses restoration.

## Fixity and certification

No checksum files appear beside the 4 km monthly 2024 or 800 m daily 2024 files ([4 km listing](https://data.prism.oregonstate.edu/time_series/us/an/4km/ppt/monthly/2024/); [800 m listing](https://data.prism.oregonstate.edu/time_series/us/an/800m/ppt/daily/2024/)). re3data's entry r3d100011304 has no certificate, empty quality-management and versioning fields, PID system "none", last updated 2026-08-27 ([re3data](https://www.re3data.org/api/beta/repository/r3d100011304)). No CoreTrustSeal, ISO 16363 or WDS listing was found. (Moderate: built on absence.)

## Disaster recovery

Nothing is published for NACSE, PRISM or the College. OSU-wide, the board was told in March 2025 that OSU had "Published the Business Continuity and Disaster Recovery Rule", that Banner ERP and student systems get quarterly failover tests, and that critical administrative systems moved to the state's Tier 3 data center in Salem in December 2024 ([OSU EAGC 4a, 2025](https://leadership.oregonstate.edu/sites/leadership.oregonstate.edu/files/2025-02/eagc-4a-it-ecosystem-security-including-risk-report.pdf)). In October 2024 OSU's security office ran a Mandiant-led cybersecurity tabletop exercise with over 50 people, an incident-response test rather than a restore test (same report, p. 4). The audit office confirmed in 2024 that OSU could recover "key IT systems" ([OARC 2024 report](https://leadership.oregonstate.edu/sites/leadership.oregonstate.edu/files/2025-01/eagc-3a-oarc-2024-final-progress-report.pdf)). None of this names NACSE's servers, and the rule itself isn't listed on OSU's security rules page ([OSU Security](https://security.oregonstate.edu/policies-and-rules)), so it doesn't count here.

## Track record

- **No outage, server move or data loss is published.** PRISM's 20 notices (2017-02-21 to 2026-09-08) and known-issues table record data fixes only ([notices](https://prism.oregonstate.edu/notices/); [known issues](https://prism.oregonstate.edu/issues/)). (Moderate: unannounced outages wouldn't appear there.)
- **Releases overwrite earlier ones by design**, 8 times for daily and 7 for monthly grids within a rolling 6-month window: "the older version is overwritten" ([FAQ](https://prism.oregonstate.edu/FAQ/); [Daly et al. 2021](https://www.prism.oregonstate.edu/documents/pubs/Daly2021_Challenges_Mapping_Precip_combined.pdf)). Corrections replaced precipitation grids in place on 2022-02-08, 2025-09-15 (stations dropped for Jan–Aug 2025 by a database error) and 2025-11-07 (2016–2019 months) ([2022](https://prism.oregonstate.edu/notices/notice_20220208.php); [Sept 2025](https://prism.oregonstate.edu/notices/notice_20250915.php); [Nov 2025](https://prism.oregonstate.edu/notices/notice_20251107.php)). Daily and monthly; both resolutions.
- **Prior versions:** PRISM says it keeps prior daily and monthly versions after a whole-variable remodel ([FAQ](https://prism.oregonstate.edu/FAQ/)), but the public folder holds only `daily_D1_201506` and `monthly_M2_201506`, dated 2019-10-23 ([prior_versions/ppt](https://data.prism.oregonstate.edu/prior_versions/ppt/)). The AN81→AN91 switch for daily grids came on 2021-01-01 ([PRISM datasets](https://www.prism.oregonstate.edu/documents/PRISM_datasets.pdf)).
- **2025 layout change:** COG replaced BIL and the old FTP layout was retired on 30 Sep 2025; the readme still says "Last updated 2025-03-27" and still describes the retired layout, though its file is stamped 2026-03-31 ([readme](https://data.prism.oregonstate.edu/readme.txt); [notice 2025-10-01](https://prism.oregonstate.edu/notices/notice_20251001.php)). The old `daily`, `monthly` and `time_series_archive` folders no longer appear in the public tree ([root listing](https://data.prism.oregonstate.edu/)), so the BIL files aren't served; whether OSU kept them isn't published. R package users moved to the new web service (issue closed 2025-10-02) ([ropensci/prism #135](https://github.com/ropensci/prism/issues/135)).
- **GPU rerun:** rerunning the whole record "can take weeks or months" now; the story doesn't say whether a rerun would replace or keep the published files ([OSU Engineering, 2026-07-23](https://engineering.oregonstate.edu/all-stories/prism-group-eyes-first-major-test-osus-new-nvidia-supercomputer)).

## Who runs it

NACSE's staff page lists one person in Technology Systems ("IT infrastructure", "System management") and two software engineers who build web interfaces ([NACSE staff](https://www.nacse.org/staff.html)). In 2021 another person held the systems role, and the current holder was listed for "Shared Servers" ([NACSE staff, 2021](https://web.archive.org/web/20210506160107/https://www.nacse.org/staff.html)). So the site appears to rest on one systems person, with no published backup arrangement. (Moderate.)

## Gaps

- Server ownership, building, backups and any off-site copy: not published. NACSE (Dylan Keon, Director) holds them; ask directly.
- The text and scope of OSU's Business Continuity and Disaster Recovery Rule: not online. OSU's Office of University Policy and Standards holds it.
- Whether OSU keeps superseded releases or the retired BIL files internally: not published. The PRISM Group holds this.
- Whether any copy is checked against OSU's files: not published by OSU, NCAR or Google.
- Why 61 of the April–July 2024 800 m daily files were rewritten on 2026-10-30: no notice; the PRISM Group holds the reason.
- No Wayback series of PRISM's pages was built in the time available, so unannounced past outages aren't dated.
- The research stopped at the planned time with these gaps open; the Reconciler didn't check every quoted figure for an earlier date.

## Sources

**PRISM / NACSE / OSU:**
[PRISM FAQ](https://prism.oregonstate.edu/FAQ/) ·
[PRISM data notices](https://prism.oregonstate.edu/notices/) ·
[Notice 2022-02-08](https://prism.oregonstate.edu/notices/notice_20220208.php) ·
[Notice 2025-09-15](https://prism.oregonstate.edu/notices/notice_20250915.php) ·
[Notice 2025-10-01](https://prism.oregonstate.edu/notices/notice_20251001.php) ·
[Notice 2025-11-07](https://prism.oregonstate.edu/notices/notice_20251107.php) ·
[PRISM known issues](https://prism.oregonstate.edu/issues/) ·
[PRISM datasets document](https://www.prism.oregonstate.edu/documents/PRISM_datasets.pdf) ·
[Daly et al. 2021, JTECH](https://www.prism.oregonstate.edu/documents/pubs/Daly2021_Challenges_Mapping_Precip_combined.pdf) ·
[data.prism root listing](https://data.prism.oregonstate.edu/) ·
[FTP readme (2025-03-27)](https://data.prism.oregonstate.edu/readme.txt) ·
[prior_versions/ppt](https://data.prism.oregonstate.edu/prior_versions/ppt/) ·
[4 km monthly 2024 listing](https://data.prism.oregonstate.edu/time_series/us/an/4km/ppt/monthly/2024/) ·
[800 m daily 2024 listing](https://data.prism.oregonstate.edu/time_series/us/an/800m/ppt/daily/2024/) ·
[NACSE staff page](https://www.nacse.org/staff.html) ·
[NACSE staff page, 2021 (Wayback)](https://web.archive.org/web/20210506160107/https://www.nacse.org/staff.html) ·
[NACSE 2008–09 proposal](https://gis.nacse.org/nwacc08/proposal/) ·
[OSU Engineering, PRISM and the NVIDIA supercomputer, 2026](https://engineering.oregonstate.edu/all-stories/prism-group-eyes-first-major-test-osus-new-nvidia-supercomputer) ·
[COE IT services](https://it.engineering.oregonstate.edu/policies/services) ·
[OSU EAGC 4a IT risk report, March 2025](https://leadership.oregonstate.edu/sites/leadership.oregonstate.edu/files/2025-02/eagc-4a-it-ecosystem-security-including-risk-report.pdf) ·
[OSU OARC 2024 progress report](https://leadership.oregonstate.edu/sites/leadership.oregonstate.edu/files/2025-01/eagc-3a-oarc-2024-final-progress-report.pdf) ·
[OSU Security policies and rules](https://security.oregonstate.edu/policies-and-rules)

**Copies, registries, network:**
[Earth Engine ANd](https://developers.google.com/earth-engine/datasets/catalog/OREGONSTATE_PRISM_ANd) ·
[Earth Engine ANm](https://developers.google.com/earth-engine/datasets/catalog/OREGONSTATE_PRISM_ANm) ·
[gee-community-catalog PRISM daily](https://gee-community-catalog.org/projects/prism_daily/) ·
[GDEX d382413](https://gdex.ucar.edu/datasets/d382413/) ·
[DataCite 10.5065/MHPX-GW20](https://api.datacite.org/dois/10.5065/MHPX-GW20) ·
[RDA CoreTrustSeal assessment, 2019](https://www.coretrustseal.org/wp-content/uploads/2019/06/Research-Data-Archive-at-the-National-Center-for-Atmospheric-Research-NCAR.pdf) ·
[RDA certified, NCAR news 2019](https://gdex.ucar.edu/news/research-data-archive-at-ncar-certified-as-a-coretrustseal-repository-by-the-world-data-system/) ·
[GDEX data policies](https://gdex.ucar.edu/about-gdex/data-policies/) ·
[re3data r3d100011304](https://www.re3data.org/api/beta/repository/r3d100011304) ·
[ARIN RDAP 128.193.34.4](https://rdap.arin.net/registry/ip/128.193.34.4) (with DNS lookups,) ·
[ropensci/prism issue #135](https://github.com/ropensci/prism/issues/135)
