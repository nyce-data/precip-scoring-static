# How resilient is JAXA's G-Portal as a home for GPM DPR Level 2 data?

**G-Portal is a weak home for DPR Level 2 data.** It is JAXA's own distribution portal for JAXA's own satellites, not a shared archive. Its DPR L2 record is split across versions: V08A only from 28 February 2026, V07A before that. JAXA publishes no evidence of verified second copies of Level 2 products, checksum checks, certification or a tested disaster recovery plan. Its access systems were rebuilt and went down repeatedly in 2024–2026. No notice reports any loss of DPR data. That supports RRS-5 only weakly and does not offset D-3. Overall confidence: moderate. The holdings findings come from JAXA's own catalogue and are high confidence.

## Criteria at a glance

| Statement | Finding | Confidence |
|---|---|---|
| RRS-1 (two independent sites hold verified copies) | **Not supported for DPR L2.** Master data (GPM L1A) had a tape copy at Hatoyama as of 2017, but L1+ products "follow each project policy". No verification is described. | moderate |
| RRS-2 (checksum checks quarterly or more often) | **Not supported.** Nothing is published, JAXA rated its own "Data Integrity" lowest in 2017, and it has no CoreTrustSeal or WDS status. | moderate |
| RRS-3 (DR plan tested in the past 2 years, documented) | **Not supported.** Site BCPs with earthquake drills exist; nothing covers the EO data systems. | moderate |
| RRS-5 (survived a major disruption without data loss) | **Weakly supported.** Many outages, none reporting DPR data loss. GCOM-W data has been inaccessible since 13 Nov 2026. | moderate |
| D-2 (end-of-life storage or single point of failure) | **Partly supported.** The 2026 platform is new, and a cloud move is under way. A single site is likely for L2 but not confirmed. | low–moderate |
| D-3 (access fragile or unfunded) | **Supported (fragile).** Long and repeated outages, a forced migration, and the legacy system shut early. Funding is not assessed here. | high |

## What G-Portal holds (holdings first)

