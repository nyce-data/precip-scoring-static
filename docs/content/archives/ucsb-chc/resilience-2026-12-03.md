# How resilient is data.chc.ucsb.edu as the home of CHIRPS v3 Daily (RNL and SAT) in 2026?

**On the published record, not very (moderate confidence).** data.chc.ucsb.edu runs on UC Santa Barbara's own campus network, and nothing published shows a second site, checksums, certification or a tested disaster recovery plan. CHC's own wiki last described its storage as one 2014 server holding CHIRPS plus one backup server, both in the Earth Research Institute's (ERI) server room. Outside copies on AWS and Google lower the risk for **final RNL** and somewhat for **final SAT**, but none is checked against CHC's files by checksum. **Preliminary SAT** has one rounded copy. The site's track record shows a week-long slowdown in April 2026, a reorganization in 2025 and a 2015 server compromise, with no data loss reported. Unless noted, each finding covers both RNL and SAT, since they share one server.

## Verdicts

| Statement (as worded) | Final RNL | Final SAT | Preliminary SAT |
|---|---|---|---|
| RRS-1 two or more geographically independent sites hold *verified* copies | Partly: 4 independent copies, none verified by checksum | Not supported: 2 copies (WFP, Earth Engine), unverified | Not supported: 1 rounded copy (dynamical.org), checked once by sample |
| RRS-2 checksum checks quarterly or more often | Contradicted as published | Contradicted as published | Contradicted as published |
| RRS-3 DR plan tested in the past 2 years with documented results | Not supported | Not supported | Not supported |
| RRS-5 survived a major disruption without data loss | Partly supported | Partly supported | Partly supported (2025 publication gaps) |
| D-2 storage at end of life or a single point of failure | Supported (inference) | Supported (inference) | Supported (inference) |
| D-3 access infrastructure fragile or unfunded | Partly supported | Partly supported | Partly supported |

"Contradicted as published" means no checksum or fixity check is published, which isn't proof none is run. The rows draw on the findings below.

## CHC's own storage (D-2)

