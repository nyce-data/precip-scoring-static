**Answer.** 2A-DPR V08 is made by a fully automated, documented chain. JAXA turns the radar's raw data into calibrated Level 1B, and the joint NASA–JAXA Level 2 algorithm (PRE → VER → CSF → SRT/DSD → SLV) turns L1B into profiles. PPS at Goddard runs that chain for NASA's copy, and JAXA's own system at Tsukuba runs it for G-Portal's. The record has been reprocessed to V08 back to 8 March 2014, and since V08 it is distributed as open netCDF-4. The main dependence is calibration: **DPR calibration is JAXA's own work.** JAXA flies the satellite over a ground Active Radar Calibrator near Tsukuba and applies the results in its Level 1 code, which PPS cannot reproduce. NASA has ground-radar checks but no calibration role. So DIRS-1 and DIRS-4 are partly supported, because both depend on JAXA, the instrument owner and co-producer, rather than on a third-party service. D-4 is contradicted, and P-3 is partly supported, because the algorithm code is not published. Overall confidence: **moderate**.

## Processing and quality control (q1)

| Step | What it does | Who runs it, and where |
|---|---|---|
| L0 → L1B | Unpacks the telemetry, applies the calibration coefficients, geolocates | JAXA, at Tsukuba; PPS receives the L1B from JAXA |
| Input | Reads L1B; a scan with bad `dataQuality` is set to missing | PPS (NASA copy); JAXA DPS (JAXA copy) |
| PRE (preparation) | Detects precipitation, finds the clutter-free bottom | same |
| VER (vertical profile) | Corrects attenuation by non-precipitating particles using ancillary profiles (JMA analysis: a DIRS-3 input) | same |
| CSF (classification) | Storm type; V08 adds `hydroClass` | same |
| SRT / DSD | Surface reference (path-integrated attenuation, PIA); updates the SRT database at rain-free pixels | same |
| SLV (solver) | Drop-size distribution and rain-rate profiles; V08 adds `precipRateESurface` | same |
| Output | Each module writes 2-bit flags to `qualityData`; summarized as `qualityFlag` 0 high, 1 low, 2 bad | automated |