- **V08 does not cover the whole record.** G-Portal's catalogue (CSW API, queried 5 Dec 2026) has 30,171 DPR Level 2 V08A records. The first is orbit 068113, 28 Feb 2026 ([G-Portal CSW](https://csw.gportal.jaxa.jp/csw?service=CSW&version=3.0.0&request=GetRecords&outputFormat=application/json&datasetId=12000000+12999999&sen=DPR&pslv=L2&prdver=08A&startTime=2014-03-08T00:00:00&endTime=2026-12-06T00:00:00&count=3)).
  - For the first DPR orbit (000144, 8 Mar 2014), Level 2 exists only as V07A, processed Jan 2022. Level 1B exists as both V07A and V08A; the V08A Level 1B files were reprocessed on 10 Apr 2026 ([G-Portal CSW, orbit 144](https://csw.gportal.jaxa.jp/csw?service=CSW&version=3.0.0&request=GetRecords&outputFormat=application/json&datasetId=12000000+12999999&sen=DPR&startTime=2014-03-08T22:00:00&endTime=2014-03-08T23:00:00&count=60)).
  - JAXA's supercomputer report says V08 reprocessing of "12 years data, approx 439TB" was "scheduled to start in FY2026" ([JSS annual report 2025](https://www.jss.jaxa.jp/en/ar/e2025/30023/)).
  - JAXA's DOI page gives "2014-03-08 to Present" with Version 08 "Available" ([JAXA DOI page, KuPR L2](https://eolp.jaxa.jp/GPM_DPR_KuPR_DU2.html)). That period covers the product across versions, not V08 alone. **High.**
- **Latest file:** `GPMCOR_DPR_2612042306_0039_072423_L2S_DD2_08A`, orbit 072423 (4–5 Dec 2026), processed 5 Dec 16:01 UTC ([G-Portal CSW](https://csw.gportal.jaxa.jp/csw?service=CSW&version=3.0.0&request=GetRecords&outputFormat=application/json&datasetId=12000000+12999999&sen=DPR&pslv=L2&prdver=08A&startTime=2026-12-03T00:00:00&endTime=2026-12-07T00:00:00&count=8&startIndex=208)). This is one orbit later than NASA's newest file in the Part 1 run.
  - By November 2026 only V08A is produced ([CSW, 1 Nov 2026](https://csw.gportal.jaxa.jp/csw?service=CSW&version=3.0.0&request=GetRecords&outputFormat=application/json&datasetId=12000000+12999999&sen=DPR&pslv=L2&startTime=2026-11-01T00:00:00&endTime=2026-11-01T01:00:00&count=20)).
  - Standard and near-real-time V08 DPR L2 were "now available" by 14 May 2026 ([G-Portal, 2026](https://www.gportal.jaxa.jp/notice/notice/view/1460?lang=en)).
  - Version 06 is "Not Available"; older versions are supplied on request ([JAXA GPM handbook v5.1, Wayback](https://www.eorc.jaxa.jp/GPM/doc/data_utilization/GPM_data_util_handbook_E.pdf)).
- **Kind of repository:** "a portal system allowing users to search, and download products acquired by JAXA's Earth observation satellite". It held 15 satellites, 751 products, 71,585,278 files and 2.86 PB ([G-Portal, 2026](https://www.gportal.jaxa.jp/?lang=en)). This is a producer's distribution site, not a shared archive. **High.**
- **Archive behind it:** SAOC runs master storage at Tsukuba Space Center ([JAXA/SAOC, WGISS-42, 2016](https://ceos.org/document_management/Working_Groups/WGISS/Meetings/WGISS-42/2_Tuesday%20(9.20)/2016.09.20_10.50_JAXA_Approach_on_Virtualization_and_Cloud_Computing.pdf)). In October 2025, G-Portal was moving "Tsukuba Space Center → AWS" Tokyo, a "2PB Data Migration". That figure is the data moved in 2025; the 2.86 PB above is the total held in Dec 2026, so the two are different measures at different dates. "The archive will still be kept offline at Tsukuba Space Centre" ([JAXA, WGISS-60 report](https://ceos.org/document_management/Working_Groups/WGISS/Meetings/WGISS-60/Presentations/2.3_Agency%20Report%20JAXA_Makoto%20NATSUISAKA_v1.pdf); [WGISS-60 minutes](https://ceos.org/document_management/Working_Groups/WGISS/Meetings/WGISS-60/WGISS-60%20Minutes%20and%20Actions)).

## Copies and cross-checks (RRS-1, D-2)

- JAXA's 2017 preservation policy keeps master data (raw, L0, ancillary) as a "Dual copy in two different geographical location". For GPM that means L1A and auxiliary data on disk at Tsukuba and LTO-4 tape at the Earth Observation Center, Hatoyama. Level 1 and higher products "Follow each Project policy" ([JAXA, WGISS-44, 2017](https://ceos.org/document_management/Working_Groups/WGISS/Meetings/WGISS-44/4.%20Thursday/2017.09.28_11.15_Long%20Term%20Archive_JAXA.pdf)).
  - So DPR L2 can be regenerated from the master data, but no second copy of the L2 files is described.
  - Tsukuba and Hatoyama are in the same region (Kantō), so even the master copies are not clearly independent for an earthquake. **Moderate.**
- JAXA's supercomputer archive holds disaster-recovery copies of ended missions: "in case of a major disruption of G-Portal, data can be recovered from JSS" ([JSS, 2024](https://www.jss.jaxa.jp/en/ar/e2024/27069/)). For GPM it holds only "GPM and auxiliary data (298 GB)", a tiny fraction of the approximately 439 TB of DPR products planned for V08 reprocessing ([JSS, 2025](https://www.jss.jaxa.jp/en/ar/e2025/30023/)).
- **Not found:** any comparison of JAXA's DPR L2 files with NASA PPS or GES DISC files, or any copy of JAXA's files at NICT, DIAS or Tellus. NASA's V08 copy is a separately processed copy, not a verified replica.

## Integrity and certification (RRS-2)

- No checksum, MD5 or fixity text appears in G-Portal's current user manual or its 2025 edition ([G-Portal manual](https://img.gportal.jaxa.jp/upload/COMMON/GPortalUserManual_en.pdf)).
- JAXA's 2017 maturity self-check puts "Data Integrity" in the "Level1 - Ad Hoc" column ([WGISS-44](https://ceos.org/document_management/Working_Groups/WGISS/Meetings/WGISS-44/4.%20Thursday/2017.09.28_11.15_Long%20Term%20Archive_JAXA.pdf); a layout reading).
- Not on CoreTrustSeal's current list; its only Japanese entry is the University of Tokyo's SSJDA ([CoreTrustSeal, 2026](https://amt.coretrustseal.org/certificates/)). Not in the WDS directory (updated 21 Oct 2026) ([WDS](https://worlddatasystem.org/members/member_directory/)). No re3data entry was found, and no ISO 16363 audit.
- Nothing published is a finding, not proof that no checks run.

## Recovery (RRS-3)

- JAXA has a business continuity plan at each site, with stockpiles and large-earthquake drills ([JAXA report 2024](https://www.jaxa.jp/about/iso/report/pdf/JAXA_2024.pdf); [2017](https://www.jaxa.jp/about/iso/report/pdf/JAXA_2017.pdf)).
- No plan for G-Portal or the EO data systems was found, and no DR test date or result.

## Systems and team (D-3)

- **Operator:** SAOC (Space Technology Directorate I). The 2016 slides said the then-next G-Portal's "contractor did choose on-premises" ([WGISS-42](https://ceos.org/document_management/Working_Groups/WGISS/Meetings/WGISS-42/2_Tuesday%20(9.20)/2016.09.20_10.50_JAXA_Approach_on_Virtualization_and_Cloud_Computing.pdf)). No contractor is named anywhere read.
- **Renewal, 1 Oct 2026** ([G-Portal notice 1502](https://www.gportal.jaxa.jp/notice/notice/view/1502?lang=en)):
  - new domains;
  - SFTP "only public key authentication";
  - CSW server (the machine interface; no other API);
  - web bulk download and most processing dropped;
  - new user registration and terms;
  - GCOM-C files older than 2.5 years only by request, a sign of offline storage.

## Track record (RRS-5)

- **2011 Tōhoku:** Tsukuba had seismic intensity 6-lower, with ceilings, pipes and air conditioning damaged. No source reports EO data loss ([JAXA President's briefing, Apr 2011](https://www.jaxa.jp/about/president/presslec/201104_j.html)). GPM launched in 2014.
- **2021–2025** ([G-Portal notices](https://www.gportal.jaxa.jp/?lang=en)):
  - an 8.5-hour web failure on 28 Jan 2021;
  - a Feb 2021 failure that left products unregistered. Recovery finished on 24 Mar 2021, and the notice says "No other unregistered products were found";
  - at least eight web failures on 2–18 Oct 2022, the longest about 2.2 days. JAXA blamed overload from registering reprocessed products and called the system "degraded";
  - a Dec 2023 failure, with recovery running to Sep 2024;
  - web and CSW stopped "for modification" from 18 Oct 2024 to 31 Mar 2025, with a stopgap "G-Portal Repo" ([Wayback](https://gportal.jaxa.jp/gpr/?lang=en));
  - FTP dropped;
  - a 25.75-hour all-services stop for bad weather in Sep 2025.
- **2026:**
  - the new web service was down 21–27 Oct (5.8 days), and the legacy system was shut early over "the current security environment" ([notice 1510](https://www.gportal.jaxa.jp/notice/notice/view/1510?lang=en));
  - this overlapped JAXA-wide "maintenance and safety checks" of "some JAXA websites and services" from 22 Oct, which name no system and no cause ([JAXA What's New, 2026](https://global.jaxa.jp/news/2026/index.html));
  - web and CSW were down 19–24 Nov, with SFTP up ([notice 1536](https://www.gportal.jaxa.jp/notice/notice/view/1536?lang=en));
  - GCOM-W L2-SMC V3 data for 2012–2026 has been inaccessible since 13 Nov ([notice 1534](https://www.gportal.jaxa.jp/notice/notice/view/1534?lang=en)).
- **Data loss:** no DPR data loss was reported in any of these.
- **5 Dec 2026 EORC outage:** on 18 Nov an intruder reached a public JAXA system serving "precipitation, meteorological" data, run by EORC and SAOC. Its web and FTP servers were stopped and 2,000 accounts leaked. JAXA found no evidence the EO data were accessed and gave no restoration date ([JAXA, 24 Nov 2026](https://global.jaxa.jp/press/2026/11/20261124-2_e.html)).
  - EORC's page still read "EORC Web and FTP service are temporarily unavailable" at 17:08 PST on 5 Dec ([EORC](https://www.eorc.jaxa.jp/GPM/en/index.html)).
  - JAXA names no system, so the link to EORC's outage is an inference. G-Portal stayed up. **Moderate.**

## Gaps

- **Unread V08 documents:** JAXA's V08 release notes and handbook v6.0 (EORC is down; retry when it returns).
- **V07A end date:** the last V07A L2 orbit was not queried (the CSW query timed out). Run a CSW query for `prdver=07A` over Jan–Mar 2026.
- **Copies:** where DPR L2 copies sit after the AWS move. Only JAXA (SAOC) holds this; ask via G-Portal support.
- **Contractor:** not named. Check the JETRO / p-portal.go.jp 落札 notices.
- **Outage causes:** not given for the Oct 2026 outage or the 2024–25 modification period.

## Sources

- [JAXA G-Portal, CSW catalogue queries (DPR L2 V08A, orbit 144, latest, 1 Nov 2026), 2026](https://csw.gportal.jaxa.jp/csw?service=CSW&version=3.0.0&request=GetRecords&outputFormat=application/json&datasetId=12000000+12999999&sen=DPR&pslv=L2&prdver=08A&startTime=2014-03-08T00:00:00&endTime=2026-12-06T00:00:00&count=3)
- [JAXA G-Portal, top page and data overview, 2026](https://www.gportal.jaxa.jp/?lang=en)
- [JAXA G-Portal, notices 1460, 1502, 1510, 1534, 1536, 2026](https://www.gportal.jaxa.jp/notice/notice/list?lang=en)
- [JAXA G-Portal, legacy top page (Wayback, Dec 2024)](https://gportal.jaxa.jp/gpr/?lang=en)
- [JAXA, G-Portal user manual, 2026](https://img.gportal.jaxa.jp/upload/COMMON/GPortalUserManual_en.pdf)
- [JAXA, DOI page GPM DPR KuPR L2](https://eolp.jaxa.jp/GPM_DPR_KuPR_DU2.html)
- [JAXA, GPM data utilization handbook v5.1 (Wayback)](https://www.eorc.jaxa.jp/GPM/doc/data_utilization/GPM_data_util_handbook_E.pdf)
- [JAXA JSS, GPM/DPR processing annual report 2025](https://www.jss.jaxa.jp/en/ar/e2025/30023/)
- [JAXA JSS, EO data backup annual report 2024](https://www.jss.jaxa.jp/en/ar/e2024/27069/)
- [JAXA/SAOC, WGISS-42 virtualization and cloud, 2016](https://ceos.org/document_management/Working_Groups/WGISS/Meetings/WGISS-42/2_Tuesday%20(9.20)/2016.09.20_10.50_JAXA_Approach_on_Virtualization_and_Cloud_Computing.pdf)
- [JAXA, WGISS-44 long-term archive, 2017](https://ceos.org/document_management/Working_Groups/WGISS/Meetings/WGISS-44/4.%20Thursday/2017.09.28_11.15_Long%20Term%20Archive_JAXA.pdf)
- [JAXA, WGISS-60 agency report, 2025](https://ceos.org/document_management/Working_Groups/WGISS/Meetings/WGISS-60/Presentations/2.3_Agency%20Report%20JAXA_Makoto%20NATSUISAKA_v1.pdf)
- [CEOS, WGISS-60 minutes, 2025](https://ceos.org/document_management/Working_Groups/WGISS/Meetings/WGISS-60/WGISS-60%20Minutes%20and%20Actions)
- [JAXA, press release on unauthorized access, 24 Nov 2026](https://global.jaxa.jp/press/2026/11/20261124-2_e.html)
- [JAXA EORC, GPM page (sorry page), 5 Dec 2026](https://www.eorc.jaxa.jp/GPM/en/index.html)
- [JAXA, President's press briefing, Apr 2011](https://www.jaxa.jp/about/president/presslec/201104_j.html)
- [JAXA, corporate report 2024](https://www.jaxa.jp/about/iso/report/pdf/JAXA_2024.pdf)
- [JAXA, corporate report 2017](https://www.jaxa.jp/about/iso/report/pdf/JAXA_2017.pdf)
- [CoreTrustSeal, current certified repositories, 2026](https://amt.coretrustseal.org/certificates/)
- [World Data System, member directory, Oct 2026](https://worlddatasystem.org/members/member_directory/)
