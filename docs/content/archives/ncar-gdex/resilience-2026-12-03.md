# How resilient is NSF NCAR's GDEX (formerly the RDA) as a home for data?

**GDEX is a well-run, actively maintained single-site archive, not a geographically redundant one.** Every copy of its data files that has a stated location (disk, tape backup and disaster-recovery tapes) is at the NCAR-Wyoming Supercomputing Center (NWSC) in Cheyenne. Only metadata and databases are replicated to Boulder and to off-site storage. The two-site tape arrangement that earned CoreTrustSeal certification in 2019 ended when HPSS was retired in 2021, and the certification itself ran out on 19 April 2026, with no renewal visible. Checksums are checked weekly on samples, a recovery plan exists but no test results are published, and the archive has come through several system moves and two shutdowns with no reported data loss. *Overall confidence: moderate-high.*

| Criterion | Stance | In one line |
|---|---|---|
| RRS-1: two or more independent sites with verified copies | **Contradicted** for data files; at most partly supported for sole-custody datasets | Data-file copies are all at NWSC. An unnamed "fourth copy" at third-party providers is claimed for datasets with no outside copy, with no verification described |
| RRS-2: checksum checks quarterly or more often | **Partly supported** | Weekly checks, but on a random sample; files are also checked when restored from tape. No full-archive cycle is stated |
| RRS-3: DR plan tested in the past 2 years, with documented results | **Not supported (nothing published)** | Plans exist and promise yearly read-back tests. No test date or result is published |
| RRS-5: survived a major disruption without data loss | **Supported (moderate)** | Several moves and outages from 2012 to 2025; no source reports lost data, though none reports a completed post-move check either |
| D-2: storage at end of life or a single point of failure | **Supported (single site)**; end of life contradicted | New tape and disk were bought in FY25, but every data copy is at one facility |
| D-3: access infrastructure fragile or unfunded | **Contradicted for today**; funding risk is indirect | Several access routes, maintained by staff, on NSF base funds, with no GDEX-specific award |

## Copies and sites (RRS-1, D-2)