Sources: [JAXA/NASA ATBD V08A](https://arthurhou.pps.eosdis.nasa.gov/Documents/ATBD_DPR_L2_V08A.pdf) Sec. 3.2.1 and the qualityData definition; [JAXA handbook](https://www.eorc.jaxa.jp/GPM/doc/data_utilization/GPM_data_util_handbook_E.pdf) for the data flow.

- **QC is automatic.** No source describes a manual step (**high**, from the [ATBD](https://www.eorc.jaxa.jp/GPM/doc/algorithm/ATBD_DPR_L2.pdf)). Scans with the DPR's A-side, which was never externally calibrated, are flagged in L1 and are missing in L2 ([JAXA L1 V08 notes](https://arthurhou.pps.eosdis.nasa.gov/Documents/ReleaseNote_DPRL1_productV08.pdf)).
- **V07C → V08A** (**high**):
  - format moved from HDF5 to netCDF;
  - the temporal calibration adjustment now covers KuPR too;
  - PRE clutter handling changed (mainlobe clutter removal stopped);
  - `hydroClass` and `precipRateESurface` were added;
  - caveat: `precipWater` carries the wrong unit (kg/m³ for g/m³).

  Sources: [PPS release notes, 4 Mar 2026](https://arthurhou.pps.eosdis.nasa.gov/Documents/ReleaseNote_DPRL2L3_productV08A.pdf) and [NASA Earthdata, 1 Apr 2026](https://www.earthdata.nasa.gov/data/alerts-outages/pmm-pps-ges-disc-release-gpm-data-processed-under-algorithm-08).
- **Reprocessing** (**moderate**):
  - The ATBD gives the reprocessing period as March 2014 to February 2026.
  - PPS began V08 forward processing from the 1 March 2026 data date and reprocessing on 9 March ([PPS home](https://arthurhou.pps.eosdis.nasa.gov/)).
  - In April 2026 PPS was still waiting for JAXA's reprocessed L1B, which "will likely take several months" ([PPS notice](https://arthurhou.pps.eosdis.nasa.gov/Documents/V08_radar_L2_L3_delay_and_GPROF_changes.txt)).
  - GES DISC now lists V08 coverage of 2014-03-08 to 2026-12-04 and says older versions "will no longer be available" ([GES DISC](https://disc.gsfc.nasa.gov/datasets/GPM_2ADPR_08/summary)). That points to a complete record, though no notice says reprocessing is finished.
  - PPS also purged GPM V05 and V06 from arthurhou starting January 2026 ([PPS home](https://arthurhou.pps.eosdis.nasa.gov/), news of 28 Jan 2026), so NASA's routes no longer hold earlier versions.
  - The V08 start date differs by route: PPS's forward processing begins at data date 2026-03-01, while the G-Portal A2 run found G-Portal's first V08A file at 2026-02-28.
  - JAXA's own copy lags: the [G-Portal A2 run](archive.html?id=jaxa-gportal&page=resilience) found DPR L2 V08A on G-Portal only from 2026-02-28, with V07A before. JAXA's [DOI page](https://eolp.jaxa.jp/GPM_DPR_L2_DD2.html) lists V07 and V08 as both "Available".
- **Near-real-time files** arrive 20–120 minutes after observation, against 24 hours for the standard product ([NASA GPM](https://gpm.nasa.gov/taxonomy/term/1358)). Their granule number is stored as 0. No algorithm difference beyond latency and inputs was found.
- **The Ka scan change of 21 May 2018** (**high**):
  - L1 sets a warning in `dataQuality`, and L2 stores `flagScanPattern` (0 before, 1 after).
  - V07A was the first standard product to use one full-swath (FS) format for both periods: Ku-only in the outer swath before the change, dual-frequency after it.
  - JAXA's L1 V07 adjusted the KaPR phase-shifter gain table, changing received power by at most about 0.5 dB ([JAXA L1 V07B notes](https://www.eorc.jaxa.jp/GPM/doc/product/ReleaseNote/ReleaseNote_DPRL1_productV07B.pdf), read via Wayback).

## Calibration (q2, DIRS-1)

| Element | Who owns and runs it | Where | How often | NASA's own check? |
|---|---|---|---|---|
| External calibration (Active Radar Calibrator, ARC): absolute transmit and receive power, antenna pattern, Ku/Ka beam matching | JAXA, "in cooperation with the sensor development team". The ARC's owner and operator are not named; for TRMM's radar, JAXA and NICT built the ARC (abstract only) | ground calibrator "around Tsukuba area" | "two seasons per year (5 times per season)", about 5 min; another table in the same handbook says "8 times / year", 7 min | No |
| Internal calibration (loopback in SCDP/FCIF) | JAXA (on board) | on board | about once a week, and after delta-V manoeuvres; "about 5–30 minutes" in one table, "2 minutes or 35 minutes / time" in the mode table (the handbook differs with itself) | No |
| Results applied as L1 coefficients (V5 raised Zm about +1.3 dB Ku and +1.2 dB Ka) | JAXA, in its L1 algorithm | JAXA | with L1 versions | No |
| Temporal adjustment from the ocean surface σ⁰ (surface reference) | the joint L2 algorithm (Kanemaru et al. 2024) | in L2 processing | monthly over 2014–2026; every 3 months after March 2026 | No (part of the algorithm) |
| Ground-radar comparison (Validation Network, WSR-88D) | NASA GPM Ground Validation; NOAA | US and partner radars | ongoing (current V08 results not found) | **Yes, but for validation only, not fed into calibration** |

Sources: [JAXA handbook](https://www.eorc.jaxa.jp/GPM/doc/data_utilization/GPM_data_util_handbook_E.pdf) Sec. 3.3.1, Tables 3.3-1 and 3.3-2 and the DPR mode table; [JAXA L1 V07B notes](https://www.eorc.jaxa.jp/GPM/doc/product/ReleaseNote/ReleaseNote_DPRL1_productV07B.pdf) p. 4; [ATBD V08A](https://arthurhou.pps.eosdis.nasa.gov/Documents/ATBD_DPR_L2_V08A.pdf) Secs. 0.1 and 3.3; [Schwaller & Morris 2011](https://gpm.nasa.gov/sites/default/files/document_files/GVNetwork_for_GPM_Schwaller.pdf); [VN User Guide 2013](https://gpm.nasa.gov/sites/default/files/document_files/Val_Network_Users_Guide_v4.1.pdf); TRMM ARC: [JSTAGE abstract](https://www.jstage.jst.go.jp/article/rssj1981/24/4/24_4_367/_article/-char/en).

- **Plainly: nothing links 2A-DPR to an outside calibration service.** Calibration is done by JAXA, which owns the instrument, through its own calibrator and its own L1 code (**moderate**). The risk to the record is the producer's own continuity, not a contractor's. If JAXA's calibration stopped, the L2 ocean-σ⁰ adjustment could track slow drift, but only relative to the existing calibration. No source says what would happen.
- **An independent check exists but is NASA's and NOAA's, not part of calibration.** A NOAA/NASA study of 136 WSR-88D sites (2014–2020) found the DPR 2.4 dB higher than ground radars in V6 and 1.0 dB higher in V7. It ascribes this partly to "different calibration standards" ([BAMS, NOAA repository copy](https://repository.library.noaa.gov/view/noaa/53901/noaa_53901_DS1.pdf); **moderate**).
- The GMI's X-CAL is not part of this; see the earlier run.

## Code and facilities (q3, DIRS-4, P-3)

| Piece | Owner and operator | Country | Published? |
|---|---|---|---|
| DPR L1 algorithm (L0 → L1B, calibration) | JAXA | Japan | **No**; described in release notes and papers. The L1 ATBD was not found |
| DPR L2 algorithm (2A-Ku, 2A-Ka, 2A-DPR) | joint NASA–JAXA algorithm team; delivered to PPS, which runs it as delivered | Japan and US | **No**: no repository or catalog entry found. Described in the ATBD (V08A, 2026) and papers |
| PPS production system | NASA GSFC PPS | US | No (an internal system) |
| JAXA GPM/DPR Data Processing System (DPS); JSS supercomputer for past reprocessing | JAXA | Japan | No |
| TKIO read/write toolkit (C/Fortran) | NASA PPS | US | **Yes**, source tarballs over HTTPS without login (to 3.102.4, Oct 2026), but **no licence stated** |

Sources: [GPM Science Implementation Plan 2013](https://gpm.nasa.gov/sites/default/files/document_files/GPM%20Science%20Implementation%20Plan%20-%20April%202013.pdf); [NASA GPM, 29 Feb 2024](https://gpm.nasa.gov/data/news/final-post-boost-radar-algorithms-v07-being-delivered-5-march); [PPS TKIO page](https://pps.gsfc.nasa.gov/gpmtoolkit.html) and [TKIO 3.102.4 notes](https://gpmweb2https.pps.eosdis.nasa.gov/pub/PPStoolkit/GPM/tkio-3.102.4/RELEASE_3.102.4.txt); [JAXA handbook](https://web.archive.org/web/20260217233654/https://www.eorc.jaxa.jp/GPM/doc/data_utilization/GPM_data_util_handbook_E.pdf); [JSS FY2018](https://www.jss.jaxa.jp/en/ar/e2018/9154/).

- **DIRS-4, partly supported** (**moderate**): PPS cannot make 2A-DPR without L1B from JAXA's processing. The 2026 V08 reprocessing waited on it. JAXA's processing is a co-producer's own system, not hired infrastructure. The JMA analysis, SRTM and NOAA autosnow inputs are DIRS-3.
- **P-3, partly supported:**
  - The ATBD (V08A, March 2026), the file specification and the release notes are detailed and current.
  - The L1 and L2 code, the L2 databases (the SRT and calibration-adjustment tables) and the L1 calibration coefficients' derivation are not public.
  - So a newcomer could understand the method but could not reproduce the dataset.

## FAIR by format and route (q3, D-4)

| Route (netCDF-4, all) | F | A | I | R | Rating |
|---|---|---|---|---|---|
| GES DISC over HTTPS or OPeNDAP, Earthdata login | DOI 10.5067/GPM/DPR/GPM/2A/08; CMR record ✔ | open protocol ✔, login ✘ | netCDF-4 with units ✔; CF/standard names not shown ✘? | licence unstated in CMR; CC0 by NASA default but contested ✘? | **partly FAIR** |
| Earthdata Cloud (S3 us-west-2, same collection) | ✔ | S3 temporary credentials via Earthdata login; in-region only ✘ | ✔ | as above | **partly FAIR** |
| PPS (arthurhou/jsimpson, FTPS/HTTPS) | no DOI on route; product names only | e-mail registration ✘ | ✔ | no licence on route ✘ | **partly FAIR** |
| JAXA G-Portal (HTTPS/SFTP) | JAXA's own DOI 10.57746/EO.01gs73b2rnsxcf24gd12begzvm ("GPM/DPR L2 Precipitation", V07 and V08 both available) and CSW catalog ✔ | registration ✘ | HDF5 and NetCDF4 ✔ | terms: free, commercial use included, credit "NASA/JAXA GPM project" ✔ | **partly FAIR** (only the login test fails) |

Sources: [CMR record](https://cmr.earthdata.nasa.gov/search/collections.umm_json?short_name=GPM_2ADPR&version=08) (AccessConstraints "None"; HTTPS, OPeNDAP, S3); [GES DISC](https://disc.gsfc.nasa.gov/datasets/GPM_2ADPR_08/summary); [file specification V08](https://gpmweb2https.pps.eosdis.nasa.gov/pub/GPMfilespec/filespec.GPM.pdf) and [README.GPM](https://docserver.gesdisc.eosdis.nasa.gov/public/project/GPM/README.GPM.pdf) (netCDF-4 on HDF5, units and scale attributes); [PPS registration](https://pps.gsfc.nasa.gov/register.html); [JAXA DOI landing page](https://eolp.jaxa.jp/GPM_DPR_L2_DD2.html); [G-Portal terms](https://web.archive.org/web/20251211233643/https://gportal.jaxa.jp/gpr/index/eula?lang=en) and [user manual](https://gportal.jaxa.jp/gpr/assets/mng_upload/COMMON/upload/GPortalUserManual_en.pdf).

- **D-4 is contradicted** (**high**). netCDF-4 is open, documented and read by free tools, and no route needs proprietary software. TKIO itself is built with Intel ifort or gcc.
- **Conflict on the licence (unresolved).** NASA's guidance makes NASA-mission data CC0 unless marked, but also says "Non-NASA data … is subject to the license arrangements of the sponsoring organization" ([NASA Earthdata](https://www.earthdata.nasa.gov/engage/open-data-services-software-policies/data-use-guidance)). The DPR is JAXA's instrument, the CMR record names no licence, and G-Portal's terms ask for credit to the NASA/JAXA GPM project. Earlier runs also found CC0 against CC BY 4.0 claims for GPM data. Read "R" as uncertain on NASA routes.

## Gaps

- **Who owns and operates the DPR ARC, and its exact sites.** JAXA's DPR calibration papers hold it: Masaki et al. 2022, IEEE TGRS, read only as a catalogue record. So does JAXA's handbook v6.0 (EORC was down on 5 Dec).
- **Calibration frequency:** the handbook gives two figures (5 × 2 seasons against 8 a year). JAXA's L1 ATBD or release notes would settle it.
- **JAXA's EORC copy of the V08 release notes (V08Ac)** has no Wayback copy; the PPS copy (V08A) was used. **Kanemaru et al. 2024** (JTECH) was not read.
- **TKIO's licence** is likely in the tarball's README (not opened: 560 MB). **CF compliance of a V08 granule** is unchecked (ncdump of one file).
- **Whether PPS could make L1B without JAXA:** not stated anywhere; a question for PPS.
- **Current Validation Network results for V08:** not found; NASA GPM GV holds them.

## Sources

**NASA and PPS**
- [JAXA/NASA, GPM/DPR Level-2 ATBD V08A (PPS copy), 2026](https://arthurhou.pps.eosdis.nasa.gov/Documents/ATBD_DPR_L2_V08A.pdf)
- [GPM/DPR Level-2 ATBD (EORC address), 2026](https://www.eorc.jaxa.jp/GPM/doc/algorithm/ATBD_DPR_L2.pdf)
- [PPS, V08 radar L2/L3 delay notice, Mar–Apr 2026](https://arthurhou.pps.eosdis.nasa.gov/Documents/V08_radar_L2_L3_delay_and_GPROF_changes.txt)
- [PPS, home page news and updates, 2026](https://arthurhou.pps.eosdis.nasa.gov/)
- [PPS, DPR L2/L3 release notes V08A, 4 Mar 2026](https://arthurhou.pps.eosdis.nasa.gov/Documents/ReleaseNote_DPRL2L3_productV08A.pdf)
- [PPS, DPR L1 release notes V08A, 4 Mar 2026](https://arthurhou.pps.eosdis.nasa.gov/Documents/ReleaseNote_DPRL1_productV08.pdf)
- [NASA GPM, 2A Radar product page](https://gpm.nasa.gov/taxonomy/term/1358)
- [NASA Earthdata, V08 release alert, 1 Apr 2026](https://www.earthdata.nasa.gov/data/alerts-outages/pmm-pps-ges-disc-release-gpm-data-processed-under-algorithm-08)
- [NASA Earthdata, Data Use and Citation Guidance](https://www.earthdata.nasa.gov/engage/open-data-services-software-policies/data-use-guidance)
- [NASA GES DISC, GPM_2ADPR 08 dataset page](https://disc.gsfc.nasa.gov/datasets/GPM_2ADPR_08/summary)
- [NASA CMR, GPM_2ADPR V08 record](https://cmr.earthdata.nasa.gov/search/collections.umm_json?short_name=GPM_2ADPR&version=08)
- [GES DISC, README.GPM](https://docserver.gesdisc.eosdis.nasa.gov/public/project/GPM/README.GPM.pdf)
- [PPS, File Specification for GPM Products V08](https://gpmweb2https.pps.eosdis.nasa.gov/pub/GPMfilespec/filespec.GPM.pdf)
- [PPS, TKIO toolkit page, 2022](https://pps.gsfc.nasa.gov/gpmtoolkit.html)
- [PPS, TKIO 3.102.4 release notes, 2026](https://gpmweb2https.pps.eosdis.nasa.gov/pub/PPStoolkit/GPM/tkio-3.102.4/RELEASE_3.102.4.txt)
- [PPS, TKIO 3.102.4 directory](https://gpmweb2https.pps.eosdis.nasa.gov/pub/PPStoolkit/GPM/tkio-3.102.4/)
- [PPS, Registering for GPM and Partner Data, 2022](https://pps.gsfc.nasa.gov/register.html)
- [NASA, GPM Science Implementation Plan, 2013](https://gpm.nasa.gov/sites/default/files/document_files/GPM%20Science%20Implementation%20Plan%20-%20April%202013.pdf)
- [NASA GPM, Final post-boost radar algorithms V07, 29 Feb 2024](https://gpm.nasa.gov/data/news/final-post-boost-radar-algorithms-v07-being-delivered-5-march)
- [Schwaller & Morris, A Ground Validation Network for GPM, JTECH 2011](https://gpm.nasa.gov/sites/default/files/document_files/GVNetwork_for_GPM_Schwaller.pdf)
- [NASA GPM GV, Validation Network User Guide v4.1, 2013](https://gpm.nasa.gov/sites/default/files/document_files/Val_Network_Users_Guide_v4.1.pdf)

**JAXA**
- [JAXA, GPM Data Utilization Handbook (Wayback copy, Feb 2026)](https://web.archive.org/web/20260217233654/https://www.eorc.jaxa.jp/GPM/doc/data_utilization/GPM_data_util_handbook_E.pdf)
- [JAXA, GPM Data Utilization Handbook, calibration section (Part 1's copy)](https://www.eorc.jaxa.jp/GPM/doc/data_utilization/GPM_data_util_handbook_E.pdf)
- [JAXA EORC, DPR L1 release notes V07B, 2024 (read via Wayback)](https://www.eorc.jaxa.jp/GPM/doc/product/ReleaseNote/ReleaseNote_DPRL1_productV07B.pdf)
- [JAXA JSS, GPM/DPR data processing, FY2018 report](https://www.jss.jaxa.jp/en/ar/e2018/9154/)
- [JAXA, G-Portal Terms of Use (Wayback copy, Dec 2025)](https://web.archive.org/web/20251211233643/https://gportal.jaxa.jp/gpr/index/eula?lang=en)
- [JAXA, GPM/DPR L2 Precipitation DOI landing page](https://eolp.jaxa.jp/GPM_DPR_L2_DD2.html)
- [JAXA, G-Portal User Manual Rev. H, 2025](https://gportal.jaxa.jp/gpr/assets/mng_upload/COMMON/upload/GPortalUserManual_en.pdf)

**Research**
- [NOAA/NASA, Joint collaboration on comparing NOAA's ground-based weather radar and NASA-JAXA's spaceborne radar, BAMS 2023 (NOAA repository copy)](https://repository.library.noaa.gov/view/noaa/53901/noaa_53901_DS1.pdf)
- [Calibration of TRMM PR using the ARC, J. Remote Sens. Soc. Japan 2004](https://www.jstage.jst.go.jp/article/rssj1981/24/4/24_4_367/_article/-char/en) (abstract only)
