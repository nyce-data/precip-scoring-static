# How resilient is NOAA CPC's data server as a home for data?

**Not very resilient on the published record (moderate confidence).** NCO's own pages place CPC's FTP server in one data center, College Park, with no published copy or failover at Boulder. A planned network job there took the server off line on 2 Dec 2025, while NCO's Boulder-hosted services ran on. The server behaves as a working server, not a kept archive: CPC's R-CDAS files rotate off it. No checksums, certification, or CPC-specific disaster recovery plan or test is published. No published event shows the server losing data, but none shows it surviving a real site failure either.

## Copies (RRS-1, D-2)

| Copy or site | Holds | Current? | Checked against CPC's files? | Source |
|---|---|---|---|---|
| ftp.cpc.ncep.noaa.gov, College Park data center | CPC Unified 1979 on, PREC and PREC/L 1948 on, R-CDAS current year | yes | it is the original | [NCO, primary-site table](https://www.nco.ncep.noaa.gov/pmb/primarysite/) |
| NCO's Boulder data center | no copy of CPC's server published | n/a | not found | [NCO](https://www.nco.ncep.noaa.gov/pmb/primarysite/); [NCO SDM, 2 Dec 2025](https://mesonet.agron.iastate.edu/cgi-bin/afos/retrieve.py?pil=ADMSDM&sdate=2025-09-01&edate=2026-12-03&limit=9999&fmt=text) |
| PSL's converted files (earlier runs) | CPC Unified (without station counts), PREC/L | yes | no published checks | [NOAA PSL resilience page](archive.html?id=noaa-psl&page=resilience) |
| NCEI, NODD or cloud copies | none found | n/a | n/a | earlier runs; sa1's searches found no NODD or AWS copy |

- **College Park only. Contradicts RRS-1; supports D-2 (moderate).** NCO's primary-site table marks "CPC Site" and "CPC FTP" under College Park (CPRK) and nothing under Boulder (BLDR). Many of NCO's dissemination (IDP) services are marked under Boulder ([NCO](https://www.nco.ncep.noaa.gov/pmb/primarysite/)).
  - On 2 Dec 2025, NCO's notice of planned network work in the College Park data center listed the "CPC data-only site (ftp.cpc.ncep.noaa.gov)" among services down from 1000Z to 1130Z. It said IDP applications would see no impact "since they are running primary in Boulder" ([NCO SDM messages](https://mesonet.agron.iastate.edu/cgi-bin/afos/retrieve.py?pil=ADMSDM&sdate=2025-09-01&edate=2026-12-03&limit=9999&fmt=text)).
  - NCO set up its Boulder mirror for IDP in 2016 ([NCO list, 2016](https://www.lstsrv.ncep.noaa.gov/pipermail/ncep.list.idp.mrms.users/2016-August/000036.html)). Its January 2018 failover test noted that "a small number of systems don't have backups at both sites yet". It also said the test would not affect the NCEP Centers' compute-farm systems at College Park ([NCO, 2018](https://www.lstsrv.ncep.noaa.gov/pipermail/ncep.list.idp.mrms.users/attachments/20180118/b6302c5b/attachment.html)). A 2016 NWS briefing on "100% Dissemination Backup with College Park and Boulder" doesn't list CPC ([NWS, 2016](https://www.weather.gov/media/wrn/calendar/DisseminationTechnicalSession.pdf)).
  - In an April 2024 NWS outage, a College Park circuit failed intermittently, the automatic switch to Boulder didn't happen, and staff switched by hand. CPC is not mentioned ([GovExec, 2024](https://govexec.com/technology/2024/04/nws-says-partial-circuit-failure-caused-network-outage/395527)).
- **A working server, not a kept archive. Supports D-2 (high for R-CDAS).** On 2026-12-03, `NARR/archive/` holds only `rotating_3hour/` (2026-01-01 to 2026-11-29) and `rotating_3hour.old/` (2026-01-01 to 2026-03-14) ([CPC](https://ftp.cpc.ncep.noaa.gov/NARR/archive/); [CPC](https://ftp.cpc.ncep.noaa.gov/NARR/archive/rotating_3hour/)). The folder began at 2016-06-01 in January 2017 and at 2018-03-01 in January 2021 ([Wayback 2017](https://web.archive.org/web/20170109220300/http://ftp.cpc.ncep.noaa.gov/NARR/archive/rotating_3hour/); [Wayback 2021](https://web.archive.org/web/20210117171214/https://ftp.cpc.ncep.noaa.gov/NARR/archive/rotating_3hour/)). So the R-CDAS 3-hourly files that continue NARR do not stay on the server, and no source says where earlier years are kept.
- **Records schedule (moderate).** NOAA's records schedule N1-370-03-003, still in its 2020 chapter 1300, makes CPC's "Global Precipitation Estimates" (examples CMAP, GPI) temporary records, deleted three years after cutoff or when no longer needed for research. It keeps CDAS data 75 years. CPC Unified and PREC/L are not named ([NARA](https://www.archives.gov/files/records-mgmt/rcs/schedules/departments/department-of-commerce/rg-0370/n1-370-03-003_sf115.pdf); [NOAA, 2020](https://www.noaa.gov/sites/default/files/legacy/document/2020/Mar/chapter-1300-weather.pdf)). No schedule obliges CPC to keep the gauge files permanently or to deposit them.

## Integrity (RRS-2)

**Contradicted as published (moderate).** No md5 or sha files sit in CPC Unified's folders ([CPC, GAUGE_GLB/RT/2026](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/RT/2026/)). No fixity policy from CPC, NCO or NWS was found. CPC's re3data entry (r3d100011138, updated 2024-12-17) lists no certificate and "pidSystem none" ([re3data](https://www.re3data.org/api/beta/repository/r3d100011138)). Nothing published is not proof that no internal check exists.

## Recovery (RRS-3)

**Not supported: no plan or test for CPC's server is published (moderate).**
- NWS withdrew its continuity directive (NWSI 10-2205) from public view on 12 Jul 2023 because it "contains sensitive information". The plan is now on a password-protected NOAA page ([NWS, 2023](https://www.weather.gov/media/directives/010_pdfs/pd01022005a_resc.pdf)). The 2019 version required annual COOP exercises and gave NCEP a "Site B" and its own annex, which was never public ([NWS, 2019](https://www.weather.gov/media/directives/010_pdfs_archived/pd01022005a.pdf)).
- Policy requires testing:
  - NWSI 60-702 (June 2023) requires contingency-plan tests "at a minimum annually" with after-action reports, and weekly full and daily incremental backups ([NWS, 2023](https://www.weather.gov/media/directives/060_pdfs_archived/pd06007002d.pdf)).
  - The same directive requires each system to set recovery time objectives in a Business Impact Analysis. None is published for CPC's server.
  - NCO's IDP standard requires failover "within 15 minutes with no data loss" ([NCO, 2021](https://www.nco.ncep.noaa.gov/idsb/IDP_standards/TechnicalApplicationStandards.v1.4.0.pdf)).
  - Neither shows that CPC's server is covered.
- NCO announces routine failovers between the two sites for SPOT, IRIS and weather.gov, in 2025 and again in November 2026. None covers CPC's server ([NCO SDM, Jun 2025](https://mesonet.agron.iastate.edu/cgi-bin/afos/retrieve.py?pil=ADMSDM&sdate=2025-06-10&edate=2025-06-27&limit=9999&fmt=text); [Jul–Aug 2025](https://mesonet.agron.iastate.edu/cgi-bin/afos/retrieve.py?pil=ADMSDM&sdate=2025-07-08&edate=2025-08-08&limit=9999&fmt=text); [NCO, live page](https://www.nco.ncep.noaa.gov/status/messages/)).
- GAO and Commerce OIG: no report on NWS or NCEP IT contingency or dissemination servers was found.

## Systems and team (D-3)

**Partly supported (moderate).**
- NWS's 2020 IDP plan says 19 critical dissemination applications "operate on end-of-life hardware on legacy web farms and can fail at any time". It lists the "Climate Prediction Center Website" as running on a legacy system, with its move "Non-Resourced" ([NWS, 2020](https://www.weather.gov/media/wrn/NOAA-NWS-ODIS-Future-Needs-of-IDP.pdf)). Whether the FTP server shares that hardware, and its 2026 status, are not published.
- On 21–22 Jan 2026 a CPC website problem slowed other NCEP sites, and NCO isolated CPC's site on a separate web server ([NCO SDM](https://mesonet.agron.iastate.edu/cgi-bin/afos/retrieve.py?pil=ADMSDM&sdate=2025-09-01&edate=2026-12-03&limit=9999&fmt=text)).
- NCO runs the servers. No budget line, storage or backup design for them is published.
- **People: a small team, not one person.** CPC's staff list (November 2024) names P. Xie, S. Wu and W. Shi for "Precipitation Analyses", and D. Garrett for "Information Technology Support, Climate Data Bases" ([CPC](https://www.cpc.ncep.noaa.gov/information/personnel/index_staff.shtml)). The gauge README (2010) names Xie, Shi and M. Chen ([CPC](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/PRCP_CU_GAUGE_V1.0GLB_0.50deg_README.txt)). Departures since then are for the Part 4 runs.

## Track record (RRS-5)

**Partly supported, low confidence: no data loss is reported, but no event tested the server's recovery.**

| Event | Date | Effect on CPC's server | Data lost? |
|---|---|---|---|
| NCEP move from Camp Springs to NCWCP, College Park | phased, late Jul to end Sep 2012 ([NCEP newsletter](https://web.archive.org/web/2013/http://www.ncep.noaa.gov/newsletter/july2012/newsletter.pdf)) | no notice about CPC's server found | none reported |
| Federal shutdown | 22 Dec 2018–25 Jan 2019 | NCEP sites "remained available", while 1,045 of 3,275 NOAA pages EDGI watched, including archival data portals, redirected to a shutdown notice ([EDGI, 2019](https://envirodatagov.org/wp-content/uploads/2019/03/AAR-12-Shutdown-190225.pdf), read via Wayback); server captures 200 on 2018-12-26 and 2019-01-12 ([Wayback CDX](https://web.archive.org/cdx/search/cdx?url=ftp.cpc.ncep.noaa.gov/&output=json&from=2018&to=2024&fl=timestamp,statuscode&collapse=timestamp:8)) | none reported |
| Federal shutdown | Oct–Nov 2025 | no CPC message in NCO's duty messages ([NCO SDM](https://mesonet.agron.iastate.edu/cgi-bin/afos/retrieve.py?pil=ADMSDM&sdate=2025-10-01&edate=2025-11-15&limit=9999&fmt=text)); home page captured 200 on 2025-11-01 ([Wayback CDX](https://web.archive.org/cdx/search/cdx?url=www.cpc.ncep.noaa.gov/&output=json&from=2018&to=2026&fl=timestamp,statuscode&collapse=timestamp:6)) | none reported |
| TLS 1.2 enforced | from about 8 Jul 2025 | SCN 25-09 lists www.cpc.ncep.noaa.gov and www.ftp.cpc.ncep.noaa.gov; old clients had to update; not an outage ([SCN 25-09](https://www.weather.gov/media/notification/pdf_2025/scn25-09_enforce_tls_1_2_ncep_websites.pdf)) | no |
| End of FTP on ftpprd/ftp.ncep.noaa.gov | 23 Feb 2026 | "will not affect any other FTP protocol services hosted by NCEP" ([SCN 25-82](https://www.weather.gov/media/notification/pdf_2025/scn25-82_FTPPRD_end_ftp.pdf)); CPC's server also missing from 2015's TIN 14-55 ([TIN 14-55](https://www.weather.gov/media/notification/tins/tin14-55ncep_ftp.pdf)) | no |
| Late CPC Unified file batches | 2025 (Part 4 run) | still unexplained; Jul–Aug 2025 duty messages mention CPC only for an outlook graphic ([NCO SDM](https://mesonet.agron.iastate.edu/cgi-bin/afos/retrieve.py?pil=ADMSDM&sdate=2025-07-01&edate=2025-08-31&limit=9999&fmt=text)) | not known |
| Planned College Park network work | 2 Dec 2025, 1000Z–1130Z | server down 90 min (planned) | none reported |
| CPC website slowdown | 21–22 Jan 2026 | website isolated on a separate server | none reported |
| Wayback outages | 2018–2026 | no 4xx/5xx captures of the server root (345 daily captures) or home page (monthly) ([2025–26 CDX](https://web.archive.org/cdx/search/cdx?url=ftp.cpc.ncep.noaa.gov/&output=json&from=2025&to=2026&fl=timestamp,statuscode&collapse=timestamp:8)); sparse sampling | n/a |

R-CDAS 3-hourly files rotating off the server (above) is planned removal, not an outage. Whether older R-CDAS files survive elsewhere is unknown.

## Verdicts

| Statement | Stance | Confidence |
|---|---|---|
| RRS-1 two or more independent sites with verified copies | contradicted: College Park only; PSL's copy is converted and unchecked | moderate |
| RRS-2 checksum checks quarterly or more | contradicted as published (nothing published) | moderate |
| RRS-3 DR plan tested in the past 2 years | not supported (plan not public; no CPC test) | moderate |
| RRS-5 survived a major disruption without data loss | partly supported (no loss reported; no real failure tested) | low |
| D-2 storage at end of life or single point of failure | supported (one site; rotating R-CDAS files) | moderate |
| D-3 access fragile or unfunded | partly supported (CPC website on un-resourced legacy hosting in 2020; Jan 2026 isolation) | moderate |

## Gaps

- **Boulder copy:** whether an unpublished backup of CPC's server exists at Boulder. NCO holds this, along with NCEP's COOP annex and its test records. Neither is public; only a records request to NWS would show them.
- **Older R-CDAS files:** where pre-2026 R-CDAS 3-hourly files are kept. CPC holds the answer; it isn't stated.
- **Late 2025 batches:** the cause of CPC Unified's late 2025 file batches; no notice explains them.
- **Funding and design:** who funds the servers, and their storage and backup design. These sit in NWS budget documents and NCO system plans, neither published.
- **Stopping point:** research ended at the 30-minute budget's research stop, not at saturation. The subagents had about 11 minutes each.

## Sources

**CPC and NCO**
- [NCO, NCEP Primary Server Site](https://www.nco.ncep.noaa.gov/pmb/primarysite/)
- [NCO Senior Duty Meteorologist messages, Sep 2025–Dec 2026 (IEM archive)](https://mesonet.agron.iastate.edu/cgi-bin/afos/retrieve.py?pil=ADMSDM&sdate=2025-09-01&edate=2026-12-03&limit=9999&fmt=text)
- [NCO SDM messages, Jun 2025](https://mesonet.agron.iastate.edu/cgi-bin/afos/retrieve.py?pil=ADMSDM&sdate=2025-06-10&edate=2025-06-27&limit=9999&fmt=text)
- [NCO SDM messages, Jul–Aug 2025 (Jul 8 onward)](https://mesonet.agron.iastate.edu/cgi-bin/afos/retrieve.py?pil=ADMSDM&sdate=2025-07-08&edate=2025-08-08&limit=9999&fmt=text)
- [NCO SDM messages, Jul–Aug 2025](https://mesonet.agron.iastate.edu/cgi-bin/afos/retrieve.py?pil=ADMSDM&sdate=2025-07-01&edate=2025-08-31&limit=9999&fmt=text)
- [NCO SDM messages, Oct–Nov 2025](https://mesonet.agron.iastate.edu/cgi-bin/afos/retrieve.py?pil=ADMSDM&sdate=2025-10-01&edate=2025-11-15&limit=9999&fmt=text)
- [NCO, SDM Admin Messages (live, 12 Nov–3 Dec 2026)](https://www.nco.ncep.noaa.gov/status/messages/)
- [NCO, IDP Technical Application Standards v1.4.0, 2021](https://www.nco.ncep.noaa.gov/idsb/IDP_standards/TechnicalApplicationStandards.v1.4.0.pdf)
- [NCO, IDP failover/backup test announcement, Jan 2018](https://www.lstsrv.ncep.noaa.gov/pipermail/ncep.list.idp.mrms.users/attachments/20180118/b6302c5b/attachment.html)
- [NCO, MRMS LDM users: transition to Boulder, 2016](https://www.lstsrv.ncep.noaa.gov/pipermail/ncep.list.idp.mrms.users/2016-August/000036.html)
- [CPC, NARR/archive listing, 2026-12-03](https://ftp.cpc.ncep.noaa.gov/NARR/archive/)
- [CPC, NARR/archive/rotating_3hour listing, 2026-12-03](https://ftp.cpc.ncep.noaa.gov/NARR/archive/rotating_3hour/)
- [CPC, rotating_3hour listing, Wayback 2021-01-17](https://web.archive.org/web/20210117171214/https://ftp.cpc.ncep.noaa.gov/NARR/archive/rotating_3hour/)
- [CPC, rotating_3hour listing, Wayback 2017-01-09](https://web.archive.org/web/20170109220300/http://ftp.cpc.ncep.noaa.gov/NARR/archive/rotating_3hour/)
- [CPC, GAUGE_GLB/RT/2026 listing](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/RT/2026/)
- [CPC, Unified gauge README, 2010](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/PRCP_CU_GAUGE_V1.0GLB_0.50deg_README.txt)
- [CPC, Personnel Information, Nov 2024](https://www.cpc.ncep.noaa.gov/information/personnel/index_staff.shtml)
- [NCEP Newsletter, July 2012 (Wayback)](https://web.archive.org/web/2013/http://www.ncep.noaa.gov/newsletter/july2012/newsletter.pdf)

**NWS and NOAA directives, plans and notices**
- [NWS, Rescission of NWSI 10-2205 (COOP), 2023](https://www.weather.gov/media/directives/010_pdfs/pd01022005a_resc.pdf)
- [NWS, NWSI 10-2205 COOP, 2019](https://www.weather.gov/media/directives/010_pdfs_archived/pd01022005a.pdf)
- [NWS, NWSI 60-702 IT Security Controls, 2023](https://www.weather.gov/media/directives/060_pdfs_archived/pd06007002d.pdf)
- [NWS, Future Needs of the Integrated Dissemination Program, 2020](https://www.weather.gov/media/wrn/NOAA-NWS-ODIS-Future-Needs-of-IDP.pdf)
- [NWS, Dissemination Technical Session, 2016](https://www.weather.gov/media/wrn/calendar/DisseminationTechnicalSession.pdf)
- [NWS, SCN 25-09: TLS 1.2 on NCEP sites, 2025](https://www.weather.gov/media/notification/pdf_2025/scn25-09_enforce_tls_1_2_ncep_websites.pdf)
- [NWS, SCN 25-82: end of FTP on FTPPRD, 2025](https://www.weather.gov/media/notification/pdf_2025/scn25-82_FTPPRD_end_ftp.pdf)
- [NWS, TIN 14-55: active FTP disabled, 2014](https://www.weather.gov/media/notification/tins/tin14-55ncep_ftp.pdf)
- [NARA, records schedule N1-370-03-003, 2004](https://www.archives.gov/files/records-mgmt/rcs/schedules/departments/department-of-commerce/rg-0370/n1-370-03-003_sf115.pdf)
- [NOAA, Records Schedules chapter 1300, 2020](https://www.noaa.gov/sites/default/files/legacy/document/2020/Mar/chapter-1300-weather.pdf)

**Registries, archives and others**
- [re3data, r3d100011138 (CPC)](https://www.re3data.org/api/beta/repository/r3d100011138)
- [Wayback CDX, ftp.cpc.ncep.noaa.gov 2018–2024](https://web.archive.org/cdx/search/cdx?url=ftp.cpc.ncep.noaa.gov/&output=json&from=2018&to=2024&fl=timestamp,statuscode&collapse=timestamp:8)
- [Wayback CDX, ftp.cpc.ncep.noaa.gov 2025–2026](https://web.archive.org/cdx/search/cdx?url=ftp.cpc.ncep.noaa.gov/&output=json&from=2025&to=2026&fl=timestamp,statuscode&collapse=timestamp:8)
- [Wayback CDX, www.cpc.ncep.noaa.gov 2018–2026](https://web.archive.org/cdx/search/cdx?url=www.cpc.ncep.noaa.gov/&output=json&from=2018&to=2026&fl=timestamp,statuscode&collapse=timestamp:6)
- [EDGI, federal websites during the 2018–2019 shutdown, 2019 (read via Wayback)](https://envirodatagov.org/wp-content/uploads/2019/03/AAR-12-Shutdown-190225.pdf)
- [GovExec, NWS partial circuit failure, 2024](https://govexec.com/technology/2024/04/nws-says-partial-circuit-failure-caused-network-outage/395527)