- **On campus, not in a cloud (high).** data.chc.ucsb.edu resolves to 128.111.100.31 ([Google Public DNS, 2026](https://dns.google/query?name=data.chc.ucsb.edu&rr_type=A&ecs=)). That address is in UCSB's own 128.111.0.0/16 block, registered to UCSB's Office of Information Technology with no sub-allocation ([ARIN RDAP, 2026](https://rdap.arin.net/registry/ip/128.111.100.31)). CHC's wiki is a CNAME to wikyd.eri.ucsb.edu (128.111.100.97), on ERI's network ([Google Public DNS, 2026](https://dns.google/query?name=wiki.chc.ucsb.edu&rr_type=A&ecs=)).
- **The last storage description is old (moderate).** CHC's internal wiki was saved by the Wayback Machine in 2024–2025, but its content dates mostly from 2014–2017. Its storage map puts CHIRPS at "ubu:/raidb/r.r/CHIRPS" and warns the location "is subject to change without notice" ([CHC wiki, Auto_mounts](https://web.archive.org/web/20250401170602/https://wiki.chc.ucsb.edu/Auto_mounts)).
  - Ubu sits in the "EH ERI server room". It was bought in April 2014 with a three-year warranty and ran CentOS 6.3 ([CHC wiki, Ubu](https://web.archive.org/web/20240728110151/https://wiki.chc.ucsb.edu/Ubu)).
  - The one backup server named is Rebus: CentOS 6.7, "16TB, RAID6". It moved to "the ERI sixth floor server room on June 21st, 2016", was due to move to the North Hall Data Center, and had two failed drives replaced by ERI in August 2017 ([CHC wiki, Rebus](https://web.archive.org/web/20250402085142/https://wiki.chc.ucsb.edu/Rebus)).
  - No off-site copy is named. If these machines still hold CHIRPS v3, they are long past end of life. No source says what runs in 2026, so D-2 rests on inference: one campus site, the last documented backup in the same building, and no published replica.
- **Campus IT policies don't name CHC.** GRIT, the IT group for ERI and Geography, says data on its servers "is copied to various backup servers on a routine basis", with backups kept about a year ([GRIT policies](https://grit.ucsb.edu/policies)). UCSB IT says UC's IS-12 disaster recovery policy began rolling out in fiscal year 2022 ([UCSB IT, Disaster recovery](https://it.ucsb.edu/security/compliance/disaster-recovery)). Neither names CHC, so neither is counted.
- **Mirrors.** The data site invites users to mirror products by rsync but names no mirror ([CHC data site](https://data.chc.ucsb.edu/)), and none was found.

## Outside copies (RRS-1)

- **Where they are (high):**
  - **WFP on Source Cooperative:** RNL and SAT daily COGs, float32 with nodata −9999, in AWS eu-central-1. The same files are "served live from the HDC STAC API" (WFP's Humanitarian Data Cube). In the 28 days to 3 Dec 2026, the RNL set served 4.8 TB in 2,832,600 downloads ([WFP, RNL](https://source.coop/wfp/chirps-rnl-daily); [WFP, SAT](https://source.coop/wfp/chirps-sat-daily)).
  - **dynamical.org:** final RNL from 1981 and preliminary SAT from 2025-01-01, in `s3://dynamical-ucsb-chc-chirps/`, AWS us-west-2. Values "have been rounded in their binary floating point representation" ([dynamical.org, preliminary](https://dynamical.org/catalog/ucsb-chc-chirps-analysis-preliminary/); [STAC, final](https://stac.dynamical.org/ucsb-chc-chirps-analysis-final/collection.json)).
  - **Earth Engine:** RNL and SAT to 2026-10-31. Google doesn't publish the storage region or the stored precision ([Earth Engine STAC, RNL](https://earthengine-stac.storage.googleapis.com/catalog/UCSB-CHC/UCSB-CHC_CHIRPS_V3_DAILY_RNL.json)). Climate Engine's CHIRPS RNL and SAT pages read the Earth Engine assets, so they are not extra copies ([Climate Engine](https://climateengine.org/datasets/climatehydrology/chirpsrnl_daily_4800/)).
  - **Hugging Face:** final RNL only, 1981-01-01 to 2026-10-31, stored as int16 in 0.1 mm units. It "differs from the source GeoTIFF by at most 0.05 mm" ([Hugging Face card](https://huggingface.co/datasets/aaguilar90/chirps-v3-daily-rnl)).
- **Verification (moderate).**
  - dynamical.org's preliminary SAT report (2026-09-15) says "Values match the source files exactly" after unit conversion ([dynamical.org validation, preliminary](https://dynamical.org/catalog/ucsb-chc-chirps-analysis-preliminary/validation/)). This is a one-off sample check, and the same site says the values are rounded. The two statements read as a close match, not a bit-for-bit copy.
  - The final RNL report (2026-09-15) finds every day from 1981-01-01 to 2026-08-31 present, "with no gaps anywhere in the 45-year record". It checks against NOAA GEFS, not CHC's files ([dynamical.org validation, final](https://dynamical.org/catalog/ucsb-chc-chirps-analysis-final/validation/)). Its download code checks only the grid shape, with no hash ([dynamical-org/reformatters](https://github.com/dynamical-org/reformatters/blob/main/src/reformatters/ucsb_chc/chirps/region_job.py)).
  - WFP, Earth Engine and Hugging Face state no check. No WFP ingestion code was found ([WFP-VAM on GitHub](https://github.com/orgs/WFP-VAM/repositories?q=chirps)).
- **Could CHC restore from them?** Only WFP keeps CHC's float32 GeoTIFF form, and even its files are reformatted as COGs. dynamical.org's copy is rounded and Hugging Face's is quantised, so neither gives back the original files. No copier says it would supply files back to CHC.

## Fixity and certification (RRS-2)

- **No published checksums (moderate).** The listings of the daily, final/rnl, final/rnl/2025 and final/sat folders show only .tif files and folders, and the daily readme names no checksum ([v3 daily listing](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/); [final/rnl/2025](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/rnl/2025/)). The prelim folders and the SAT year folders weren't opened.
- **No certification.** CHC's re3data entry, "Climate Hazards Center Data Archive", was last updated in 2021 and lists no certificate ([re3data r3d100012113](https://www.re3data.org/api/v1/repository/r3d100012113)). CHC isn't in the World Data System member list of 14 November 2023 ([WDS, 2023](https://worlddatasystem.org/wp-content/uploads/2023/11/Membership-PDF-14-November-2023.pdf)). No CoreTrustSeal or ISO 16363 record was found.

## Disaster recovery (RRS-3)

No CHC or UCSB disaster recovery plan, test or result covering these servers was found. UCSB's IS-12 guidance, which says backups "must be periodically tested", isn't shown to apply to CHC ([UCSB IT](https://it.ucsb.edu/security/compliance/disaster-recovery)). Nothing is published, which isn't proof that no plan exists.

## Track record (RRS-5, D-3)

- **April 2026 slowdown.** "There is currently an issue on CHC servers that is slowing data download speed and response (as of April 7th, 2026)" ([CHC data page, 2026-04-10](https://web.archive.org/web/20260410232959/https://chc.ucsb.edu/data)). Then "Attention (April 13th, 2026): Data download speeds are back to normal" ([CHC data page, 2026-04-20](https://web.archive.org/web/20260420035853/https://www.chc.ucsb.edu/data)). No cause or data loss is stated.
- **2025 reorganization, not an August notice.** Root-page copies from July, August and September 2025 say "CHC's data reorganization has been completed". The rsync host then was `chc-data-out.chc.ucsb.edu::chc-out`; now it is `data.chc.ucsb.edu::chc` ([data site, 2025-07-05](https://web.archive.org/web/20250705225142/https://data.chc.ucsb.edu/); [2025-08-01](https://web.archive.org/web/20250801132657/https://data.chc.ucsb.edu/)). No August 2025 maintenance notice appears on any saved page.
- **Older addresses.** The old FTP path was `ftp.chc.ucsb.edu /pub/org/chg/...` ([CHC wiki FAQ](https://wiki.chc.ucsb.edu/CHIRPS_FAQ)), and ftp.chg.ucsb.edu no longer exists (NXDOMAIN). No page dates the move. An R package's maintainer blamed broken links on "CHC moving its data" ([rOpenSci chirps #41](https://github.com/ropensci/chirps/issues/41)).
- **Preliminary SAT gaps.** CHC never published preliminary daily SAT for 2025-02-26 to 02-28 and 2025-03-26 to 03-31. The final product covers both windows ([dynamical.org validation, preliminary](https://dynamical.org/catalog/ucsb-chc-chirps-analysis-preliminary/validation/)).
- **2015 compromise.** In September 2015, ubu was rooted through an IPMI exploit and used to mine Bitcoin. ERI then took it "down and do a complete reinstall" ([CHC wiki, Ubu](https://web.archive.org/web/20240728110151/https://wiki.chc.ucsb.edu/Ubu)). Loss is neither reported nor ruled out.
- **November 2026 restamp.** In the final/rnl listing, the 2025/ and 2026/ folders are dated 2026-Nov-09 and 2026-Nov-13 ([final/rnl](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/rnl/)). The daily readme is dated 2026-Oct-21. No readme, notice or newsletter explains the change ([CHC news](https://www.chc.ucsb.edu/news)).
- **v2's end.** "Production of CHIRPS v2 will end after December 2026" ([CHC, CHIRPS](https://www.chc.ucsb.edu/data/chirps)). No page says whether v2's files stay online afterwards.

## Who runs it (D-3)

- No page names a system administrator for the data site or says how it is funded.
- CHC's people page has no IT title: Peterson is "CHIRPS Curator" and Saldivar "Application Programmer" ([CHC people](https://www.chc.ucsb.edu/people)).
- Geography lists department-wide IT staff, including a System Administrator and a Director of Computing for Geography and ERI ([Geography staff](https://www.geog.ucsb.edu/people/staff)).
- CHC advertised an Associate Specialist in Climate and Data Services (opened July 17, 2026; budgeted salary range $80,200–$88,800; "Position duration: 1 year"). The job covers Linux servers and FTP/HTTP/API distribution; whether it was filled isn't known ([UCSB recruit JPF03124, Wayback](https://web.archive.org/web/20260808192515/https://recruit.ap.ucsb.edu/JPF03124)).
- Whether the site depends on one person isn't shown. The Part 4 run covers funding: USGS award G24AC00087 runs to 2029 ([Part 4 answer](dataset.html?id=chirps-v3-daily&part=4)). That weighs against "unfunded" in D-3, but not against "fragile".

## Gaps

- **Where CHIRPS v3 sits in 2026, and whether ERI/GRIT backs it up:** not published. CHC staff or GRIT hold this.
- **Earth Engine's storage region and precision:** not published by Google.
- **Causes of the April 2026 slowdown and the November 2026 restamp:** not published by CHC.
- **ERI's annual-report "Facilities – IT" pages:** unreadable (HTTP 500, no Wayback copy). Snippets mention "Nightly backups to off-site RAID arrays", but don't say they cover CHC.
- The live CHC wiki refuses connections, so only Wayback copies were read.

## Sources

- **Network records:**
  - [Google Public DNS, data.chc.ucsb.edu](https://dns.google/query?name=data.chc.ucsb.edu&rr_type=A&ecs=)
  - [Google Public DNS, wiki.chc.ucsb.edu](https://dns.google/query?name=wiki.chc.ucsb.edu&rr_type=A&ecs=)
  - [ARIN RDAP, 128.111.100.31](https://rdap.arin.net/registry/ip/128.111.100.31)
- **CHC:**
  - [data.chc.ucsb.edu](https://data.chc.ucsb.edu/)
  - [v3 daily listing](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/)
  - [final/rnl](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/rnl/)
  - [final/rnl/2025](https://data.chc.ucsb.edu/products/CHIRPS/v3.0/daily/final/rnl/2025/)
  - [CHIRPS page](https://www.chc.ucsb.edu/data/chirps)
  - [News](https://www.chc.ucsb.edu/news)
  - [People](https://www.chc.ucsb.edu/people)
  - [Wiki Auto_mounts (Wayback)](https://web.archive.org/web/20250401170602/https://wiki.chc.ucsb.edu/Auto_mounts)
  - [Wiki Ubu (Wayback)](https://web.archive.org/web/20240728110151/https://wiki.chc.ucsb.edu/Ubu)
  - [Wiki Rebus (Wayback)](https://web.archive.org/web/20250402085142/https://wiki.chc.ucsb.edu/Rebus)
  - [Wiki FAQ](https://wiki.chc.ucsb.edu/CHIRPS_FAQ)
  - [Data page 2026-04-10 (Wayback)](https://web.archive.org/web/20260410232959/https://chc.ucsb.edu/data)
  - [Data page 2026-04-20 (Wayback)](https://web.archive.org/web/20260420035853/https://www.chc.ucsb.edu/data)
  - [Root 2025-07-05 (Wayback)](https://web.archive.org/web/20250705225142/https://data.chc.ucsb.edu/)
  - [Root 2025-08-01 (Wayback)](https://web.archive.org/web/20250801132657/https://data.chc.ucsb.edu/)
- **UCSB:**
  - [GRIT policies](https://grit.ucsb.edu/policies)
  - [UCSB IT disaster recovery](https://it.ucsb.edu/security/compliance/disaster-recovery)
  - [Geography staff](https://www.geog.ucsb.edu/people/staff)
  - [JPF03124 (Wayback)](https://web.archive.org/web/20260808192515/https://recruit.ap.ucsb.edu/JPF03124)
- **Registries:**
  - [re3data r3d100012113](https://www.re3data.org/api/v1/repository/r3d100012113)
  - [WDS membership 2023](https://worlddatasystem.org/wp-content/uploads/2023/11/Membership-PDF-14-November-2023.pdf)
- **Copies:**
  - [WFP RNL](https://source.coop/wfp/chirps-rnl-daily)
  - [WFP SAT](https://source.coop/wfp/chirps-sat-daily)
  - [dynamical.org preliminary](https://dynamical.org/catalog/ucsb-chc-chirps-analysis-preliminary/)
  - [dynamical.org preliminary validation](https://dynamical.org/catalog/ucsb-chc-chirps-analysis-preliminary/validation/)
  - [dynamical.org final validation](https://dynamical.org/catalog/ucsb-chc-chirps-analysis-final/validation/)
  - [dynamical.org STAC final](https://stac.dynamical.org/ucsb-chc-chirps-analysis-final/collection.json)
  - [reformatters region_job.py](https://github.com/dynamical-org/reformatters/blob/main/src/reformatters/ucsb_chc/chirps/region_job.py)
  - [Earth Engine STAC RNL](https://earthengine-stac.storage.googleapis.com/catalog/UCSB-CHC/UCSB-CHC_CHIRPS_V3_DAILY_RNL.json)
  - [Climate Engine RNL](https://climateengine.org/datasets/climatehydrology/chirpsrnl_daily_4800/)
  - [Hugging Face card](https://huggingface.co/datasets/aaguilar90/chirps-v3-daily-rnl)
  - [WFP-VAM GitHub search](https://github.com/orgs/WFP-VAM/repositories?q=chirps)
- **Other:**
  - [rOpenSci chirps #41](https://github.com/ropensci/chirps/issues/41)
