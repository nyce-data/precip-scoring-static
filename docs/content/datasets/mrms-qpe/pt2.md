MRMS QPE is made by a fully automated chain. It runs radar QC, dual-pol and Z-based rain rates, automated gauge QC and bias correction, and a decision tree that picks gauge-corrected radar QPE, Mountain Mapper or model QPF for each grid cell. It runs as an NWS Integrated Dissemination Program (IDP) application in NCO's own data centers, not on the contractor-run WCOSS2 supercomputers. Calibration happens upstream, in the radars' own engineering calibration watched by the NEXRAD Radar Operations Center, and no outside calibration service is tied to the dataset. The code is not published (the University of Oklahoma keeps commercial licensing rights), and the GRIB2 files need MRMS's own local tables. Overall confidence: **moderate**. The processing and QC findings are high confidence; the findings on facilities, code and FAIR status are moderate.

## Processing and quality control

| Step | Automated or manual | Who | Missing values and flags | Source |
|---|---|---|---|---|
| Radar QC | Automated: a correlation-coefficient filter (<0.95); removal of bins >50% blocked or where the beam bottom clears the ground by <50 m; texture and vertical-gradient (>50 dBZ/km) filters; a whole volume scan is removed when its echoes of ≥10 dBZ cover <10 km². Wind-farm locations are tabulated by hand (sa1's report). | NSSL/CIWRO algorithm, run by NCO | Removed echoes become no-echo; there is no per-pixel QC flag | [WDTD Dual-Pol QC](https://vlab.noaa.gov/web/wdtd/-/dual-pol-quality-control); [Zhang et al. 2016](https://repository.library.noaa.gov/view/noaa/15285/noaa_15285_DS1.pdf) |
| Bright band / VPR | Automated. A reflectivity-only tilt-VPR was used up to v12.1; a dual-pol VPR has been operational since 2022. | same | — | [Zhang et al. 2016](https://repository.library.noaa.gov/view/noaa/15285/noaa_15285_DS1.pdf); [Hanft et al. 2023](https://repository.library.noaa.gov/view/noaa/53344/noaa_53344_DS1.pdf) |
| Rate relations | Automated. Below the melting layer (taken from the RAP model): R(A) and R(KDP), capped at 200 and 150 mm/h. Within and above it: Z-R by precipitation type. | same | SyntheticPrecipRateID gives the method ID for each pixel | [WDTD SPR v12.2](https://vlab.noaa.gov/web/wdtd/-/surface-precipitation-rate-spr-1); [NSSL GRIB2 tables](https://www.nssl.noaa.gov/projects/mrms/operational/tables.php) |
| Gauge QC | Fully automated, on HADS and MADIS gauges. A time check of ±7 min from the top of the hour; an HRRR QPF mask where RQI <0.40; suspect caps of 50.8 mm (rain) and 10.16 mm (winter); in winter, gauges under 80% of the radar value are flagged. About 86.6% of hourly observations pass. In the 2021 paper, HADS gave about 7,000 observations an hour at 70-min latency, and gauge-corrected products came out at 85 min. | same | Flagged gauges are dropped; the 2021 paper's Table 1 lists the flag codes | [WDTD Gauge QC](https://vlab.noaa.gov/web/wdtd/-/gauge-quality-control); [Martinaitis et al. 2021](https://repository.library.noaa.gov/view/noaa/32245/noaa_32245_DS1.pdf) |
| Local gauge bias correction | Automated inverse-distance weighting of radar–gauge differences | same | — | [Zhang et al. 2016](https://repository.library.noaa.gov/view/noaa/15285/noaa_15285_DS1.pdf) |
| Mountain Mapper | Automated. The PRISM monthly climatology is split into hours, then scaled by gauge/PRISM ratios (IDW with b=2, D=200 km). | same | — | [WDTD Mountain Mapper](https://vlab.noaa.gov/web/wdtd/-/qpe-mountain-mapper) |
| Gap filling | A decision tree chooses radar+gauge, Mountain Mapper or NWP QPF, using RQI, precipitation type and terrain. Satellite QPE was tested and left out. | same | — | [WDTD Multi-Sensor QPE](https://vlab.noaa.gov/web/wdtd/-/multi-sensor-qpe); [Martinaitis et al. 2020](https://repository.library.noaa.gov/view/noaa/26144/noaa_26144_DS1.pdf) |
| Output | — | NCO (IDP) | -1 = missing, -3 = no coverage (local discipline 209; Pass 1 is 209/6/30, Pass 2 is 209/6/37) | [NSSL GRIB2 tables](https://www.nssl.noaa.gov/projects/mrms/operational/tables.php) |

- NSSL calls MRMS "a fully automated system" ([NSSL MRMS QPE page](https://inside.nssl.noaa.gov/mrms/), Wayback copy). No manual QC step is documented in the operational chain. **High.**
- **Pass 2** differs from Pass 1 only in waiting longer, so that more gauges arrive before the gauge QC and bias correction run. **The figures conflict and the conflict is unresolved:**
  - the [WDTD Multi-Sensor QPE page](https://vlab.noaa.gov/web/wdtd/-/multi-sensor-qpe) gives 20 and 60 min latency with 10% and 60% of gauges, but 60 and 120 min in its own Limitations section;
  - [NSSL's tables](https://www.nssl.noaa.gov/projects/mrms/operational/tables.php) give "20-minute" and "1-hour" latency;
  - [Planetary Computer](https://planetarycomputer.microsoft.com/api/stac/v1/collections/noaa-mrms-qpe-1h-pass2) gives 60 and 120 min with 60–65% and 99% of gauges;
  - [Martinaitis et al. 2021](https://repository.library.noaa.gov/view/noaa/32245/noaa_32245_DS1.pdf) give gauge ingest at about 50 and 111 min, and 85 min for gauge-corrected products.
  - The gauge time check is the same in both sources: WDTD's ±7 min is the paper's 67-min window (60 ± 7 min, widened from 65 min at the initial operating capability).

  The gap is most likely between product latency and the wait for gauge ingest. **Moderate.**
- **What the providers check first:**
  - **Gauges:** no source describes QC that HADS or MADIS run before MRMS. [Martinaitis et al. 2021](https://repository.library.noaa.gov/view/noaa/32245/noaa_32245_DS1.pdf) found poor gauge metadata: ASOS coordinate errors, duplicates between HADS and MADIS, and unknown wind shields.
  - **Radars:** the WSR-88D applies its own ZDR calibration (next section).
  - **Disagreement:** the 2021 paper puts agreement with the Lower Mississippi River Forecast Center's manual QC at >95%, while NSSL's 2021 review slides say >99%. This is unresolved.

## Calibration (DIRS-1)

- **Radars:** the WSR-88D "utilizes an internal engineering ZDR calibration process", and the ROC monitors systematic ZDR bias across the fleet. A 0.1–0.2 dB ZDR bias "can produce a QPE error of 10-30%" ([Cunningham et al. 2013, ROC](https://www.weather.gov/media/roc/hotline/JCunningham_36thRadarConf_9B5.pdf)). This paper is context only: it does not mention MRMS and describes 2013.
  - MRMS's own evaluations name "Z and ZDR calibration errors" as a source of error ([Cocks et al. 2016](https://repository.library.noaa.gov/view/noaa/32145/noaa_32145_DS1.pdf)).
  - Attenuation-based QPE "is insensitive to radar calibration errors" but works only where the radar sees pure rain. Reflectivity-based QPE "is not immune to the effects of calibration errors" ([Hanft et al. 2023](https://repository.library.noaa.gov/view/noaa/53344/noaa_53344_DS1.pdf)). So MRMS's exposure to calibration errors is lower below the melting layer and higher in snow and in the bright band.
  - No MRMS step that corrects radar calibration was found. Gauge bias correction absorbs part of the bias.
- **Canadian radars:** ECCC's scanning change dropped them from MRMS on 5 Jun 2023, and an MRMS update restored them on 28 Nov 2023 ([NSSL](https://inside.nssl.noaa.gov/mrms/2024/02/update-on-canadian-radar-changes-and-mrms/)). ECCC's calibration practice was not found.
- **Gauges:** WDTD lists gauge "calibration" among the error sources but gives no procedure. Calibration of gauges in general was covered by the earlier runs: CoCoRaHS gauges are built to the NWS standard, with no outside calibration service (`2026-11-26_cocorahs-inputs-pt5`).
- **Validation:** MRMS QPE has been checked against CoCoRaHS gauges ([Zhang et al. 2016](https://repository.library.noaa.gov/view/noaa/15285/noaa_15285_DS1.pdf); [Cocks et al. 2016](https://repository.library.noaa.gov/view/noaa/32145/noaa_32145_DS1.pdf)). These are research checks, not a routine operational step.
- **Verdict:** nothing ties MRMS QPE to an outside calibration service. The radar calibration belongs to the radars' owners (the tri-agency NEXRAD program through the ROC, and ECCC). **DIRS-1 is contradicted**, with a caveat: MRMS depends on the radar fleet's own calibration, and a Canadian outage has already happened. **Moderate.**

## Software and facilities (DIRS-4)

- **Code base:** MRMS is "the proposed operational version of the WDSS-II and NMQ research systems". The University of Oklahoma "retains the right to commercially license the software", which is "available for government at no cost" ([AWS Registry](https://registry.opendata.aws/noaa-mrms-pds/)). CIWRO and NSSL jointly develop and maintain it, keep a parallel system and cite about 7,000,000 lines of code ([CIWRO impact brief, 2025](https://ou.edu/content/dam/ciwro/documents/impact-brief-mrms-2-2025.pdf)). **WDSS-II heritage confirmed.**
- **Operations:** NCO upgrades "the … MRMS Integrated Dissemination Program (IDP) application" ([SCN 25-46](https://www.weather.gov/media/notification/pdf_2025/scn25-46_Updated_MRMS_v12.3.pdf)). The IDP "is operated by NCEP Central Operations (NCO) at on-premises data centers" ([NWS IDP](https://www.weather.gov/idp/)). NCO's status table lists MRMS under IDP, with College Park as the primary site and Boulder as backup, separate from WCOSS2 in Manassas and Phoenix ([NCO primary site](https://www.nco.ncep.noaa.gov/pmb/primarysite/)).
  - GDIT owns and operates WCOSS2 ([NOAA 2022](https://www.noaa.gov/news-release/us-supercomputers-for-weather-and-climate-forecasts-get-major-bump)), but no source places MRMS there. **The WCOSS idea is not confirmed. Moderate.**
- **Dependence on outside systems:** operations depend on NCO's IDP. New versions, and the parallel or real-time system, come from NSSL and CIWRO, a cooperative institute at OU. Whether contractors staff the IDP was not found. **DIRS-4 is partly supported:** NSSL/CIWRO are needed for development and fixes (as with the Canadian radar fix), but not to run the system day to day.
- **Versions:** v11 became v12 on 14 Oct 2020, and AWS advises caution with v11 products from before that date ([AWS Registry](https://registry.opendata.aws/noaa-mrms-pds/)). v12.3 (5 Aug 2025) added support for WSR-88D VCP 34 ([SCN 25-46](https://www.weather.gov/media/notification/pdf_2025/scn25-46_Updated_MRMS_v12.3.pdf)).
- **Code availability:**

| Code | Status |
|---|---|
| MRMS operational code (about 7M lines) | **Unpublished.** OU holds commercial licensing rights. Described only in papers and the WDTD guides. |
| WDSS-II | Described in papers (Lakshmanan et al. 2007). No licence text found. wdssii.org was not checked. |
| GRIB2 tables (CSV) | **Published** on [NSSL's GitHub `mrms-support`](https://github.com/NOAA-National-Severe-Storms-Laboratory/mrms-support). No licence is shown. |
| Readers (wgrib2 with user tables, MET's table, Pythia cookbook) | Third-party and published. The Pythia cookbook is CC-BY-4.0. |

## Documentation (P-3)

- **What exists:**
  - the WDTD v12.2 guides (algorithm steps, thresholds, limitations);
  - the NWS v12.2 Supplemental (products, formats, routes);
  - the SCNs;
  - NSSL's tables and pages;
  - Zhang et al. 2016 and Martinaitis et al. 2020 and 2021.
- **What none of them gives:** source code, build steps or run instructions. NSSL's developer forum needs a VLab login ([NSSL](https://inside.nssl.noaa.gov/mrms/)). NSSL's own pages are now HTTP 410 and survive only in Wayback copies.
- **Verdict:** a newcomer can understand MRMS, but can't run it. **P-3 is supported** for running and rebuilding the system, and contradicted for understanding the algorithm. **Moderate.**

## Formats and FAIR

| Route / format | Findable | Accessible | Interoperable | Reusable | Rating |
|---|---|---|---|---|---|
| NCEP HTTPS (gzip GRIB2, about 24 h kept) | fails: no DOI, no catalog record, no README | passes (HTTPS, no login) | partly: GRIB2 with local discipline 209 needs MRMS tables; no CF names; units in mm via the table | fails: no licence stated | **non-FAIR** |
| AWS `noaa-mrms-pds` (gzip GRIB2) | partly: AWS Registry entry, no DOI | passes (anonymous S3) | partly (same tables) | passes: NODD "can be used as desired", attribution requested | **partly FAIR** (F, I) |
| Planetary Computer (COG + GRIB2, from 2022-07-21) | partly: STAC metadata, no DOI | passes | passes for COG (mm, GeoTIFF); GRIB2 as above | fails: STAC licence "proprietary" | **partly FAIR** (F, R) |
| IEM (selected GRIB/PNG fields from Oct 2014; hourly zips cut to a 30-day cache) | fails: no DOI | passes | partly | fails: only an ISU copyright line | **non-FAIR** |
| EOL subset (VORTEX-SE 2017 days, GRIB2 in TAR) | passes: DOI 10.26023/R5QJ-VEPF-P00D | passes: "Password Required: No" | partly | passes: UCAR terms of use | **partly FAIR** (I); covers 2017 days only |

Sources by row: [NCEP server](https://mrms.ncep.noaa.gov/); [AWS registry YAML](https://raw.githubusercontent.com/awslabs/open-data-registry/main/datasets/noaa-mrms-pds.yaml); [Planetary Computer STAC](https://planetarycomputer.microsoft.com/api/stac/v1/collections/noaa-mrms-qpe-1h-pass2); [IEM](https://mesonet.agron.iastate.edu/archive/mrms.php); [EOL 541.033](https://data.eol.ucar.edu/dataset/541.033), [DataCite](https://api.datacite.org/dois/10.26023/r5qj-vepf-p00d).

- **Local tables:** confirmed. MRMS uses local discipline 209, which WMO has not sanctioned, so reading it needs NSSL's `UserTable_MRMS_v12.x.csv` ([NSSL tables](https://www.nssl.noaa.gov/projects/mrms/operational/tables.php); [mrms-support](https://github.com/NOAA-National-Severe-Storms-Laboratory/mrms-support)).
  - wgrib2 accepts user tables ([wgrib2](https://www.cpc.ncep.noaa.gov/products/wesley/wgrib2/user_grib2tables.html)); METplus ships `grib2_mrms.txt`; GDAL reads table CSVs from `GRIB_RESOURCE_DIR`.
  - No ecCodes definition was found, and no decoder was tested.
  - GRIB2 itself is an open WMO format and not obsolete. **D-4 is contradicted for the format, but partly supported for the local tables.**
- **Catalogs that list MRMS with no DOI:** the AWS Open Data Registry, Planetary Computer's STAC (both Pass 2 collections), and IEM. The only MRMS precipitation DOIs found are EOL's 2017 campaign subset and NASA GHRC's GPM-GV MRMS reanalysis (10.5067/GPMGV/MRMS/DATA101, a search snippet only). The operational record has no DOI.

## Criteria summary

| Risk | Finding |
|---|---|
| D-4 formats obsolete or proprietary | **Contradicted**: GRIB2 and COG are open. **Partly supported** for the local discipline-209 tables, which are needed to decode the GRIB2. |
| P-3 critical knowledge undocumented | **Supported** for running and rebuilding: there is no code or run guide, the forum needs a login, and NSSL pages return HTTP 410. **Contradicted** for algorithm knowledge, which the WDTD guides and papers cover. |
| DIRS-1 external calibration service | **Contradicted**: there is no outside service. MRMS depends on the radar owners' own calibration (ROC for NEXRAD, ECCC). |
| DIRS-4 outside processing infrastructure | **Partly supported**: day-to-day running is on NCO's own IDP, but development, the parallel system and licensing sit with NSSL, CIWRO and OU. WCOSS2 is not involved, as far as found. |

## Gaps and uncertainties

- **Not found:**
  - QC run by the HADS and MADIS providers before MRMS;
  - the role of ZDR in v12 rates;
  - the ROC's current calibration practice (roc.noaa.gov returned 502; only the 2013 paper was read);
  - ECCC's radar calibration;
  - whether contractors staff the IDP;
  - the WDSS-II licence;
  - whether ecCodes or GDAL decode MRMS;
  - the data.gov and NCEI listings;
  - DataCite results pages 2–15.
- **Who holds the answers:** NSSL/CIWRO (the VLab forum) or NCO's IDP support.
- **Text extraction:** pdftotext garbles ">" and "≤" in Martinaitis et al. 2021. Figures quoted from that paper are confirmed only where the saved text matches.
- **Time:** the research ended at the time budget, not because the evidence ran out.

## Sources

- **WDTD MRMS v12.2 guides:** [Multi-Sensor QPE](https://vlab.noaa.gov/web/wdtd/-/multi-sensor-qpe); [Gauge QC](https://vlab.noaa.gov/web/wdtd/-/gauge-quality-control); [Dual-Pol QC](https://vlab.noaa.gov/web/wdtd/-/dual-pol-quality-control); [SPR](https://vlab.noaa.gov/web/wdtd/-/surface-precipitation-rate-spr-1); [Mountain Mapper](https://vlab.noaa.gov/web/wdtd/-/qpe-mountain-mapper)
- **NSSL:** [MRMS QPE page (Wayback)](https://inside.nssl.noaa.gov/mrms/); [Operational GRIB2 tables (Wayback)](https://www.nssl.noaa.gov/projects/mrms/operational/tables.php); [mrms-support on GitHub](https://github.com/NOAA-National-Severe-Storms-Laboratory/mrms-support); [Canadian radar reintegration, 2024](https://inside.nssl.noaa.gov/mrms/2024/02/update-on-canadian-radar-changes-and-mrms/); [2021 lab review slides](https://www.nssl.noaa.gov/about/events/review2021/presentations/NSSL2021LabReviewMRMS.pdf)
- **NWS and NCO:** [NWS, MRMS v12.2 Supplemental](https://www.weather.gov/idp/MRMS_v12.2_Supplemental); [SCN 25-46, 2025](https://www.weather.gov/media/notification/pdf_2025/scn25-46_Updated_MRMS_v12.3.pdf); [NWS IDP](https://www.weather.gov/idp/); [NCO primary site](https://www.nco.ncep.noaa.gov/pmb/primarysite/); [NCEP MRMS server](https://mrms.ncep.noaa.gov/)
- **ROC, NOAA, CIWRO:** [Cunningham et al., ROC, 2013](https://www.weather.gov/media/roc/hotline/JCunningham_36thRadarConf_9B5.pdf); [NOAA WCOSS2 release, 2022](https://www.noaa.gov/news-release/us-supercomputers-for-weather-and-climate-forecasts-get-major-bump); [CIWRO impact brief, 2025](https://ou.edu/content/dam/ciwro/documents/impact-brief-mrms-2-2025.pdf)
- **Papers:** [Zhang et al. 2016, BAMS](https://repository.library.noaa.gov/view/noaa/15285/noaa_15285_DS1.pdf); [Martinaitis et al. 2020](https://repository.library.noaa.gov/view/noaa/26144/noaa_26144_DS1.pdf); [Martinaitis et al. 2021](https://repository.library.noaa.gov/view/noaa/32245/noaa_32245_DS1.pdf); [Cocks et al. 2016](https://repository.library.noaa.gov/view/noaa/32145/noaa_32145_DS1.pdf); [Hanft et al. 2023](https://repository.library.noaa.gov/view/noaa/53344/noaa_53344_DS1.pdf)
- **Routes and catalogs:** [AWS Registry page](https://registry.opendata.aws/noaa-mrms-pds/); [AWS registry YAML](https://raw.githubusercontent.com/awslabs/open-data-registry/main/datasets/noaa-mrms-pds.yaml); [Planetary Computer STAC 1h Pass 2](https://planetarycomputer.microsoft.com/api/stac/v1/collections/noaa-mrms-qpe-1h-pass2); [IEM MRMS archive](https://mesonet.agron.iastate.edu/archive/mrms.php); [EOL dataset 541.033](https://data.eol.ucar.edu/dataset/541.033); [DataCite record](https://api.datacite.org/dois/10.26023/r5qj-vepf-p00d)
- **Decoders:** [wgrib2 user tables](https://www.cpc.ncep.noaa.gov/products/wesley/wgrib2/user_grib2tables.html); [GDAL GRIB driver](https://gdal.org/en/stable/drivers/raster/grib.html); [pyngl-talk 2015](https://mailman.ucar.edu/pipermail/pyngl-talk/2015-July/000066.html) (snippet only)
