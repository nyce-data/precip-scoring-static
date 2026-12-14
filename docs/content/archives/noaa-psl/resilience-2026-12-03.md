# NOAA PSL's gridded data service as a home for CPC Unified, PREC, PREC/L and NARR Daily

PSL is a distributor, not an archive, for these four datasets. It serves them well and keeps them current, but it publishes no commitment to keep them, no checksum checks, no backup or recovery plan and no certification. NCEI has taken in none of PSL's files, so for NARR Daily PSL's Boulder servers are the only copy anywhere. CPC Unified, PREC and PREC/L have one real second copy, CPC's own server, but no one is known to check it against PSL's. Of the six criteria, RRS-1, RRS-2 and RRS-3 are not met as far as anything published shows, D-2 holds outright for NARR Daily, and RRS-5 is supported only for disruptions that cost no data that anyone recorded. **Overall confidence: moderate.** The finding rests mostly on what PSL and NOAA do not publish, and NCEI's archive-request pages could not be read.

## Archive or distributor (the main question)

- **PSL makes no promise to keep these data.** Its disclaimer says "We are not an operational center … We do not guarantee that data and products will be available in a timely manner" and that PSL "reserves the right to suspend or discontinue any of these products at any time" ([PSL, disclaimer](https://psl.noaa.gov/disclaimer/)).
  - The CPC Unified page asks for acknowledgement because it "will help PSL to justify keeping the data freely available online in the future" ([PSL, CPC Unified CONUS page](https://psl.noaa.gov/data/gridded/data.unified.daily.conus.html)).
  - PSL does use the word "archive" ("PSL archives a wide range of data"; NARR's converted grid "is what we archive"), but it gives no retention period or preservation policy ([PSL, Data](https://psl.noaa.gov/data/); [PSL, NARR page](https://psl.noaa.gov/data/gridded/data.narr.html)).
  - The 2020 OAR laboratory review said "PSL data stewardship gets high marks for archiving and serving" data sets. It asked only for searchable metadata and community formats ([OAR, PSL review summary, 2021](https://psl.noaa.gov/reviews/2020/pdf/PSL_Review_Final02172021.pdf)). **High.**
- **NOAA's rules point to NCEI, but nothing shows they were applied to these datasets.**
  - NAO 212-15B's handbook says programs "shall collaborate with NCEI to appraise all environmental data for archiving and shall archive data deemed appropriate for long-term preservation at NCEI or an alternate, recommended repository." It adds that data without a disposition authority "must be preserved until" NARA approves a schedule ([NOAA, NAO 212-15B Handbook, §F](https://www.noaa.gov/sites/default/files/2025-03/NAO_212-15B_-_Data_Management_Handbook.pdf)).
  - The handbook names no dataset. No appraisal and no designation of PSL as an alternate repository was found.
  - NOAA's research records schedule (item 1200-01) is generic: research data are permanent only if selected, otherwise destroyed "when 30 years old" ([NOAA, Records Schedule ch. 1200](https://www.noaa.gov/sites/default/files/legacy/document/2020/Mar/chapter-1200-science-research.pdf); [NOAA, records management](https://www.noaa.gov/organization/administration/noaa-records-management)). **Moderate.**
- **NCEI has taken in none of PSL's files.**
  - NCEI's NARR holding is NCEP's 3-hourly files: "Ingest of NARR at NCEI has ended". Data after 02 Oct 2014 are referred to NCAR's ds608.0 ([NCEI, NARR](https://www.ncei.noaa.gov/products/weather-climate-models/north-american-regional)).
  - NCEI's catalog records for PSL's NARR, CPC Unified, PREC and PREC/L are harvested from PSL's own metadata (source "NOAA-oar-esrl-psd"), not NCEI accessions. The CPC Global record says "Distributor information not available" ([NCEI Geoportal, PREC/L](https://www.ncei.noaa.gov/metadata/geoportal/rest/metadata/item/gov.noaa.psl.dataset.Precipitation_Reconstruction_over_Land_PRECL); [NCEI, CPC Global ISO](https://www.ncei.noaa.gov/access/metadata/landing-page/bin/iso?id=gov.noaa.psl.dataset.CPC_GLOBAL_PRCP_V1.0); [Geoportal NARR search](https://www.ncei.noaa.gov/metadata/geoportal/opensearch?q=North+American+Regional+Reanalysis&f=json&size=50); [Geoportal CPC Unified search](https://www.ncei.noaa.gov/metadata/geoportal/opensearch?q=CPC+Unified+Gauge+precipitation&f=json&size=30)).
  - PSL's NCEI accessions are field-campaign data, such as SPLASH ([Geoportal PSL accessions](https://www.ncei.noaa.gov/metadata/geoportal/opensearch?q=%22Physical+Sciences+Laboratory%22+AND+%22NCEI+Accession%22&f=json&size=50)). **Moderate.**

## Copies and where they sit (RRS-1, D-2)

| Dataset | PSL copy (live 3 Dec 2026) | Other copies | Independent of PSL? | Cross-checked? |
|---|---|---|---|---|
| CPC Unified (global, CONUS) | 2026 files updated 2026-12-02 | CPC server: binary originals, RT to 20261202 (global V1.0 1979–2005 plus RT; CONUS V1.0/RT/UPDATED). Google Earth Engine: global only, 2006-01-01 to 2026-11-30; names PSL as provider | CPC: yes (the producer's own files). Earth Engine: source not stated | Not found |
| NARR Daily (PSL-made) | NARR page: to 2026/10/31; `apcp.2026.nc` to about 2026-09-30; updated monthly | None found. GDEX d608000 and NCEI hold NCEP's 3-hourly GRIB (GDEX to 2026-11-01; NCEI to 2014-10-02). AWS has ARL's HYSPLIT-format NARR, 1979–2019, "frozen" | Only the 3-hourly source is independent; PSL's daily files could be rebuilt from it | Not found |
| PREC, PREC/L | PSL netCDF (from the PREC run; `prec/` folder updated 2026-11-03) | CPC's ftp binary, 1948–2026 (PREC run). ERDDAP re-serves PSL. data.gov and NCEI only list it. IRI's v1p0 copy is behind a sign-in | CPC: yes | Not found |

Sources by column: PSL rows ([downloads, cpc_global_precip](https://downloads.psl.noaa.gov/Datasets/cpc_global_precip/); [cpc_us_precip/RT](https://downloads.psl.noaa.gov/Datasets/cpc_us_precip/RT/); [NARR Dailies](https://downloads.psl.noaa.gov/Datasets/NARR/Dailies/monolevel/); [prec](https://downloads.psl.noaa.gov/Datasets/prec/); [OPeNDAP apcp.2026](https://psl.noaa.gov/thredds/dodsC/Datasets/NARR/Dailies/monolevel/apcp.2026.nc.das)). Other copies ([CPC, GAUGE_GLB RT 2026](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/RT/2026/); [CPC, GAUGE_CONUS RT 2026](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_CONUS/RT/2026/); [Earth Engine](https://developers.google.com/earth-engine/datasets/catalog/NOAA_CPC_Precipitation); [GDEX d608000](https://gdex.ucar.edu/datasets/d608000/); [AWS ARL HYSPLIT](https://registry.opendata.aws/noaa-arl-hysplit/)). PREC rows come from the earlier PREC run. NARR's end date differs between the dataset page (to 2026/10/31) and the file's time axis (about 2026-09-30, converted by sa2 from hours since 1800).

- **Single point of failure (D-2): supported for NARR Daily.** PSL alone makes and holds it.
- **For CPC Unified, PREC and PREC/L:** CPC's server is a second, independent site, so RRS-1 is partly supported. But no verification between the copies is published, so RRS-1 is not met as worded.
- **Is CPC's server geographically independent?** CPC is in College Park, Maryland, and PSL in Boulder. Neither organization says where its servers or backups physically sit, so this is unconfirmed.
- **Where PSL's servers and backups are: not published.**
  - The THREDDS server names only the "PSL Data Group" ([PSL THREDDS server info](https://psl.noaa.gov/thredds/info/serverInfo.html)).
  - `ftp2` and `downloads` are one store under two names ([PSL, How to FTP](https://psl.noaa.gov/data/help/howtoftp.html)).
  - NOAA's R&D HPC privacy assessment puts "computing, and storage" at ESRL's David Skaggs Research Center in Boulder. It does not say PSL's data servers belong to it ([Commerce, NOAA0500 PIA FY24, Wayback](https://web.archive.org/web/20250203235944/https://www.commerce.gov/sites/default/files/2024-02/NOAA0500-PIA-FY24_SAOP_Approved_Delegated.pdf)).
  - The only explicit location PSL gives is for its cruise data, "stored on a data storage system at PSL in Boulder, CO" ([PSL, cruise data](https://psl.noaa.gov/data/cruises/)).
  - Taken together, PSL's gridded data are most likely held in Boulder too, with no stated off-site copy. **Low.**
- **ERDDAP.** NOAA's ERDDAP at upwell reportedly reads some NARR long-term means straight from PSL's THREDDS. That makes it a proxy of PSL, not a copy (Checker, from a search snippet only).

## Integrity, recovery and systems (RRS-2, RRS-3, D-3)

- **RRS-2 (fixity): nothing published.**
  - PSL's download folders for CPC Unified, NARR Dailies and PREC list no checksum files, and THREDDS shows only file size and modified date ([THREDDS NARR file](https://psl.noaa.gov/thredds/catalog/Datasets/NARR/Dailies/monolevel/catalog.html?dataset=Datasets/NARR/Dailies/monolevel/air.2m.1979.nc)).
  - CoreTrustSeal's current list includes NCEI and the World Data Service for Paleoclimatology but not PSL or ESRL ([CoreTrustSeal, certified repositories](https://amt.coretrustseal.org/certificates/)).
  - No ISO 16363 audit was found. **Moderate.** Unpublished internal checks can't be ruled out.
- **RRS-3 (recovery): nothing published.** No disaster recovery or continuity plan, no test, and no Commerce OIG or GAO audit of OAR or ESRL data systems was found. The 2020 review and its response plan have no IT or backup item ([OAR, response plan](https://psl.noaa.gov/reviews/2020/pdf/PSL_2020_OAR_Review_Response_Plan.pdf)). **Moderate.**
- **D-3 (fragile or unfunded access): partly supported.**
  - PSL itself says it is not available 24/7 and its "webserver is sometimes down" ([PSL, disclaimer](https://psl.noaa.gov/disclaimer/)).
  - The only funding statement found is that PSD's "current Information Technology Group" is paid from overhead funds ([PSD, 2015 review implementation plan](https://psl.noaa.gov/events/2015/review/pdf/PSD%20Science%20Review%20Response_Final%20Implementation%20Plan.pdf)).
  - Funding from 2025 on is left to the threats run.
  - For that run: PSL's RAMADDA "PSL Climate Data Repository" (a separate service from the gridded pages) "was discontinued September 30th, 2025" ([PSL, repository user guide](https://psl.noaa.gov/repository/userguide/backups.html)).

## Track record (RRS-5)

- **ESRL PSD to PSL (April 2020).** ESRL announced the name change on April 6, 2020 ([ESRL, name change, Wayback](https://web.archive.org/web/20200416083336/https://esrl.noaa.gov/news/2020/name_change.html)). The old address `www.esrl.noaa.gov/psd/data/gridded/data.narr.html` still redirects to psl.noaa.gov ([redirect test](https://www.esrl.noaa.gov/psd/data/gridded/data.narr.html)). No data loss was reported. **Moderate.**
- **NARR replacements.** "~07/10/2015, data from April 2009 had been replaced at PSL as NCEP has rerun the mode from April 1, 2009 to January 31, 2015", with users told to redownload. An earlier replacement came on Nov 1, 2013. On 07/11/2016 all files were converted to netCDF4, and "Some values have changed" ([PSL, NARR warnings](https://psl.noaa.gov/data/narr/warning.html)). GDEX records the same rerun 4 ([GDEX d608000](https://gdex.ucar.edu/datasets/d608000/)). PSL doesn't say whether it kept the superseded files, so no planned data loss is recorded, but old versions may not be retrievable. **High** for the replacements.
- **Unannounced bulk rewrites.** PSL's download listings show files rewritten in bulk with no matching notice on the NARR warnings or Data Notices pages. The listings give dates only, not why or whether values changed. **Moderate.**
  - About 71 NARR daily variables have their 1979–2019 files dated 2020-04-16, around the move to PSL.
  - The hlcy, snohf and snom files for 1979–2024 were rewritten on 2025-03-05.
  - CPC Global daily files were rewritten in batches on 2020-04-13, 2022-02-28 and 2024-05-01 ([PSL downloads, NARR Dailies](https://downloads.psl.noaa.gov/Datasets/NARR/Dailies/monolevel/); [cpc_global_precip](https://downloads.psl.noaa.gov/Datasets/cpc_global_precip/)).
- **October–November 2025 shutdown.** A banner on the NARR page read "This site will not be updated" ([Wayback, 2025-10-22](https://web.archive.org/web/20251022233654/https://psl.noaa.gov/data/gridded/data.narr.html)).
  - Wayback captures of the NARR page, the gridded index and the downloads root all returned 200 through October and November 2025 ([CDX NARR page](https://web.archive.org/cdx/search/cdx?url=psl.noaa.gov/data/gridded/data.narr.html&output=json&from=202509&to=202512); [CDX gridded](https://web.archive.org/cdx/search/cdx?url=psl.noaa.gov/data/gridded/&output=json&from=2025&to=2025&collapse=timestamp:6); [CDX downloads](https://web.archive.org/cdx/search/cdx?url=downloads.psl.noaa.gov/&output=json&from=2025&to=2026&collapse=timestamp:6)).
  - The banner was gone by 2025-11-18 ([Wayback, 2025-11-18](https://web.archive.org/web/20251118104929/https://psl.noaa.gov/data/gridded/data.narr.html)).
  - PSL's Data Notices page reports no gap ([PSL, Data Notices](https://psl.noaa.gov/data/notices/)).
  - So PSL kept serving through the shutdown, and no loss is recorded. Whether updates paused was not checked. **Moderate.**
- **Outages in Wayback.** Only single error captures of the gridded index: 404s in 2020 and 2022, and a 502 on 2023-05-04. The downloads root had none in 2020–2024. Its `Datasets/` folder returned 403 in Aug, Nov and Dec 2026, which may be crawler blocks ([CDX errors, gridded](https://web.archive.org/cdx/search/cdx?url=psl.noaa.gov/data/gridded/&output=json&from=2020&to=2024&filter=statuscode:[45]..); [CDX downloads root](https://web.archive.org/cdx/search/cdx?url=downloads.psl.noaa.gov/&output=json&from=2020&to=2024&filter=!statuscode:200); [CDX Datasets](https://web.archive.org/cdx/search/cdx?url=downloads.psl.noaa.gov/Datasets/&output=json&from=2020&to=2026&filter=statuscode:[45]..)). **Low.** Captures are a weak measure of outages.
- **RRS-5 verdict: partly supported.** PSL came through the 2020 reorganization and the 2025 shutdown with no data loss on record. The NARR replacements were deliberate re-releases, not losses.

## Criteria summary

| Criterion | Verdict | Basis |
|---|---|---|
| RRS-1 two+ independent sites with verified copies | Contradicted for NARR Daily; partly supported for CPC Unified, PREC, PREC/L (CPC copy, not verified) | Copies table |
| RRS-2 checksum checks quarterly or more | Not supported: nothing published | No checksum files; not CoreTrustSeal certified |
| RRS-3 tested DR plan, past 2 years | Not supported: nothing published | No plan, test or audit found |
| RRS-5 survived a major disruption without data loss | Partly supported | 2020 reorganization; 2025 shutdown, pages served; no loss recorded |
| D-2 single point of failure | Supported for NARR Daily; partly for the others | PSL sole holder of NARR Daily; server location unknown |
| D-3 access fragile or unfunded | Partly supported | "not an operational center"; overhead-funded IT (2015) |

## Gaps

- **NCEI archive-request records:** NCEI's archive-request tracker (ATRAC: HTTP 502 today) and PSL's archive-management page (OAS: NOAA-internal; 503) could not be read. NCEI holds them. They would show whether PSL ever asked NCEI to archive any of these datasets. A NOAA data manager can check them, or the user can retry the pages once NCEI's migration ends (Spring 2027).
- **PSL's servers, backups, recovery plan and fixity:** not published. They belong to PSL's Data Group (psl.data@noaa.gov) and to OAR's FISMA system documentation. The NOAA0100 privacy assessment, which search says names "NOAA3500 (OAR Boulder Laboratories)", was refused by commerce.gov (HTTP 403) and has no Wayback copy. A FOIA request or a direct question to PSL would be needed.
- **Superseded NARR versions:** not documented. Ask psl.data@noaa.gov.

## Sources

- [NOAA PSL, Disclaimer](https://psl.noaa.gov/disclaimer/)
- [NOAA PSL, Data](https://psl.noaa.gov/data/)
- [NOAA PSL, CPC Unified CONUS dataset page](https://psl.noaa.gov/data/gridded/data.unified.daily.conus.html)
- [NOAA PSL, NARR dataset page](https://psl.noaa.gov/data/gridded/data.narr.html)
- [NOAA PSL, NARR warnings](https://psl.noaa.gov/data/narr/warning.html)
- [NOAA PSL, Data Notices](https://psl.noaa.gov/data/notices/)
- [NOAA PSL, Cruise data](https://psl.noaa.gov/data/cruises/)
- [NOAA PSL, Repository user guide: backups](https://psl.noaa.gov/repository/userguide/backups.html)
- [NOAA PSL, How to FTP](https://psl.noaa.gov/data/help/howtoftp.html)
- [NOAA PSL, THREDDS server information](https://psl.noaa.gov/thredds/info/serverInfo.html)
- [NOAA PSL, THREDDS NARR daily file page](https://psl.noaa.gov/thredds/catalog/Datasets/NARR/Dailies/monolevel/catalog.html?dataset=Datasets/NARR/Dailies/monolevel/air.2m.1979.nc)
- [NOAA PSL, OPeNDAP attributes, NARR apcp.2026](https://psl.noaa.gov/thredds/dodsC/Datasets/NARR/Dailies/monolevel/apcp.2026.nc.das)
- [NOAA PSL downloads: cpc_global_precip](https://downloads.psl.noaa.gov/Datasets/cpc_global_precip/), [cpc_us_precip/RT](https://downloads.psl.noaa.gov/Datasets/cpc_us_precip/RT/), [NARR Dailies](https://downloads.psl.noaa.gov/Datasets/NARR/Dailies/monolevel/), [prec](https://downloads.psl.noaa.gov/Datasets/prec/)
- [NOAA OAR, PSL 2020 review summary report (2021)](https://psl.noaa.gov/reviews/2020/pdf/PSL_Review_Final02172021.pdf)
- [NOAA OAR, PSL 2020 review response plan](https://psl.noaa.gov/reviews/2020/pdf/PSL_2020_OAR_Review_Response_Plan.pdf)
- [NOAA ESRL PSD, 2015 review final implementation plan](https://psl.noaa.gov/events/2015/review/pdf/PSD%20Science%20Review%20Response_Final%20Implementation%20Plan.pdf)
- [NOAA, NAO 212-15B Data Management Handbook (2023)](https://www.noaa.gov/sites/default/files/2025-03/NAO_212-15B_-_Data_Management_Handbook.pdf)
- [NOAA, Records Schedules chapter 1200](https://www.noaa.gov/sites/default/files/legacy/document/2020/Mar/chapter-1200-science-research.pdf)
- [NOAA, Records management](https://www.noaa.gov/organization/administration/noaa-records-management)
- [NCEI, NARR product page](https://www.ncei.noaa.gov/products/weather-climate-models/north-american-regional)
- [NCEI, CPC Global PRCP V1.0 ISO record](https://www.ncei.noaa.gov/access/metadata/landing-page/bin/iso?id=gov.noaa.psl.dataset.CPC_GLOBAL_PRCP_V1.0)
- [NCEI Geoportal, PREC/L record](https://www.ncei.noaa.gov/metadata/geoportal/rest/metadata/item/gov.noaa.psl.dataset.Precipitation_Reconstruction_over_Land_PRECL)
- [NCEI Geoportal search, NARR](https://www.ncei.noaa.gov/metadata/geoportal/opensearch?q=North+American+Regional+Reanalysis&f=json&size=50), [CPC Unified](https://www.ncei.noaa.gov/metadata/geoportal/opensearch?q=CPC+Unified+Gauge+precipitation&f=json&size=30), [PSL accessions](https://www.ncei.noaa.gov/metadata/geoportal/opensearch?q=%22Physical+Sciences+Laboratory%22+AND+%22NCEI+Accession%22&f=json&size=50)
- [NOAA CPC, GAUGE_GLB RT 2026 folder](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/RT/2026/), [GAUGE_CONUS RT 2026 folder](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_CONUS/RT/2026/)
- [NSF NCAR GDEX, d608000 NARR](https://gdex.ucar.edu/datasets/d608000/)
- [Google, Earth Engine catalog: CPC Global Unified](https://developers.google.com/earth-engine/datasets/catalog/NOAA_CPC_Precipitation)
- [AWS Registry of Open Data, NOAA ARL HYSPLIT archives](https://registry.opendata.aws/noaa-arl-hysplit/)
- [CoreTrustSeal, current certified repositories](https://amt.coretrustseal.org/certificates/)
- [US Commerce, NOAA0500 PIA FY24 (Wayback copy)](https://web.archive.org/web/20250203235944/https://www.commerce.gov/sites/default/files/2024-02/NOAA0500-PIA-FY24_SAOP_Approved_Delegated.pdf)
- [ESRL, About our name change, 2020 (Wayback copy)](https://web.archive.org/web/20200416083336/https://esrl.noaa.gov/news/2020/name_change.html)
- [ESRL PSD old NARR address (redirect)](https://www.esrl.noaa.gov/psd/data/gridded/data.narr.html)
- Wayback captures: [NARR page 2025-10-22](https://web.archive.org/web/20251022233654/https://psl.noaa.gov/data/gridded/data.narr.html), [NARR page 2025-11-18](https://web.archive.org/web/20251118104929/https://psl.noaa.gov/data/gridded/data.narr.html), [CDX NARR page](https://web.archive.org/cdx/search/cdx?url=psl.noaa.gov/data/gridded/data.narr.html&output=json&from=202509&to=202512), [CDX gridded 2025](https://web.archive.org/cdx/search/cdx?url=psl.noaa.gov/data/gridded/&output=json&from=2025&to=2025&collapse=timestamp:6), [CDX downloads 2025–26](https://web.archive.org/cdx/search/cdx?url=downloads.psl.noaa.gov/&output=json&from=2025&to=2026&collapse=timestamp:6), [CDX gridded errors](https://web.archive.org/cdx/search/cdx?url=psl.noaa.gov/data/gridded/&output=json&from=2020&to=2024&filter=statuscode:[45]..), [CDX downloads root](https://web.archive.org/cdx/search/cdx?url=downloads.psl.noaa.gov/&output=json&from=2020&to=2024&filter=!statuscode:200), [CDX Datasets errors](https://web.archive.org/cdx/search/cdx?url=downloads.psl.noaa.gov/Datasets/&output=json&from=2020&to=2026&filter=statuscode:[45]..)
