**Direct answer.** GMAO makes MERRA-2 in-house, on computers it does not own. Its GSI analysis screens and bias-corrects observations automatically, and the radiance bias correction is computed inside the analysis. The analysis runs in GEOS-5.12.4 on NCCS's Discover supercomputer, which another Goddard office operates. Problems found after release are fixed by reissuing granules with a new version digit. The 401 months are April 2019 (monthly 3D collections only), September 2020 and June–September 2021. Nothing links MERRA-2 to a live outside calibration service. The data are open: netCDF-4 files with DOIs, read by free tools. Downloading needs a free Earthdata Login and a GES DISC licence agreement. The weak point is the code: the exact MERRA-2 system is not shown to be rebuildable from public code, and no run guide exists. **Overall confidence: moderate.** It is high for the reprocessing, the bias correction and the formats, and low for whether the code can be rebuilt.

## Processing and quality control

- **Screening is automatic, inside the GSI analysis.** GMAO's input-observation report describes changes "to both the thinning mesh and gross error checks". Gelaro et al. note that larger observation errors let more "outliers" pass "the quality control procedure in the analysis". Departures of observations that passed QC feed the next cycle's bias estimates. The "GMAO operations group" monitored production. No source read describes a manual pre-release check, lists which steps are manual, or explains the QC flags step by step. [GMAO/McCarty 2016](https://gmao.gsfc.nasa.gov/pubs/docs/McCarty885.pdf); [Gelaro et al. 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC6999672/). *Moderate.*
- **Observations** come mainly through NCEP, with others from ECMWF, JMA, EUMETSAT, NCAR, UCAR and CIMSS ([McCarty 2016](https://gmao.gsfc.nasa.gov/pubs/docs/McCarty885.pdf); subagent reading, not checked by me). Checks made by the observation providers were not researched here.
- **Precipitation correction.** It uses "publicly available, observationally based global precipitation products", disaggregated to hourly ([Gelaro et al. 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC6999672/)). The latitude blend comes from Part 1: CPC Unified gauges, CMAP over Africa, a GPCP climatology, and a taper between 42.5° and 62.5° ([Part 1](dataset.html?id=merra-2&part=1)). GMAO's forcing files for later GEOS runs sit on Discover under `gmao_ops/.../precip_CPCUexcludeAfrica-CMAP_corrected_MERRA` ([GEOS-S2S-3 issue](https://github.com/GEOS-ESM/GEOS-S2S-3/issues/85)). That example comes from a 2026 system, not MERRA-2 itself.
- **Production stream.** Production began in June 2014 in four streams, which merged into one near-real-time stream (stream 4) in mid 2015 ([Gelaro et al. 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC6999672/)).
- **Error fixes.** The run ID is MERRA2_SVv, where S is the stream and Vv the version. A version change means "a problem was encountered after product release" ([GMAO File Specification](https://gmao.gsfc.nasa.gov/pubs/docs/Bosilovich785.pdf)). GES DISC's record lists each reprocessing with its reason, and the granule metadata carries it ([GES DISC records](https://docserver.gesdisc.eosdis.nasa.gov/public/project/MERRA/Records_MERRA-2_Data_Reprocessing_and_Service_Changes.pdf)). *High.* The 401 months:

| Months | Collections | Reason (GES DISC) | Archived |
|---|---|---|---|
| April 2019 | monthly 3D collections only | adjust the definition of undefined (below-ground) points to match the daily files | 17 Jun 2019 |
| September 2020 | all | "an issue … associated with satellite (AIRS) data" | 5 Nov 2021 |
| June–September 2021 | all | fix "a warm bias in the near-surface temperatures and related quantities" | 17 Dec 2021 |

*Source for every row: the [GES DISC reprocessing record](https://docserver.gesdisc.eosdis.nasa.gov/public/project/MERRA/Records_MERRA-2_Data_Reprocessing_and_Service_Changes.pdf), p. 1–3.* The September 2020 and June–September 2021 rows match the months NASA's LIS team names ([LISF #1501](https://github.com/NASA-LIS/LISF/discussions/1501)). A forum user's "Aug–Sep 2020" ([Earthdata Forum](https://forum.earthdata.nasa.gov/viewtopic.php?p=23044)) is not borne out: the record lists only September 2020. The same record lists reissues outside the 401 stream, which change a file version rather than the stream digit. M2SMNXEDI was reissued in April 2023 to fix its "icing days" variable (v2_0 to v2_1), and M2_TMAX_PM25 in April 2023 for country boundaries. The 401 renaming also broke NASA's LIS land model, which "will only read in the \"400\" values". Its team worked around this with symbolic links ([LISF #1501](https://github.com/NASA-LIS/LISF/discussions/1501)), so a reissue reaches users only if their software handles it. McCarty's report shows one production error with no reissue on record. SSU channel 3 was wrongly bias corrected in about 10 short periods between 1980 and 1996 "due to misconfiguration of the system" ([McCarty 2016](https://gmao.gsfc.nasa.gov/pubs/docs/McCarty885.pdf)), and there is no reprocessing record for it.

## Calibration

- **Instrument calibration (by type).** The satellite operators calibrate their own sounders and imagers: NOAA, EUMETSAT, NASA and the DMSP program. MERRA-2 uses some records that others had already recalibrated: RSS Version 7 SSM/I radiances, and MSU recalibrated by Zou et al. from 1 Nov 1986 ([McCarty 2016](https://gmao.gsfc.nasa.gov/pubs/docs/McCarty885.pdf)). These are fixed inputs, not a service. I did not research the agencies' own calibration.
- **GMAO's own radiance bias correction is in-house.** First, a variational bias correction (Derber and Wu 1998) whose coefficients are updated every cycle inside GSI. Second, a scan-angle correction "updated in-line with the GSI using an offline program". Starting coefficients came from GEOS operations. Several observation types anchor it:
  - channels that are not bias corrected (AMSU-A ch 14, ATMS ch 15, SSU ch 3);
  - GPS radio occultation;
  - conventional data, including radiosondes, which Gelaro et al. call "unbiased".

  Aircraft temperatures get an in-line correction by tail number. GMAO's own assessment notes a limit: SSM/I channel 3 departures show "a marked shift for all instruments beginning in Sept 2002", which the variational scheme appears not to account for. Sources: [McCarty 2016](https://gmao.gsfc.nasa.gov/pubs/docs/McCarty885.pdf); [Gelaro et al. 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC6999672/). *High.*
- **Radiosondes.** RAOBCORE adjustments were used in MERRA version 1 ([Haimberger et al. 2012](https://webdata.wolke.img.univie.ac.at/haimberger/haim12Al.pdf)). No MERRA-2 document I read mentions RAOBCORE or RICH. *Low.*
- **Outside calibration service: none found.** The earlier runs cover CPC Unified, the US gauges, GPM's intercalibration and GPCP ([CPC Unified Pt 2](dataset.html?id=cpc-unified&part=2), [GHCN-Daily Pt 8](dataset.html?id=ghcn-daily&part=8), [IMERG Pt 7](dataset.html?id=imerg-late-run&part=8), [GPCP Pt 7](dataset.html?id=gpcp-daily&part=8)). Those are input products made by others.

## Software and computers

| Component | Owner / operator | Published? | Licence | Can the MERRA-2 version be rebuilt? |
|---|---|---|---|---|
| GEOS-5 model and ADAS (MERRA-2 = 5.12.4) | GMAO | yes, [GEOS-ESM on GitHub](https://github.com/GEOS-ESM/GEOSgcm) (repos date from about 2019) | **conflict:** GitHub says Apache-2.0 ("previously … NOSA 1.3"); [GMAO's page](https://gmao.gsfc.nasa.gov/geos-systems/accessing-geos-software/) says NOSA 1.1 or later | not shown: no 5.12 or MERRA-2 tag on the [tag pages read](https://github.com/GEOS-ESM/GEOSadas/tags); older pages unread |
| GSI analysis | NCEP origin; NOAA-EMC public copy; GMAO keeps its own copy in [GEOSana_GridComp](https://github.com/GEOS-ESM/GEOSana_GridComp) | yes | [NOAA-EMC/GSI](https://github.com/NOAA-EMC/GSI): LGPL-3.0; GMAO copy inside an Apache-2.0 repo, file headers NCEP-style (org np20) | [DTC](https://dtcenter.org/community-code/gridpoint-statistical-interpolation-gsi) made GSI legacy and withdrew its docs in April 2024 |
| Precipitation-correction code | GMAO | not found (only described in papers) | n/a | no |
| Third-party build stack | ESMF/MAPL (v2.74.1 now), Baselibs, Intel Fortran, MPI, mepo/CMake | mostly open | not checked | build scripts point to NCCS module paths |
| Discover supercomputer | NCCS, in Goddard's CISTO (code 606, HPC 606.2); GMAO is 610.1 in Earth Sciences | n/a | n/a | MERRA-2 files sit on `/discover/nobackup/projects/gmao/merra2/` ([GMAO](https://gmao.gsfc.nasa.gov/reanalysis/MERRA-2/data_access)) |

*Sources by column: owner and licence from the linked repository and GMAO pages; CISTO codes from the [CISTO org chart](https://science.gsfc.nasa.gov/cisto/orgchart/); version 5.12.4 from the [GES DISC README](https://gmao.gsfc.nasa.gov/gmaoftp/mikeb/Harvey/MERRA2.README.pdf), p. 6.* I found no MERRA-2 source that says GSI was "co-developed" with NCEP. The NCEP-style headers and the NOAA-EMC repository show NCEP origin. *Moderate.* NASA's data policy promises "the source code for algorithm software" behind standard products ([Earthdata guidance](https://www.earthdata.nasa.gov/engage/open-data-services-software-policies/data-information-guidance)), but no source shows this was done for the 5.12.4 system.

## Documentation

[GMAO's MERRA-2 documentation page](https://gmao.gsfc.nasa.gov/reanalysis/MERRA-2/docs) lists:
- Gelaro et al. (2017);
- the File Specification;
- tech memos by Bosilovich, McCarty, Randles and Collow;
- Molod et al. (2015) on the model;
- Reichle et al. (2017, *J. Climate*) on the precipitation correction.

The [GES DISC README](https://gmao.gsfc.nasa.gov/gmaoftp/mikeb/Harvey/MERRA2.README.pdf) explains how to read the files (GrADS, ncdump) and the services. Together these describe the method and the files well. None of them is a guide to building or running the MERRA-2 system. *Moderate:* I did not read the tech memos in full.

## FAIR rating by format and route

| Route (format) | F | A | I | R | Rating |
|---|---|---|---|---|---|
| GES DISC HTTPS (netCDF-4 .nc4) | DOI per collection (e.g. M2T1NXSLV [10.5067/VJAFPLI1CSIV](https://doi.org/10.5067/VJAFPLI1CSIV)); CMR record | free [Earthdata Login](https://urs.earthdata.nasa.gov/documentation/for_users/how_to_register), open to anyone who registers, plus a [GES DISC EULA](https://disc.gsfc.nasa.gov/earthdata-login); fails "no login" | open format, documented; [not fully CF-compliant](https://gmao.gsfc.nasa.gov/pubs/docs/Bosilovich785.pdf), ad hoc `standard_name`; units given | provenance good (file spec, history metadata, reprocessing record); licence unclear (see below) | partly FAIR |
| OPeNDAP (Cloud OPeNDAP since 2025) | same | standard protocol, but a login is needed ([401 without it](https://forum.earthdata.nasa.gov/viewtopic.php?t=5626)) | same | same | partly FAIR |
| Subsetting (Harmony / L34RS) | same | login (from what CMR lists; terms not read) | netCDF-4 out; HDF-EOS option retired in 2020 | same | partly FAIR |
| Giovanni | via GES DISC | web tool; login not checked | images and derived files | same | partly FAIR (not verified) |
| Earthdata Cloud direct S3 (us-west-2) | same DOI and CMR | Earthdata Login keys, read-only, "valid for 1 hour", only from inside AWS us-west-2 ([GES DISC](https://data.gesdisc.earthdata.nasa.gov/s3credentialsREADME)) | same files | same | partly FAIR |
| AWS Registry entry | registry page, DOI | points to the same "Controlled Access" bucket ([AWS](https://registry.opendata.aws/nasa-m2t1nxslv/)) | same | says **CC BY 4.0** | partly FAIR |
| Google Earth Engine (M2T1NXFLX only) | catalog entry | needs a Google Earth Engine account; free for research, education and nonprofit use ([GEE](https://developers.google.com/earth-engine/datasets/catalog/NASA_GSFC_MERRA_flx_2)) | Earth Engine's own format, read only on Google's platform | terms set by Google | partly FAIR; proprietary platform |

**Licence conflict (unresolved).** The AWS Registry says CC BY 4.0. The [CMR record](https://cmr.earthdata.nasa.gov/search/collections.umm_json?short_name=M2T1NXSLV&version=5.12.4) names no licence. A search snippet of NASA's 2026 open-data guide says CC0, but I could not open the guide (HTTP 403). No route needs proprietary software except Earth Engine; netCDF-4 is read by free tools. The access routes are moving: GES DISC's on-premises HTTPS and OPeNDAP addresses ended by 30 Sept 2026 ([GES DISC guidance](https://github.com/nasa/gesdisc-tutorials/blob/main/user-guidance/GES_DISC_Migration_to_Earthdata_Website_and_Earthdata_Cloud.md)), the L34RS subsetter was discontinued by 15 Sept 2026 in favour of Harmony's HOSS, which does not regrid ([same guidance](https://github.com/nasa/gesdisc-tutorials/blob/main/user-guidance/GES_DISC_Migration_to_Earthdata_Website_and_Earthdata_Cloud.md)), and GDS was discontinued in April 2026 ([GES DISC records](https://docserver.gesdisc.eosdis.nasa.gov/public/project/MERRA/Records_MERRA-2_Data_Reprocessing_and_Service_Changes.pdf)).

## Against the four risks

| Risk | Verdict | Evidence |
|---|---|---|
| D-4 formats obsolete or proprietary | **contradicted** | netCDF-4 replaced MERRA's HDF-EOS; the HDF-EOS download option was retired; free tools read the files. Only Earth Engine's copy is on a proprietary platform. Partial CF compliance is a weakness, not obsolescence. |
| P-3 critical knowledge undocumented | **partly supported** | The method, inputs, file layout and reprocessing are well documented, which contradicts the risk. Supporting it: no build or run guide; the exact 5.12.4 code is not shown to be public; the precipitation-correction code was not found; the QC and pre-release check steps are not written down; DTC's GSI documentation was withdrawn. |
| DIRS-1 external calibration service | **contradicted** | Bias correction is GMAO's own. Recalibrated SSM/I and MSU records are fixed inputs. No live service was found. |
| DIRS-4 outside processing infrastructure | **supported** | Production and storage run on NCCS Discover, which belongs to CISTO (606), not GMAO (610.1). The build scripts point to NCCS module paths. This is NASA Goddard's own infrastructure, but outside GMAO's control. The input products (CPC Unified, GPCP) don't count as DIRS-4 evidence. |

## Gaps

- **Not found:** the GSI QC steps for MERRA-2 (buddy check, VarQC, flag meanings); any manual pre-release check; observation providers' own checks. GMAO holds these; its internal operations documents are not public.
- **Not found:** whether a GEOS-5.12.4 tag or archive exists. GMAO would know. Older GEOS-ESM tag pages are unread.
- **Not found:** where the precipitation-correction code is published. GMAO holds it.
- **Not checked:** the licences of ESMF, MAPL and Baselibs; whether Giovanni and Harmony need a login.
- **Not read:** NASA's 2026 open-data guide, ESDS-RFC-057 (HTTP 403). It likely settles the CC0 vs CC BY question.
- People, funding and news are left to later runs, as asked.

## Sources

- [NASA GES DISC, Records of MERRA-2 Data Reprocessing and Service Changes, 2026](https://docserver.gesdisc.eosdis.nasa.gov/public/project/MERRA/Records_MERRA-2_Data_Reprocessing_and_Service_Changes.pdf)
- [NASA GMAO, MERRA-2 File Specification (Office Note 9)](https://gmao.gsfc.nasa.gov/pubs/docs/Bosilovich785.pdf)
- [NASA GMAO (McCarty et al.), MERRA-2 Input Observations, TM vol. 46, 2016](https://gmao.gsfc.nasa.gov/pubs/docs/McCarty885.pdf)
- [Gelaro et al., The MERRA-2 reanalysis, J. Climate 2017 (PMC copy)](https://pmc.ncbi.nlm.nih.gov/articles/PMC6999672/)
- [Haimberger et al., radiosonde homogenization, J. Climate 2012](https://webdata.wolke.img.univie.ac.at/haimberger/haim12Al.pdf)
- [NASA GES DISC, MERRA-2 README, 2021](https://gmao.gsfc.nasa.gov/gmaoftp/mikeb/Harvey/MERRA2.README.pdf)
- [Earthdata Forum, MERRA-2 FAQ on file numbering, 2025](https://forum.earthdata.nasa.gov/viewtopic.php?p=22065)
- [Earthdata Forum, MERRA2_401 thread, 2025](https://forum.earthdata.nasa.gov/viewtopic.php?p=23044)
- [NASA LIS, LISF discussion #1501, 2024](https://github.com/NASA-LIS/LISF/discussions/1501)
- [NASA GMAO, Accessing GEOS Software](https://gmao.gsfc.nasa.gov/geos-systems/accessing-geos-software/)
- [GEOS-ESM, GEOSgcm repository](https://github.com/GEOS-ESM/GEOSgcm)
- [GEOS-ESM, GEOSgcm LICENSE](https://github.com/GEOS-ESM/GEOSgcm/blob/main/LICENSE)
- [GEOS-ESM, GEOSadas tags](https://github.com/GEOS-ESM/GEOSadas/tags)
- [GEOS-ESM, GEOSana_GridComp repository](https://github.com/GEOS-ESM/GEOSana_GridComp)
- [GEOS-ESM, GEOS-S2S-3 issue #85](https://github.com/GEOS-ESM/GEOS-S2S-3/issues/85)
- [NOAA-EMC, GSI repository](https://github.com/NOAA-EMC/GSI)
- [DTC, GSI community code page](https://dtcenter.org/community-code/gridpoint-statistical-interpolation-gsi)
- [NASA GMAO, MERRA-2 Data Access](https://gmao.gsfc.nasa.gov/reanalysis/MERRA-2/data_access)
- [NASA GMAO, MERRA-2 Documentation](https://gmao.gsfc.nasa.gov/reanalysis/MERRA-2/docs)
- [NASA GSFC, CISTO org chart](https://science.gsfc.nasa.gov/cisto/orgchart/)
- [NASA CMR, M2T1NXSLV UMM-C record](https://cmr.earthdata.nasa.gov/search/collections.umm_json?short_name=M2T1NXSLV&version=5.12.4)
- [AWS Registry of Open Data, MERRA-2 M2T1NXSLV](https://registry.opendata.aws/nasa-m2t1nxslv/)
- [NASA GES DISC, In-region Direct S3 Access README](https://data.gesdisc.earthdata.nasa.gov/s3credentialsREADME)
- [NASA GES DISC, Earthdata Login for Data Access](https://disc.gsfc.nasa.gov/earthdata-login)
- [NASA GES DISC, migration guidance, 2026](https://github.com/nasa/gesdisc-tutorials/blob/main/user-guidance/GES_DISC_Migration_to_Earthdata_Website_and_Earthdata_Cloud.md)
- [NASA Earthdata, How to Register for Earthdata Login](https://urs.earthdata.nasa.gov/documentation/for_users/how_to_register)
- [Earthdata Forum, HTTP 401 thread](https://forum.earthdata.nasa.gov/viewtopic.php?t=5626)
- [NASA Earthdata, Data and Information Guidance](https://www.earthdata.nasa.gov/engage/open-data-services-software-policies/data-information-guidance)
- [Google, Earth Engine catalog: MERRA-2 M2T1NXFLX](https://developers.google.com/earth-engine/datasets/catalog/NASA_GSFC_MERRA_flx_2)
