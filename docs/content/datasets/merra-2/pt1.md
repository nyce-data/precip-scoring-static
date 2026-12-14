MERRA-2 is a reanalysis: NASA GMAO runs a frozen weather model and assimilation system (GEOS-5.12.4, 3D-Var) over 1980 to the present and publishes the results monthly, about three weeks after each month ends. The latest monthly land-forcing file is October 2026 (posted 25 Nov 2026). GES DISC is the archive of record. All MERRA-2 collections now sit in one AWS Region (us-west-2), in the same Earthdata Cloud bucket that the AWS Open Data registry entry points to. No full, independent public copy was found. Over low-latitude land, MERRA-2 replaces the model's own precipitation (PRECTOT) with a gauge-corrected field (PRECTOTCORR). That field drives the land surface and is built from NOAA CPC's gauge analysis, with CMAP over Africa. **Overall confidence: high** on hosts, method and correction products; **moderate** on organizational roles and on secondary copies.

## Hosts and copies

| Host | URL | Stores or points | Kind | Complete and current? |
|---|---|---|---|---|
| NASA GES DISC (Earthdata Cloud: HTTPS, S3, OPeNDAP in the Cloud, Giovanni) | [earthdata.nasa.gov/data/projects/merra-2](https://www.earthdata.nasa.gov/data/projects/merra-2) | Stores, in bucket `gesdisc-cumulus-prod-protected`, us-west-2 | Shared NASA archive (DAAC); **archive of record** | All 104 collections, 1980 to Oct/1 Nov 2026 |
| Registry of Open Data on AWS | [registry.opendata.aws/nasa-merra-2](https://registry.opendata.aws/nasa-merra-2/) | Points to the same bucket (controlled access, GES DISC credentials) | Catalog entry, not a copy | Same as GES DISC |
| NCCS (Discover) | [GMAO data access page](https://gmao.gsfc.nasa.gov/gmao-products/merra-2/data-access_merra-2/) | Stores GMAO's product files under `/discover/nobackup/projects/gmao/merra2/data/products/` | The producer's own working copy at Goddard; NCCS account holders only | Not stated |
| NSF NCAR GDEX | [d927358](https://gdex.ucar.edu/datasets/d927358/) | Stores a reorganized "convenience-copy" | Copy of one collection (M2TMNXSLV), not FLX/LFO | Through 2026-05; updated "Irregularly" |
| Google Earth Engine | [NASA/GSFC/MERRA/flx/2](https://developers.google.com/earth-engine/datasets/catalog/NASA_GSFC_MERRA_flx_2) | Stores ingested images | Copy of selected collections, including M2T1NXFLX | M2T1NXFLX through 2026-11-01 |
| Copernicus or other mirror | — | None found | — | — |

Sources by row: [NASA Earthdata, 2026](https://www.earthdata.nasa.gov/data/projects/merra-2) ("Data in the Cloud" tab); [NASA CMR, M2T1NXFLX record](https://cmr.earthdata.nasa.gov/search/collections.umm_json?short_name=M2T1NXFLX); [AWS registry](https://registry.opendata.aws/nasa-merra-2/); [GMAO, data access](https://gmao.gsfc.nasa.gov/gmao-products/merra-2/data-access_merra-2/); [NCAR GDEX d927358](https://gdex.ucar.edu/datasets/d927358/); [Earth Engine catalog](https://developers.google.com/earth-engine/datasets/catalog/NASA_GSFC_MERRA_flx_2).

- **One Region, one bucket (high).** GES DISC says "All MERRA-2 collections have been migrated to the cloud archive in the AWS US-West-2 region" ([NASA Earthdata, 2026](https://www.earthdata.nasa.gov/data/projects/merra-2)). The CMR records for M2T1NXFLX, M2T1NXLFO and M2TMNXLFO each name `s3://gesdisc-cumulus-prod-protected/...`, and each has a single GES_DISC record with no on-premises twin ([NASA CMR](https://cmr.earthdata.nasa.gov/search/collections.umm_json?short_name=M2T1NXFLX)). The AWS registry lists ARNs in that same bucket ([AWS registry](https://registry.opendata.aws/nasa-merra-2/)), so it is **the same Earthdata Cloud bucket, not a separate copy**. *RRS-1: contradicts. D-2: supports.*
- **Same arrangement as IMERG and GPCP (moderate).** GES DISC staff place all GES DISC data in us-west-2 ([Earthdata Forum, 2026](https://forum.earthdata.nasa.gov/viewtopic.php?t=8190)). GES DISC's guidance says that by 30 Sep 2026 its on-premises archives keep only a "rolling" pass-through, with Earthdata Cloud "the primary host of all GES DISC data" ([GES DISC migration guidance](https://github.com/nasa/gesdisc-tutorials/blob/main/user-guidance/GES_DISC_Migration_to_Earthdata_Website_and_Earthdata_Cloud.md)). MERRA-2 is not named in that guidance, but it covers all GES DISC data. *D-2: supports.*
- **Other copies are partial or restricted (moderate).** The NCCS copy is GMAO's own files on a `nobackup` file system at the same Goddard center that produces the data. It is a second location, not a verified archive copy. GDEX and Earth Engine hold subsets. *RRS-1: contradicts for a full, independent copy; the NCCS copy is weak partial support.*
- **DOIs:** each collection has its own (M2T1NXFLX 10.5067/7MCPBJ41Y0K6; M2T1NXLFO 10.5067/L0T5GEG1NYFA; M2TMNXLFO 10.5067/5V7K6LJD44SY) ([NASA CMR](https://cmr.earthdata.nasa.gov/search/collections.umm_json?short_name=M2T1NXFLX)).

## Precipitation: what is observed and what is modeled

- **Two fields (high).** PRECTOT is "total precipitation from atm model physics"; PRECTOTCORR is the "Bias corrected total precipitation", the forcing "for the land" ([GMAO Office Note 9](https://gmao.gsfc.nasa.gov/pubs/docs/Bosilovich785.pdf)). It is archived in the FLX and LFO collections. **Conflict:** the same document's M2T1NXLFO table lists only PRECCUCORR, PRECLSCORR and PRECSNOCORR, with no PRECTOTCORR row. Neither the Earth Engine band list nor a file was checked to settle this.
- **Correction products (high).** Over land outside Africa, the correction uses NOAA CPC's Unified gauge analysis (CPCU, daily 0.5°). Its "V1.0" product covers 1979–2005 and its "real-time" product covers 2006 on. Over Africa it uses CMAP (pentad 2.5°) ([Reichle & Liu, GMAO TM vol. 35, 2014](https://ntrs.nasa.gov/api/citations/20150000725/downloads/20150000725.pdf); [Reichle et al., GMAO TM vol. 59, 2021](https://gmao.gsfc.nasa.gov/media/publications/zbly36ziNFDFbmYmvhQeVqPhUo/Reichle1344.pdf); [Reichle et al., slides, 2017](https://ntrs.nasa.gov/api/citations/20170011571/downloads/20170011571.pdf)). TM 35's table lists GPCP v2.1 for ocean and Africa through Sep 2009, then "CMAP/GPCPv2.1-clim". There, GPCP v2.1 is a fixed reference: CMAP is rescaled, pentad by pentad, to the smoothed 1979–2008 GPCPv2.1 climatology. That is the 2014 plan, and the J. Climate paper that would confirm production use was not read. Separately, the atmosphere assimilated satellite rain rates from SSM/I (1987–2009) and TMI (1998–2015), neither running to the present ([Gelaro et al., 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC6999672/), Table 1). TM 59 notes that CPCU shows spurious jumps outside North America after the 2006 switch to the real-time product.
- **Latitude taper (high).** The correction is full strength equatorward of 42.5°, "tapers back to MERRA-2 model generated precipitation poleward of 42.5° latitude, and is completely MERRA-2 precipitation poleward of 62.5°" ([Office Note 9](https://gmao.gsfc.nasa.gov/pubs/docs/Bosilovich785.pdf); [Gelaro et al., 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC6999672/)).
- **Feedback (high).** The corrected field is read into the coupled system and replaces the model's precipitation reaching the land. It also modulates aerosol wet removal. The atmosphere's moisture variables "are not directly modified but can be indirectly modified through subsequent feedback with the land surface" ([TM vol. 35](https://ntrs.nasa.gov/api/citations/20150000725/downloads/20150000725.pdf)).
- **Observed versus modeled.** Observed: daily (CPCU) or pentad (CMAP) totals over low-latitude land. Modeled: PRECTOT everywhere, all precipitation poleward of 62.5° and over oceans, and the sub-daily timing. That timing came from MERRA through Feb 2016 and from GEOS FP-IT after that ([slides, 2017](https://ntrs.nasa.gov/api/citations/20170011571/downloads/20170011571.pdf)). FP-IT was replaced by GEOS-IT in 2024 ([GMAO products](https://gmao.gsfc.nasa.gov/gmao-products/)), and **which background MERRA-2 uses now was not found**. *DIRS-3: supports (CPC's gauge feed). DIRS-4: supports (a second GMAO stream supplies the background).*

## Method and schedule

- **System (high):** GEOS-5.12.4, 3D-Var based on GSI, 6-hour cycle, FGAT and incremental analysis update ([Gelaro et al., 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC6999672/); [GMAO system characteristics](https://gmao.gsfc.nasa.gov/gmao-products/merra-2/system-characteristics_merra-2/)).
- **Schedule (high):** "a latency of approximately three weeks after the end of the previous month" ([NASA Earthdata](https://www.earthdata.nasa.gov/data/projects/merra-2)). A GES DISC answer says files usually appear between the 20th and 23rd of the following month ([Earthdata Forum](https://forum.earthdata.nasa.gov/viewtopic.php?t=386)). CMR shows M2TMNXLFO through October 2026 and M2T1NXFLX/LFO through 1 Nov 2026, updated 2026-11-25 ([CMR granules](https://cmr.earthdata.nasa.gov/search/granules.json?short_name=M2TMNXLFO&sort_key=-start_date&page_size=1)). GMAO's status page on 7 Dec showed MERRA-2 "Nominal", completed through 2026-11-27 18z, with archive delivery through 2026-10-31 ([GMAO status](https://gmao.gsfc.nasa.gov/operations/status.php)).

## Other inputs (by type)

Conventional data (radiosondes, aircraft, surface land and marine) come through NCEP, ECMWF, JMA and ICOADS. Satellite radiances, wind vectors, GPS radio occultation and NASA ozone profiles come from NOAA/NESDIS, EUMETSAT, JMA and other suppliers ([McCarty et al., GMAO TM vol. 46, 2016](https://gmao.gsfc.nasa.gov/pubs/docs/McCarty885.pdf)). Aerosol optical depth comes from AVHRR, MODIS, MISR and AERONET. Sea surface temperature and sea ice come from CMIP before 1982, NOAA OISST from 1982 to Mar 2006, and OSTIA from Apr 2006 ([Gelaro et al., 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC6999672/)). *DIRS-3: supports (high).* GMAO's slides say success "critically depends on having high-quality global precipitation products with suitable latency".

## Organizations

- **GMAO** produces MERRA-2 on NCCS supercomputers. It calls itself "not an operational center" with "no backup capabilities that ensure data production or distribution continues when the systems are down" ([GMAO products](https://gmao.gsfc.nasa.gov/gmao-products/)). *D-2 and DIRS-4: support.*
- **NCCS / NASA High-End Computing** provides the computing ([Gelaro et al., 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC6999672/)).
- **GES DISC** archives and distributes MERRA-2. It is one of NASA's 12 DAACs, which ESDIS manages, and **ESDIS** runs Earthdata Cloud on AWS ([NASA OIG IG-20-011, 2020](https://oig.nasa.gov/docs/IG-20-011.pdf)). *DIRS-4: supports (hosting depends on AWS).*
- **Suppliers:** NOAA CPC (CPCU gauges, CMAP), NCEP and other agencies (observations), and the producers of OISST (NOAA) and OSTIA (sea surface temperature and sea ice).
- **Contractor roles and funding were not found** (left to Part 3).

## How the siblings differ

- **MERRA** (1979–Feb 2016) is ended ([GMAO](https://gmao.gsfc.nasa.gov/gmao-products/merra/)).
- **MERRA-21C** starts in 1998, at about 25 km with hybrid 4D-EnVar. It is in production but not released: "Data release coming soon" ([GMAO](https://gmao.gsfc.nasa.gov/gmao-products/merra-21c/)).
- **GEOS-IT** (1998 to the present, GEOS-5.29.4) is for approved instrument teams only ([GMAO](https://gmao.gsfc.nasa.gov/gmao-products/geos-it/)).
- **GEOS FP** is the real-time analysis and forecast on the newest system ([GMAO products](https://gmao.gsfc.nasa.gov/gmao-products/)).

## Gaps

- **Not read:** the Reichle et al. 2017 J. Climate paper (AMS returned 403; only the 2017 slides were read), the ESDIS and GES DISC "About" pages, and Randles et al. 2017. So the following are not confirmed:
  - whether GPCP is still used;
  - which background (FP-IT or GEOS-IT) now times PRECTOTCORR;
  - the contractor roles.

  ESDIS and GMAO hold these; Part 3 can ask.
- **Availability Zones:** whether GES DISC keeps any MERRA-2 copy outside us-west-2 is not public. ESDIS holds it.
- **Not checked:** Earth Engine's LFO holdings and how complete the NCCS copy is. A search snippet says NCCS's Centralized Storage System (`/css`) holds "NASA and ensemble climate reanalyses, e.g., MERRA-2". That page returned 404, and it could add a curated NCCS copy at Goddard to the hosts table.
- **Time limit:** the time budget, not the evidence, ended the research.

## Sources

- [NASA Earthdata/GES DISC, MERRA-2 project page, 2026](https://www.earthdata.nasa.gov/data/projects/merra-2)
- [NASA CMR, M2T1NXFLX, M2T1NXLFO, M2TMNXLFO collection records](https://cmr.earthdata.nasa.gov/search/collections.umm_json?short_name=M2T1NXFLX)
- [NASA CMR, latest M2TMNXLFO granule](https://cmr.earthdata.nasa.gov/search/granules.json?short_name=M2TMNXLFO&sort_key=-start_date&page_size=1)
- [Registry of Open Data on AWS, NASA MERRA-2](https://registry.opendata.aws/nasa-merra-2/)
- [GES DISC, Migration to Earthdata Website and Earthdata Cloud](https://github.com/nasa/gesdisc-tutorials/blob/main/user-guidance/GES_DISC_Migration_to_Earthdata_Website_and_Earthdata_Cloud.md)
- [GES DISC, Earthdata Forum: AWS region, 2026](https://forum.earthdata.nasa.gov/viewtopic.php?t=8190)
- [GES DISC, Earthdata Forum: MERRA-2 latency](https://forum.earthdata.nasa.gov/viewtopic.php?t=386)
- [GMAO, MERRA-2 data access](https://gmao.gsfc.nasa.gov/gmao-products/merra-2/data-access_merra-2/)
- [GMAO, products page](https://gmao.gsfc.nasa.gov/gmao-products/)
- [GMAO, MERRA-2 system characteristics](https://gmao.gsfc.nasa.gov/gmao-products/merra-2/system-characteristics_merra-2/)
- [GMAO, production status, 7 Dec 2026](https://gmao.gsfc.nasa.gov/operations/status.php)
- [GMAO, MERRA](https://gmao.gsfc.nasa.gov/gmao-products/merra/), [MERRA-21C](https://gmao.gsfc.nasa.gov/gmao-products/merra-21c/), [GEOS-IT](https://gmao.gsfc.nasa.gov/gmao-products/geos-it/) pages
- [Bosilovich et al., GMAO Office Note 9, MERRA-2 File Specification](https://gmao.gsfc.nasa.gov/pubs/docs/Bosilovich785.pdf)
- [Gelaro et al., 2017, J. Climate (PMC author manuscript)](https://pmc.ncbi.nlm.nih.gov/articles/PMC6999672/)
- [Reichle & Liu, 2014, GMAO TM vol. 35](https://ntrs.nasa.gov/api/citations/20150000725/downloads/20150000725.pdf)
- [Reichle et al., 2021, GMAO TM vol. 59](https://gmao.gsfc.nasa.gov/media/publications/zbly36ziNFDFbmYmvhQeVqPhUo/Reichle1344.pdf)
- [Reichle et al., 2017, Land Surface Precipitation and Hydrology in MERRA-2 (slides)](https://ntrs.nasa.gov/api/citations/20170011571/downloads/20170011571.pdf)
- [McCarty et al., 2016, GMAO TM vol. 46](https://gmao.gsfc.nasa.gov/pubs/docs/McCarty885.pdf)
- [NASA OIG, IG-20-011, 2020](https://oig.nasa.gov/docs/IG-20-011.pdf)
- [NSF NCAR GDEX, d927358](https://gdex.ucar.edu/datasets/d927358/)
- [Google Earth Engine, NASA/GSFC/MERRA/flx/2](https://developers.google.com/earth-engine/datasets/catalog/NASA_GSFC_MERRA_flx_2)
