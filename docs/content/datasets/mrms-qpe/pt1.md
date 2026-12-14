**Answer:** MRMS MultiSensor QPE is a computed radar–gauge blend. Gauge-corrected WSR-88D and Canadian radar QPE is gap-filled with Mountain Mapper (gauges spread over a PRISM climatology) and HRRR/RAP 1-hour forecasts. NSSL and OU's CIWRO develop it, and NCEP Central Operations (NCO) runs it as an Integrated Dissemination Program (IDP) application. Only NOAA's NODD bucket on AWS (`noaa-mrms-pds`) holds the full record from 14 Oct 2020. NODD's Google Cloud and Azure (Planetary Computer) copies start on 21 Jul 2022, and no NCEI archive of the grids was found. **Confidence: high** on inputs, method and organizations; **moderate** on hosts, because the bucket listings were read only at their start and end.

## Hosts

| Host | URL | Start | Complete and current? | Kind |
|---|---|---|---|---|
| NCEP real-time server | [mrms.ncep.noaa.gov](https://mrms.ncep.noaa.gov/2D/MultiSensor_QPE_01H_Pass2/) | rolling | about 24 h only (01H Pass 2 files from 2026-12-09 17:00 to 2026-12-10 16:00 UTC) | producer's own site |
| NCO real-time feeds: NCEP LDM (on request), SBN/NOAAPort | [SCN 20-72](https://www.weather.gov/media/notification/pdf2/scn20-72mrms_v12_aaa.pdf) | 14 Oct 2020 | stream only; SBN carries CONUS Pass 1 (YAUP04) and Pass 2 (YAUP06) only | producer's feeds |
| NODD on AWS, `noaa-mrms-pds` (us-east-1) | [registry](https://registry.opendata.aws/noaa-mrms-pds/) | 2020-10-14 (01H Pass 2 in all 5 domains) | all 14 Pass 1/Pass 2 01H–72H folders (checked for CONUS and Alaska); current; gaps not checked; partly backfilled (2023) | shared NOAA cloud copy (the only full record) |
| NODD on Google Cloud, `noaa-mrms` | [NODD list](https://www.noaa.gov/nodd/datasets) | 2022-07-21 | same 14 CONUS folders; current to 2026-12-10 | shared NOAA cloud copy |
| NODD on Azure / Microsoft Planetary Computer (westeurope) | [1h Pass 2](https://planetarycomputer.microsoft.com/dataset/noaa-mrms-qpe-1h-pass2) | 07/21/2022 | three collections (1-h Pass 1, 1-h Pass 2, 24-h Pass 2) as COG plus the GRIB2 | copy (NODD GRIB2, Microsoft processes) |
| Iowa Environmental Mesonet | [IEM MRMS](https://mesonet.agron.iastate.edu/archive/mrms.php) | MTArchive Oct 2014 | selected fields (MultiSensor QPE not confirmed); rolling ~30-day zip cache from 6 Aug 2026 | university copy |
| dynamical.org (Icechunk Zarr, Source Cooperative/AWS) | [catalog](https://dynamical.org/catalog/noaa-mrms-conus-analysis-hourly/) | 2020-10-15 | 1-h Pass 1/Pass 2 rates, CONUS only | third-party reformat of NODD AWS and NCEP files |
| NSF NCAR EOL VORTEX-SE | not read | 2016–2017 seasons | pre-v12 campaign subsets, outside this product | campaign copy |

Sources by row: NCEP listing ([NCO](https://mrms.ncep.noaa.gov/2D/MultiSensor_QPE_01H_Pass2/)); [SCN 20-72](https://www.weather.gov/media/notification/pdf2/scn20-72mrms_v12_aaa.pdf); AWS [registry](https://registry.opendata.aws/noaa-mrms-pds/) and [bucket listings](https://noaa-mrms-pds.s3.amazonaws.com/?list-type=2&prefix=CONUS/MultiSensor_QPE_01H_Pass2_00.00/&delimiter=/&max-keys=5), [NWS NODD notes 2023](https://www.weather.gov/media/wrn/NWS_NODD_AWS_Office_Hours_Notes.pdf); [NODD list](https://www.noaa.gov/nodd/datasets) and [GCS listing](https://storage.googleapis.com/storage/v1/b/noaa-mrms/o?delimiter=/&prefix=CONUS/MultiSensor_QPE_01H_Pass2_00.00/&maxResults=20); [Planetary Computer](https://planetarycomputer.microsoft.com/dataset/noaa-mrms-qpe-24h-pass2); IEM; dynamical.org.

- **Who loads the buckets:** not found. The AWS registry and NWS's notes don't name the system or the loader. Planetary Computer says the GRIB2 is "delivered to Azure as part of the NOAA Open Data Dissemination (NODD) Program". In March 2023 NWS wrote "We are in the process of backfilling MRMS to Fall 2020", so the 2020–2022 part of the AWS bucket was at least partly filled later ([NWS, 2023](https://www.weather.gov/media/wrn/NWS_NODD_AWS_Office_Hours_Notes.pdf)). (Moderate)
- **NOAA archives:** no NCEI or CLASS archive of the operational grids was found. NCEI's [Precipitation Time Series Explorer](https://www.ncei.noaa.gov/products/precipitation-time-series-explorer) builds derived time series from Pass 2 1-hour data "from Oct. 1, 2020". NCEI's [NEXRAD QPE CDR](https://www.ncei.noaa.gov/products/climate-data-records/precipitation-nexrad-qpe) covers only Jan 2002–Dec 2011. IEM says AWS archiving from Oct 2020 "obsoleted much of the utility" of its own raw archive. (Moderate: an absence after targeted searches)
- **Plainly:** no host besides the AWS bucket was found to hold the full record since Oct 2020.

## Kind of dataset and inputs

It is a radar and gauge blend, gap-filled with model and climatology fields ([WDTD guide, v12.2](https://vlab.noaa.gov/web/wdtd/-/multi-sensor-qpe); [Martinaitis et al., 2020](https://repository.library.noaa.gov/view/noaa/26144/noaa_26144_DS1.pdf)). (High)

- **Radars:**
  - The WSR-88D network, plus radars from Environment and Climate Change Canada (ECCC).
  - v12.0 (14 Oct 2020) put only Canadian C-band radars into the CONUS reflectivity mosaics ([SCN 20-72](https://www.weather.gov/media/notification/pdf2/scn20-72mrms_v12_aaa.pdf)).
  - v12.2 (21 Apr 2022) dropped the C-bands and processes 23 of the 25 Canadian S-band radars ([SCN 22-27](https://www.weather.gov/media/notification/pdf2/scn22-27_mrms_v12.2_aaa.pdf)).
  - An ECCC scan change cut Canadian data out of MRMS from 5 June to 28 Nov 2023 ([NSSL news](https://inside.nssl.noaa.gov/mrms/news/)).
  - NSSL's slides give about 180 radars in all ([NSSL, 2021](https://www.nssl.noaa.gov/about/events/review2021/presentations/NSSL2021LabReviewMRMS.pdf)). (High)
- **TDWRs, commercial and gap-filling radars:**
  - NSSL says MRMS as a whole ingests commercial radars and TDWRs ([NSSL](https://nssl.noaa.gov/projects/mrms/)). Nothing found says they feed MultiSensor QPE.
  - v12.1 added the Alamosa, CO gap-filling radar to several QPE products ([SCN 21-17](https://www.weather.gov/media/notification/pdf2/scn21-17mrms_v12.1.pdf)). (Low on TDWRs and commercial radars)
- **Gauges:** the HADS, MADIS and RR5HFO networks, about 20,000 gauges hourly ([NSSL, 2021](https://www.nssl.noaa.gov/about/events/review2021/presentations/NSSL2021LabReviewMRMS.pdf)). In 2016 there were about 7,000 HADS gauges, before MADIS was added ([Zhang et al., 2016](https://repository.library.noaa.gov/view/noaa/15285/noaa_15285_DS1.pdf)). CoCoRaHS is used only to evaluate it. The MADIS providers were not found. (Moderate on counts)
- **Mountain Mapper:** gauges spread over the PRISM monthly climatology, for the western US and British Columbia. Since v12 it is only an input to MultiSensor QPE ([WDTD](https://vlab.noaa.gov/web/wdtd/-/qpe-mountain-mapper)). Which PRISM normals period it uses was not found.
- **Models:** an HRRR/RAP blend of 1-hour forecasts for CONUS ("varies based on domain"). HRRR or RAP fields also set the precipitation type and the blend weights.
- **Outside CONUS:** v12.0 extended QPE to Alaska, Hawaii, the Caribbean and Guam. Pass 1 and Pass 2 01H–72H exist for all five domains ([v12.2 supplement](https://www.weather.gov/idp/MRMS_v12.2_Supplemental)). The gaps there are filled by the same scheme, using model QPF and gauges. No satellite input was found (the 2020 method paper left satellite out). The model used in each domain was not found.

## Method

- **Which source goes where:**
  - The gauge-corrected radar QPE is the primary source, weighted by the Radar Quality Index (RQI: beam blockage, and beam height relative to the freezing level).
  - The NWP 1-h QPF fills snow, and stratiform rain over flat terrain.
  - Mountain Mapper fills stratiform rain over complex terrain.
  - The sources are blended ([WDTD](https://vlab.noaa.gov/web/wdtd/-/multi-sensor-qpe); [Martinaitis et al., 2020](https://repository.library.noaa.gov/view/noaa/26144/noaa_26144_DS1.pdf)). (High)
- **Pass 2:** the same field, rerun later so more gauge reports arrive.
  - Since v12.1 (24 Feb 2021), Pass 1 runs 20 minutes after the hour and Pass 2 60 minutes after (they were 60 and 120). This cost Pass 1 about 28% of CONUS gauges (about 5,000), 41% in Alaska, 46% in the Caribbean, 42% in Guam and 68% in Hawaii. Pass 2's loss was "negligible" except in the Caribbean (21%) and Guam (16%) ([NCO v12.1 supplement](https://www.nco.ncep.noaa.gov/pmb/changes/MRMS_SCN_v12.1_Upgrade_Supplemental.pdf), Table 9).
  - NCEP's live listing shows Pass 2 files posted 56–57 minutes after their hour. (Moderate: see Conflicts)
- **Measured vs computed:**
  - Measured: radar moments and gauge reports.
  - Computed: everything in the product (the radar rates, the bias correction, Mountain Mapper, the blend), plus the model forecasts.
- **Update cycle:** hourly at the top of the hour; 1, 3, 6, 12, 24, 48 and 72 h accumulations on a 1-km (0.01°) grid.
- **How the excluded products differ:**
  - RadarOnly QPE uses no gauges and sums the 2-minute surface rate, so its 1-h field updates every 2 minutes ([WDTD](https://vlab.noaa.gov/web/wdtd/-/qpe-radar-only)).
  - v12.0 replaced the pre-2020 GaugeCorrected and MountainMapper QPEs with Pass 1 and Pass 2, which reuse their WMO codes ([SCN 20-72](https://www.weather.gov/media/notification/pdf2/scn20-72mrms_v12_aaa.pdf)).
  - The MRMS reanalyses (the basis of NCEI's 2002–2011 CDR) were not researched.

## Organizations

| Organization | Role |
|---|---|
| NOAA NSSL (OAR) | develops it. It runs a near-identical on-premises real-time system and, since Jan 2021, a 24/7 development system on AWS, from which v12 releases go to NWS ([NSSL, 2021](https://www.nssl.noaa.gov/about/events/review2021/presentations/NSSL2021LabReviewMRMS.pdf)) |
| OU CIWRO (formerly CIMMS) | develops and maintains it jointly with NSSL ([CIWRO, 2025](https://ou.edu/content/dam/ciwro/documents/impact-brief-mrms-2-2025.pdf)). OU holds the commercial licensing right ([NSSL](https://www.nssl.noaa.gov/projects/mrms/)) |
| NWS / NCEP Central Operations | runs the operational system as an IDP application (since 2014; v12.0 on 14 Oct 2020) and serves the web, LDM and SBN feeds ([OSTI R2O](https://vlab.noaa.gov/web/osti-r2o/mrms); [SCN 20-72](https://www.weather.gov/media/notification/pdf2/scn20-72mrms_v12_aaa.pdf)) |
| NWS (OSTI, WDTD), GSL/ESRL | collaborate on development; NWS WDTD trains users. WFOs and RFCs are the primary users ([WDTD](https://vlab.noaa.gov/web/wdtd/-/multi-sensor-qpe)) |
| ECCC | supplies the Canadian radar data and tells NSSL of scan changes ([NSSL news](https://inside.nssl.noaa.gov/mrms/news/)) |
| NOAA NODD with AWS, Google and Microsoft | host the cloud copies; who loads them was not found |
| Funding (words only) | the MultiSensor QPE research was paid for by a NOAA OWAQ JTTI grant and by OAR under the NOAA–OU cooperative agreement ([Martinaitis et al., 2020](https://repository.library.noaa.gov/view/noaa/26144/noaa_26144_DS1.pdf)). Who pays for the operational run was not found, and no contractor was named |

## Bearing on the R* statements

| Finding | RRS-1 (2+ independent copies) | D-2 (storage single point of failure) | DIRS-3 (external feeds) | DIRS-4 (outside processing) |
|---|---|---|---|---|
| Only AWS us-east-1 holds Oct 2020–Jul 2022 | contradicts (for 2020–22) | supports (for 2020–22) | – | – |
| AWS, Google and Azure (westeurope) copies from Jul 2022 | supports (from Jul 2022) | contradicts (from Jul 2022) | – | – |
| No NCEI/CLASS archive; NCEP keeps ~24 h | contradicts | supports | – | – |
| ECCC radars (2023 outage), MADIS gauges, HRRR/RAP | – | – | supports | – |
| NCO's IDP system runs it; NSSL keeps parallel research systems (on-prem, AWS) | – | – | – | supports (needs NCO's system; NSSL's systems are a fallback in research only) |

## Conflicts

- **Latency and gauge share:**
  - The WDTD guide gives Pass 1 at 20 min with 10% of gauges and Pass 2 at 60 min with 60%. Its own Limitations section, and Planetary Computer ("60-65%" and "99% of gauges"), give 60/120 min.
  - NCO's supplement shows 60/120 were the v12.0 values, cut on 24 Feb 2021. The latency figures are therefore settled.
  - The gauge shares remain unresolved, because no current NOAA source gives the share each pass includes.
- **v12.1 date:** [SCN 21-17](https://www.weather.gov/media/notification/pdf2/scn21-17mrms_v12.1.pdf) gives "Effective February 23, 2021", [NSSL's news](https://inside.nssl.noaa.gov/mrms/news/) gives 24 Feb 2021, and the out-of-date [OSTI page](https://vlab.noaa.gov/web/osti-r2o/mrms) gives 4 Feb 2021. This answer uses NSSL's 24 Feb.
- **Record start:** the AWS folders begin 20201014, NCEI's PTE says "Oct. 1, 2020", and dynamical.org gives 2020-10-15. This is unresolved: the first files were not checked one by one.

## Gaps

- **Who loads the NODD buckets, and from which NCO system:** not found. NOAA's NODD program office holds the answer; ask through the NODD contact.
- **Missing days in the AWS record:** not checked. Use a full listing of `noaa-mrms-pds`.
- **EOL VORTEX-SE subsets and the MRMS reanalyses:** not read.
- **Whether TDWRs or commercial radars feed MultiSensor QPE, which PRISM normals Mountain Mapper uses, and the model used in each domain outside CONUS:** not found. NSSL's MRMS team holds these.
- **Budget:** the token budget, not the evidence, ended the research (193,000 of 240,000 tokens, in 18 of 30 minutes).

## Sources

- NOAA/NWS: [WDTD Multi-Sensor QPE guide](https://vlab.noaa.gov/web/wdtd/-/multi-sensor-qpe); [WDTD Mountain Mapper](https://vlab.noaa.gov/web/wdtd/-/qpe-mountain-mapper); [WDTD RadarOnly QPE](https://vlab.noaa.gov/web/wdtd/-/qpe-radar-only); [SCN 20-72 (v12.0), 2020](https://www.weather.gov/media/notification/pdf2/scn20-72mrms_v12_aaa.pdf); [SCN 21-17 (v12.1), 2021](https://www.weather.gov/media/notification/pdf2/scn21-17mrms_v12.1.pdf); [SCN 22-27 (v12.2), 2022](https://www.weather.gov/media/notification/pdf2/scn22-27_mrms_v12.2_aaa.pdf); [MRMS v12.2 Supplemental](https://www.weather.gov/idp/MRMS_v12.2_Supplemental); [NCO MRMS v12.1 Supplemental, 2021](https://www.nco.ncep.noaa.gov/pmb/changes/MRMS_SCN_v12.1_Upgrade_Supplemental.pdf); [OSTI R2O MRMS](https://vlab.noaa.gov/web/osti-r2o/mrms); [NWS NODD AWS Office Hours notes, 2023](https://www.weather.gov/media/wrn/NWS_NODD_AWS_Office_Hours_Notes.pdf); [NCEP MultiSensor_QPE_01H_Pass2 listing](https://mrms.ncep.noaa.gov/2D/MultiSensor_QPE_01H_Pass2/)
- NOAA/NSSL and CIWRO: [NSSL MRMS project page](https://www.nssl.noaa.gov/projects/mrms/); [NSSL MRMS news](https://inside.nssl.noaa.gov/mrms/news/); [NSSL Science Review MRMS slides, 2021](https://www.nssl.noaa.gov/about/events/review2021/presentations/NSSL2021LabReviewMRMS.pdf) (read via Wayback copy); [CIWRO MRMS impact brief, 2025](https://ou.edu/content/dam/ciwro/documents/impact-brief-mrms-2-2025.pdf)
- Hosts: [NOAA NODD dataset list](https://www.noaa.gov/nodd/datasets); [AWS registry, noaa-mrms-pds](https://registry.opendata.aws/noaa-mrms-pds/); [AWS bucket listing](https://noaa-mrms-pds.s3.amazonaws.com/?list-type=2&prefix=CONUS/MultiSensor_QPE_01H_Pass2_00.00/&delimiter=/&max-keys=5); [Google Cloud noaa-mrms listing](https://storage.googleapis.com/storage/v1/b/noaa-mrms/o?delimiter=/&prefix=CONUS/MultiSensor_QPE_01H_Pass2_00.00/&maxResults=20); [Planetary Computer, MRMS QPE 1-h Pass 2](https://planetarycomputer.microsoft.com/dataset/noaa-mrms-qpe-1h-pass2); [Planetary Computer, 24-h Pass 2](https://planetarycomputer.microsoft.com/dataset/noaa-mrms-qpe-24h-pass2); [IEM MRMS archives](https://mesonet.agron.iastate.edu/archive/mrms.php); [dynamical.org MRMS catalog](https://dynamical.org/catalog/noaa-mrms-conus-analysis-hourly/); [NCEI Precipitation Time Series Explorer](https://www.ncei.noaa.gov/products/precipitation-time-series-explorer); [NCEI NEXRAD QPE CDR](https://www.ncei.noaa.gov/products/climate-data-records/precipitation-nexrad-qpe)
- Studies: [Martinaitis et al., 2020, J. Hydrometeor.](https://repository.library.noaa.gov/view/noaa/26144/noaa_26144_DS1.pdf); [Zhang et al., 2016, BAMS](https://repository.library.noaa.gov/view/noaa/15285/noaa_15285_DS1.pdf)