- **Where the data sit now (high).** GDEX's current resilience page says the primary copy of each archived file is "hosted on the Campaign Storage File System" and the backup copy "on the Quasar tape system". Disaster-recovery copies are written to Quasar, and the tapes are "stored in a fireproof safe at the NCAR-Wyoming Supercomputing Center (NWSC) facility located in Cheyenne, WY" ([GDEX, Data Security/Resilience Overview](https://gdex.ucar.edu/resources/docs/gdex-data-securityresilience-overview/)). Only datasets with no copy at a trusted outside repository, such as the Copernicus Climate Data Store, get that third copy. The older PDF version says the same, except that it names GLADE as the disk ([GDEX PDF](https://gdex.ucar.edu/documents/7/RDA_data_security.pdf)). CISL's Quasar documentation places the disaster-recovery tape pool in a fireproof vault in Cheyenne and says Quasar "is not backed up" ([NCAR HPC docs, Quasar](https://ncar-hpc-docs.readthedocs.io/en/latest/storage-systems/quasar/)). Metadata, documents and databases are replicated between NWSC and the Mesa Lab in Boulder, and the databases are also backed up to S3-compatible object storage. **The data files themselves have no stated copy outside Cheyenne. D-2 is supported: one facility is a single point of failure.** That facility is the one NSF proposed in 2026 to hand to an outside operator (blocked by a court in June 2026). This came up in the Checker's counter-search and is left to the A1 threats run.
- **A new, unnamed fourth copy (moderate).** The current page adds that, for datasets lacking a trusted outside copy, "a fourth copy is distributed to geographically separated third-party providers." This wording is missing from the page's December 2024 capture and present by April 2026 ([Wayback 2024-12-11](https://web.archive.org/web/20241211073042/https://rda.ucar.edu/resources/docs/rda-data-securityresilience-overview/); [Wayback 2026-04-14](https://web.archive.org/web/20260414093241/https://gdex.ucar.edu/resources/docs/gdex-data-securityresilience-overview/)). No provider, start date or verification is given. GDEX's OSDF pages describe origin and cache nodes for streaming access, not preservation ([GDEX, OSDF](https://gdex.ucar.edu/about-gdex/ndcc-osdf/)). **So the fourth copy supports RRS-1 only as a claim: it is not shown to be independent or verified.**
- **The second site that was lost (high).** The 2019 CoreTrustSeal application (certified 21 June 2019) described two copies of every file on separate HPSS systems: the primary at NWSC and the backup at the Mesa Lab in Boulder. That HPSS had more than 320 PB of tape at NWSC and 15 PB of disaster-recovery storage at the Mesa Lab ([RDA CoreTrustSeal application, 2019](https://www.coretrustseal.org/wp-content/uploads/2019/06/Research-Data-Archive-at-the-National-Center-for-Atmospheric-Research-NCAR.pdf)). NCAR made HPSS read-only on 20 January 2020, when it held more than 93 PB and 300 million files across all of NCAR. It then powered off HPSS, including the Boulder libraries that had held disaster-recovery copies since 2012, on 1 October 2021 ([CISL, 2021](https://www.cisl.ucar.edu/news/the-end-of-archive-ncar-powers-hpss)). The 2023 recertification already described one disk copy and one tape copy, plus a vault copy only for sole-custody datasets ([RDA CoreTrustSeal application, 2023](https://dataverse.nl/api/access/datafile/411969)).
- **NARR 3-hourly (d608000) (moderate).** No other complete copy was found. NCEI's NARR-A/B run only to 02 Oct 2014 and point users to the NCAR RDA ([NCEI](https://www.ncei.noaa.gov/products/weather-climate-models/north-american-regional)). NOAA ARL holds a converted 1979–2019 pressure-level subset in ARL format ([NOAA ARL README](https://www.ready.noaa.gov/data/archives/narr/README.TXT)). The IRI/LDEO Data Library's NARR-A is NCEI's copy served through IRI, ending 3 Oct 2014 ([IRI/LDEO](https://iridl.ldeo.columbia.edu/SOURCES/.NOAA/.NCEP/.EMC/.NARR/overview.html)). If NARR is treated as sole-custody, as the 2022 inventory implies, it should have the fireproof-safe tapes at NWSC and the unnamed fourth copy. No source confirms either for d608000. **RRS-1 is contradicted for NARR.**

## Integrity and certification (RRS-2)

- **Checksums (high).** MD5 checksums are computed at ingest and stored for every archived file. Stored checksums are verified "when files are restored from tape to disk" and by "random checks of a sample disk and tape files on a weekly basis". A mismatch is repaired from the second copy or from a trusted outside repository, and Quasar media verification is enabled ([GDEX overview](https://gdex.ucar.edu/resources/docs/gdex-data-securityresilience-overview/); [2023 application](https://dataverse.nl/api/access/datafile/411969)). The checks are weekly but cover only a sample. No cycle that checks the whole archive is published, so **RRS-2 is partly supported**.
- **CoreTrustSeal has lapsed or is pending (moderate).** The RDA was certified in 2019 and recertified for "April 20, 2023 - 19 April 2026" ([2023 application](https://dataverse.nl/api/access/datafile/411969); [DataCite record](https://api.datacite.org/dois/10.34894/MT2HAN)). CoreTrustSeal keeps an expired certificate listed for 6 months ([CoreTrustSeal FAQ](https://www.coretrustseal.org/why-certification/frequently-asked-questions/)). RDA/GDEX is absent from the current list read on 3 Dec 2026 ([CoreTrustSeal certificates](https://amt.coretrustseal.org/certificates)), and DataCite has no CoreTrustSeal record under the GDEX name. GDEX's About page still says it is "proud to be a CoreTrustSeal Certified Repository" ([GDEX About](https://gdex.ucar.edu/about-gdex/)). This conflict is unresolved: a renewal may be under review, but nothing says so. No ISO 16363 audit was found; it was searched only briefly. GDEX says it is a regular member of the World Data System.

## Recovery (RRS-3)

GDEX's disaster-recovery section covers two cases. A failure of the disk or the tape system is repaired from the other one. A disaster that disables NWSC is recovered from the disaster-recovery tapes in the NWSC safe and from trusted outside repositories. Because those tapes are in the same building, a site-wide loss would leave only the outside repositories and the unnamed fourth copy for sole-custody data. GDEX's disk-failure plan commits to a yearly tape read-back performance test ([GDEX recovery strategy](https://gdex.ucar.edu/resources/docs/gdex-strategy-to-recover-from-a-major-disk-failure/)), and the earlier RDA plan set a first test for about September 2018 ([RDA plan, 2023 capture](https://web.archive.org/web/20230404214930/https://rda.ucar.edu/rdadocs/RDA_Strategy_to_recover_from_Major_disk_failure.pdf)). UCAR's business continuity plan says UCAR "will implement" testing ([UCAR BCP](https://gdex.ucar.edu/documents/11/UCAR-Business-Continuity.pdf)). **No test date or result is published** in GDEX's pages, the CoreTrustSeal applications, or CISL's FY2023–FY2025 annual reports ([CISL FY2023](https://www.cisl.ucar.edu/about/directors-office/annual-reports/cisl-annual-report-fy2023)). That absence is a finding, not proof that no test took place. **RRS-3 is not supported.**

## Systems, funding and staff (D-3)

- **Access:** data are served over HTTPS, THREDDS/OPeNDAP and Globus, with direct disk reads for NCAR HPC users. Web and database services run on CISL's CIRRUS Kubernetes platform at NWSC ([GDEX workflow](https://gdex.ucar.edu/resources/docs/overview-of-gdex-data-ingest-to-dissemination-workflow/)). Every dataset can also be streamed through the OSDF, using NCAR's own origin and cache nodes, a project funded by NSF's National Discovery Cloud. The OSDF has been in production since May 2025, and users from 5,507 IP addresses have moved 300 TB through it ([OSDF interim report, Oct 2025](https://gdex.ucar.edu/documents/24/Interim_Project_Report_OSDF.pdf)). Since the relaunch, downloads go through osdf-data.gdex.ucar.edu, and every collection is also in two public Globus guest collections ([GDEX relaunch](https://gdex.ucar.edu/news/rda-gdex-relaunch/)). In FY25 the RDA served more than 28,000 unique users.
- **Scale:** 20.07 PB and 1,696 datasets ([GDEX metrics](https://gdex.ucar.edu/metrics/by-the-numbers/), live in Dec 2026). The October 2025 OSDF report gave 17 PB and 1,600+ datasets, and CISL's FY25 report gave over 14 PB for the RDA. The September 2025 relaunch moved 960 dataset collections and 9 PB from the RDA. These figures differ by date and scope: RDA collections migrated, as against all GDEX datasets after the Climate Data Gateway merge. In FY25, CISL bought 5 PB of new tape and new DDN disk for Campaign Storage ([CISL FY2025](https://www.cisl.ucar.edu/cisl-annual-report-fy2025)), so **end-of-life storage (D-2) is contradicted**.
- **Staff:** GDEX is run by CISL's Data Engineering and Curation Section. That was 7 FTE in the 2023 application (6 software engineers and a manager) and 8 staff in 2019, and 9 staff are named on the About page now. About 20 staff worked on the 2025 relaunch; that counts everyone involved, not the standing team.
- **Funding:** NSF base funds under NSF's cooperative agreement with UCAR, renewed in 2023 with a ceiling of about $938 million for five years ([UCAR, 2023](https://news.ucar.edu/132910/nsf-renews-agreement-ucar-continue-managing-ncar)). No GDEX-specific award or budget line was found.
- **D-3 verdict:** contradicted for fragility today. All of GDEX's funding flows through the NCAR agreement, which the A1 run covers.

## Track record (RRS-5)

| Date | Event | Data loss reported? |
|---|---|---|
| 27–28 Jan 2013 | rda.ucar.edu down after a server failure; back online the next day ([rda-users, 27 Jan](https://mailman.ucar.edu/pipermail/rda-users/2013-January/000015.html); [28 Jan](https://mailman.ucar.edu/pipermail/rda-users/2013-January/000016.html)) | none mentioned |
| 2012–1 Apr 2013 | RDA data moved to the new GLADE at NWSC; the old GLADE was retired ([NCAR 2013 report](https://web.archive.org/web/20180620153209/https://nar.ucar.edu/2013/cisl/globally-accessible-data-environment)) | not found |
| Dec 2018–Jan 2019 | Federal shutdown: rda.ucar.edu up as normal on 8 Jan 2019 ([Wayback](https://web.archive.org/web/20190108235202/https://rda.ucar.edu/)) | n/a |
| 20 Jan 2020–1 Oct 2021 | HPSS went read-only and was then retired; ERA5 moved to Stratus; the Boulder copy ended ([CISL](https://www.cisl.ucar.edu/news/the-end-of-archive-ncar-powers-hpss)) | not found; how the RDA's own files left HPSS is not documented |
| 2021 | 206 ERA5 grids found corrupt upstream (from ECMWF) and flagged for replacement ([GDEX news](https://gdex.ucar.edu/news/data-corruption-of-206-ncar-rda-era5-grids/)) | upstream fault; completion of the fix not reported |
| 30–31 Jul 2024 | Dataset IDs changed from dsnnn.n to dnnnnnn. A one-day outage ran over: downloads, THREDDS and Globus came back on 31 July ([GDEX news](https://gdex.ucar.edu/news/rda-data-services-unavailable-july-30-2024/)); old URLs redirect, e.g. ds608.0 → d608000 ([GDEX](https://gdex.ucar.edu/datasets/ds608.0/)) | none |
| 27 Aug–9 Sep 2025 | Climate Data Gateway folded into the RDA, which relaunched as GDEX ([GDEX news](https://gdex.ucar.edu/news/cdg-gdex-migration/); [relaunch](https://gdex.ucar.edu/news/rda-gdex-relaunch/)). The Gateway hosted 27 million files over its life and about 17 million at decommissioning ([GDEX history](https://gdex.ucar.edu/about-gdex/a-20-year-legacy-of-open-climate-data-access/)) | not stated |
| Oct–Nov 2025 | Federal shutdown: gdex.ucar.edu up as normal on 13 Oct 2025 ([Wayback](https://web.archive.org/web/20251013120529/https://gdex.ucar.edu/)), and the home page answered with HTTP 200 in 49 captures from 16 Oct to 18 Nov 2025 ([Wayback CDX](https://web.archive.org/web/20251101000000*/gdex.ucar.edu)) | n/a |

An RDA-era DOI (10.5065/9EYR-TY90) resolves to its GDEX page ([GDEX d132002](https://gdex.ucar.edu/datasets/d132002/)). On 3 Dec 2026, rda.ucar.edu returned HTTP 503 to the script; Wayback shows it redirecting (301) to GDEX through November 2025. **RRS-5 is supported, with moderate confidence.** No source reports data lost, but none publishes a post-migration check of the holdings either.

## Gaps

- **The fourth copy:** the "third-party providers" are not named, and no date or verification is given. GDEX (gdex@ucar.edu) holds this.
- **CoreTrustSeal:** whether a renewal is under review. CoreTrustSeal or GDEX would know. The CoreTrustSeal archive on dataverse.nl showed a bot check, so it was not read in the browser.
- **Recovery tests:** no record of any test is published. CISL or GDEX holds it, and it may be internal.
- **HPSS exit:** how the RDA's own copies left HPSS in 2020–2021 is not documented. Leads: CISL's FY2020 and FY2022 annual reports, and a login-only RAL wiki page that says only about half of the 87 PB on HPSS could be migrated (a search-result summary, not GDEX's own statement).
- **Shutdown coverage:** the Wayback captures show the home page answering during the 2025 shutdown, not that downloads worked.
- **ISO 16363 and NSF reviews:** NSF site-visit reports (2021) and NSF OIG reports were not found or not searched.
- Left to the A1 run: NSF's restructuring of NCAR, the NWSC injunction and UCAR v. NSF.
- Research ended at the token budget (about 24 of 40 minutes), not because the evidence ran out.

## Sources

**GDEX/RDA's own pages and documents**
- [NSF NCAR GDEX, Data Security/Resilience Overview (read 2026-12-03)](https://gdex.ucar.edu/resources/docs/gdex-data-securityresilience-overview/)
- [NSF NCAR GDEX, RDA Data Security/Resilience Overview (PDF)](https://gdex.ucar.edu/documents/7/RDA_data_security.pdf)
- [RDA Data Security/Resilience Overview, Wayback capture 2024-12-11](https://web.archive.org/web/20241211073042/https://rda.ucar.edu/resources/docs/rda-data-securityresilience-overview/)
- [GDEX Data Security/Resilience Overview, Wayback capture 2026-04-14](https://web.archive.org/web/20260414093241/https://gdex.ucar.edu/resources/docs/gdex-data-securityresilience-overview/)
- [NSF NCAR GDEX, Strategy to recover from a major disk failure](https://gdex.ucar.edu/resources/docs/gdex-strategy-to-recover-from-a-major-disk-failure/)
- [NCAR RDA, Strategy to recover from major disk failure (PDF, Wayback 2023-04-04)](https://web.archive.org/web/20230404214930/https://rda.ucar.edu/rdadocs/RDA_Strategy_to_recover_from_Major_disk_failure.pdf)
- [UCAR, Business Continuity Plan (public copy hosted by GDEX)](https://gdex.ucar.edu/documents/11/UCAR-Business-Continuity.pdf)
- [NSF NCAR GDEX, Overview of the data ingest to dissemination workflow](https://gdex.ucar.edu/resources/docs/overview-of-gdex-data-ingest-to-dissemination-workflow/)
- [NSF NCAR GDEX, About](https://gdex.ucar.edu/about-gdex/)
- [NSF NCAR GDEX, Metrics: by the numbers (read 2026-12-03)](https://gdex.ucar.edu/metrics/by-the-numbers/)
- [NSF NCAR GDEX, Integrating NSF NCAR's data infrastructure with the OSDF](https://gdex.ucar.edu/about-gdex/ndcc-osdf/)
- [Schuster & Hampapura, OSDF integration interim project report, 2025](https://gdex.ucar.edu/documents/24/Interim_Project_Report_OSDF.pdf)
- [NSF NCAR GDEX, A 20-year legacy of open climate data access (Climate Data Gateway)](https://gdex.ucar.edu/about-gdex/a-20-year-legacy-of-open-climate-data-access/)
- [NSF NCAR GDEX news, Climate Data Gateway and GDEX migration into the RDA, 2025](https://gdex.ucar.edu/news/cdg-gdex-migration/)
- [NSF NCAR GDEX news, RDA relaunching as GDEX, 2025](https://gdex.ucar.edu/news/rda-gdex-relaunch/)
- [NSF NCAR GDEX news, RDA data services unavailable July 30, 2024](https://gdex.ucar.edu/news/rda-data-services-unavailable-july-30-2024/)
- [NSF NCAR GDEX news, Data corruption of 206 NCAR RDA ERA5 grids](https://gdex.ucar.edu/news/data-corruption-of-206-ncar-rda-era5-grids/)
- [NSF NCAR GDEX, dataset ds608.0 (redirects to d608000)](https://gdex.ucar.edu/datasets/ds608.0/)
- [NSF NCAR GDEX, dataset d132002 (target of an RDA-era DOI)](https://gdex.ucar.edu/datasets/d132002/)
- [rda-users list, "rda.ucar.edu down due to server failure", 27 Jan 2013](https://mailman.ucar.edu/pipermail/rda-users/2013-January/000015.html)
- [rda-users list, "rda.ucar.edu back online", 28 Jan 2013](https://mailman.ucar.edu/pipermail/rda-users/2013-January/000016.html)
- [rda.ucar.edu home page, Wayback capture 2019-01-08](https://web.archive.org/web/20190108235202/https://rda.ucar.edu/)
- [gdex.ucar.edu home page, Wayback capture 2025-10-13](https://web.archive.org/web/20251013120529/https://gdex.ucar.edu/)

**CISL, NCAR and UCAR**
- [NCAR HPC documentation, Quasar](https://ncar-hpc-docs.readthedocs.io/en/latest/storage-systems/quasar/)
- [CISL, "The end of an archive: NCAR powers off HPSS", 2021](https://www.cisl.ucar.edu/news/the-end-of-archive-ncar-powers-hpss)
- [CISL Annual Report FY2023](https://www.cisl.ucar.edu/about/directors-office/annual-reports/cisl-annual-report-fy2023)
- [CISL Annual Report FY2025](https://www.cisl.ucar.edu/cisl-annual-report-fy2025)
- [NCAR Annual Report 2013, CISL: Globally Accessible Data Environment (Wayback)](https://web.archive.org/web/20180620153209/https://nar.ucar.edu/2013/cisl/globally-accessible-data-environment)
- [UCAR News, "NSF renews agreement with UCAR to continue managing NCAR", 2023](https://news.ucar.edu/132910/nsf-renews-agreement-ucar-continue-managing-ncar)

**Certification and registries**
- [RDA CoreTrustSeal application, Requirements 2017–2019 (certified 2019)](https://www.coretrustseal.org/wp-content/uploads/2019/06/Research-Data-Archive-at-the-National-Center-for-Atmospheric-Research-NCAR.pdf)
- [RDA CoreTrustSeal application, Requirements 2020–2022 (certified 2023–2026), DataverseNL file](https://dataverse.nl/api/access/datafile/411969)
- [DataCite record 10.34894/MT2HAN (RDA certificate document, "2026-04-19")](https://api.datacite.org/dois/10.34894/MT2HAN)
- [CoreTrustSeal, current certified repositories (read 2026-12-03)](https://amt.coretrustseal.org/certificates)
- [CoreTrustSeal, Frequently asked questions](https://www.coretrustseal.org/why-certification/frequently-asked-questions/)

**Other repositories (NARR copies)**
- [NOAA NCEI, North American Regional Reanalysis](https://www.ncei.noaa.gov/products/weather-climate-models/north-american-regional)
- [NOAA ARL, NARR archive README](https://www.ready.noaa.gov/data/archives/narr/README.TXT)
- [IRI/LDEO Climate Data Library, NOAA NCEP EMC NARR](https://iridl.ldeo.columbia.edu/SOURCES/.NOAA/.NCEP/.EMC/.NARR/overview.html)
- [Internet Archive, Wayback captures of gdex.ucar.edu, Oct–Nov 2025](https://web.archive.org/web/20251101000000*/gdex.ucar.edu)
