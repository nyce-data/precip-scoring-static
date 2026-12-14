CPC makes CMORPH-CDR from microwave rain rates that others produce (NASA GPROF, and NOAA MSPPS until 2020). It
calibrates them itself against TRMM TMI using tables frozen since 2015, morphs them along infrared cloud motion, and
corrects bias against CPC gauges over land and GPCP over ocean, on a CPC Linux workstation with free compilers. **No
outside calibration service or processing facility is named, and the formats are open (netCDF-4 CF, or binary with a
GrADS descriptor).** The weak point is documentation: only the bias-correction code is published, without its
57 GB of tables, and the code that makes raw CMORPH is not published at all. Overall confidence: **moderate to
high**. By statement: **D-4 contradicted, P-3 supported (partly), DIRS-1 contradicted, DIRS-4 contradicted.**

## Processing and QC (q1)

- **Microwave inputs are received, not made** (high). The C-ATBD names "GPROF Version 2004" Level 2 retrievals and
  NOAA MSPPS. From 1 Jan 2021, after NESDIS retired MSPPS, all sensors come from NASA GPROF
  ([NCEI C-ATBD, 2018](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Precipitation-CMORPH/AlgorithmDescription_01B-23.pdf);
  [NCEI technical note CDRP-RPT-1259, 2022](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Precipitation-CMORPH/TechnicalNote_01B-23.pdf)).
  Which GPROF version has been used since 2021 is not stated.
- **Screening by sensor rank.** Where retrievals overlap, the C-ATBD ranks sensors by quality: TMI first, then AMSR,
  MWRI, SSMIS, SSMI, MHS and AMSU (Table 2, 2018).
- **The chain** (high). Each sensor's rates are PDF-matched to TMI and combined. Cloud motion vectors come from
  geostationary IR images 30 minutes apart; where IR is missing, NCEP reanalysis 700-mb winds are used instead. Raw
  CMORPH is the time-weighted mean of the forward and backward propagated rates, "morphed" by time-weighted linear
  interpolation ([C-ATBD](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Precipitation-CMORPH/AlgorithmDescription_01B-23.pdf);
  [Joyce et al., 2004](https://ftp.cpc.ncep.noaa.gov/precip/CMORPH_V1.0/REF/Joyce_et_al_2004_JHM_CMORPHP.pdf)).
- **Bias correction is confirmed as reported** (high).
  - **Over land:** PDF matching against CPC's daily gauge analysis. Climatological tables are built from 1998–2012,
    then a real-time refinement runs over a 31-day window.
  - **Over ocean:** adjustment against GPCP pentads over a 19-pentad window.
  - **How:** gauge and raw CMORPH values are ranked and grouped into 100 equal classes, and the window is widened
    until it holds at least 500 collocated pairs with at least 300 nonzero raw CMORPH cases.
  - **Sources:** the C-ATBD, the code package README and
    [Xie et al., 2017](https://doi.org/10.1175/JHM-D-16-0168.1) agree. The C-ATBD cites Xie et al. 2010 (land) and
    2003 (ocean) for the method steps.
  - **Xie et al. 2017** says the inputs are "from identical versions throughout the entire data period". The 2021
    switch to GPROF came after the paper.
- **Checks** (moderate).
  - **Automated:** precipitation over snow or sea ice is screened out using the NESDIS/STAR snow map and
    full-resolution IR. The code sets missing values to -999, and a negative adjustment factor is reset to 1.0.
  - **Manual:** anomalies are checked through comparisons and "manual monitoring of global maps", which no document
    describes. The C-ATBD's validation section reads "Not Applicable to this version". The ISO record and data.gov
    say the product is "produced manually once a month at a latency of 3-4 months"
    ([NCEI ISO C00948](https://www.ncei.noaa.gov/access/metadata/landing-page/bin/iso?id=gov.noaa.ncdc:C00948)).
  - **Flags:** the netCDF files carry no quality-flag variable, only `missing_value = -999`.
  - **Providers' own checks** on GPROF, MSPPS, the gauges or GPCP before the data arrive are not described in any
    CMORPH-CDR document.

## Calibration (q2)

- **CPC runs the microwave calibration itself** (moderate). Each sensor is PDF-matched to TRMM TMI. Since TMI was lost
  in April 2015, fixed historical tables are used, which the C-ATBD says are "included as part of the software
  package" ([C-ATBD](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Precipitation-CMORPH/AlgorithmDescription_01B-23.pdf)).
- **No outside calibration service is linked to this dataset.** The C-ATBD and the technical note name no GPM X-CAL,
  GMI reference, NESDIS calibration role or validation sites. GMI intercalibration at NASA's Precipitation
  Processing System is described for IMERG
  ([Huffman et al., NASA NTRS](https://ntrs.nasa.gov/api/citations/20205003356/downloads/2.2.1_Springer_Book_Precip_IMERG_rev2.pdf)),
  not for CMORPH-CDR. GPROF inputs since 2021 may carry that intercalibration, but they are an input dataset.
  Whether the frozen TMI tables still apply to them is not stated.
- **Gauge and GPCP calibration** are covered in earlier runs and were not searched again:
  `2026-12-01_cpc-unified-infrastructure-pt2`, `2026-11-24_gpcp-daily-calibration-copies-pt7` and
  `2026-11-27_persiann-cdr-calibration-pt8`.
- **DIRS-1: contradicted.**

## Software and facilities (q3)

| Piece | Who owns and runs it | Code status |
|---|---|---|
| Microwave retrievals (GPROF, MSPPS) | NASA; NOAA NESDIS (input datasets) | not CPC's code |
| Microwave decoding, IR motion vectors, morphing (raw CMORPH) | CPC | **unpublished**; described in the C-ATBD and Joyce et al. 2004 only |
| PMW-to-TMI tables, historical bias tables | CPC | **not published**: the C-ATBD says they are in the package; the package says "No static tables included" (about 57 GB) |
| Bias correction (raw to CDR) | CPC | **published** at NCEI: 18 Fortran 77 programs and 15 C-shell scripts, gfortran ([SourceCode_01B-23.tar.gz, 2019](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Precipitation-CMORPH/SourceCode_01B-23.tar.gz)); no license, author or copyright line |
| Readers and converters | NCAR (rda-cmorph); NCEP (URMA GRIB2 converter) | readers only, not production code |

Sources by row: [C-ATBD](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Precipitation-CMORPH/AlgorithmDescription_01B-23.pdf)
(rows 1–3); the code package README (rows 3–4);
[NCAR rda-cmorph](https://github.com/NCAR/rda-cmorph) (row 5).

- **Where it runs** (moderate). In 2018 it ran on "a Work Station in Red Hat Enterprise Linux 5 (RHEL5)". The code is
  Fortran 77/90, C and C-shell, built with gfortran and cc, using open libraries (HDF4, HDF5, HDF-EOS2, netCDF). The
  package's scripts read every input from CPC's own `/cpc/...` file system. One script reads GPCP pentads from a
  user's home folder (`/cpc/home/wd52px/...`).
  - No step is said to run on NCEP's WCOSS, NASA's PPS or NCEI's machines. Microwave and gauge inputs come from other
    bodies, but those are input datasets.
  - **DIRS-4: contradicted.**
- **Licensing of the code.** The
  [use agreement (2019)](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Precipitation-CMORPH/UseAgreement_01B-23.pdf)
  says the data are non-proprietary with no restrictions. It puts the production software "outside of the scope of
  the Open Data policies" and sends reusers to the "copyright owner identified within its source code". No such owner
  appears in the code.

## Documentation (q4)

- **What exists.**
  [NCEI's folder](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Precipitation-CMORPH/) holds seven files: the
  C-ATBD (CDRP-ATBD-0812, 2018), maturity matrix (2018), data flow diagram (2018), flyer (2019), source code (2019),
  technical note (2022) and use agreement (2019). There is **no user guide**, as for PERSIANN-CDR's folder.
- **What they do and don't let you do.**
  - The ISO record C00948 defers to the C-ATBD and the diagram for its processing steps.
  - The C-ATBD says "The actual algorithm is defined by the computer program". Yet the published program covers only
    the last step, and it lacks its tables.
  - A newcomer could understand the method from these documents with Joyce et al. 2004 and Xie et al. 2017, and could
    rerun the bias correction only with CPC's 57 GB of tables. They could not reproduce raw CMORPH.
- **Reproducibility test.** The C-ATBD's only test is the producer regenerating 1 Jan 1998 to 31 Dec 2015. No
  independent rerun is reported.
- **Gaps in the documents.** The maturity levels and flowcharts are graphics and were not read. The manual
  monitoring and the post-2021 GPROF version are undocumented.
- **P-3: supported (partly).**

## FAIR by format and route (q5)

| Format and route | Rating | Tests failed |
|---|---|---|
| NCEI netCDF-4 over HTTPS | **FAIR** | none. CF-1.6/ACDD-1.3, `lwe_precipitation_rate`, mm/day, `license = "No constraints on data access or use."`, DOI 10.25921/w9va-q159, ISO C00948, no login |
| AWS S3 `noaa-cdr-precip-cmorph-pds` | **FAIR** | none at dataset level. "No AWS account required"; NODD license; listed under NCEI's DOI in data.gov and the ISO record; no DOI of its own |
| Google Cloud `noaa-cdr-precip-cmorph` | **partly FAIR** | F and R at the route: no landing page or license on Google's side (the files themselves carry the NCEI license attribute) |
| Azure `noaacdr/precip-cmorph` | **partly FAIR** | R: no license found on the Azure page; login need not stated |
| GDEX d502002 (netCDF4; HTTPS/OSDF, Globus, THREDDS, OPeNDAP) | **FAIR** | none. DOI 10.5065/0EFN-KZ90, CC BY 4.0; only "Get a Subset" needs a login |
| CPC's binary + GrADS `.ctl` | **partly FAIR** | F: no DOI for this route. I: little-endian binary, `UNDEF -999.0`, no CF names (open and documented, readable by GrADS, CDO or Python). R: no license. Part 1 found CPC's V1.0 data folders removed in 2025; `/precip/CDR_CMORPH/` now holds 2026 `.tar` hand-off packages with checksum manifests, contents not opened |

Sources by row: [NCEI file header](https://www.ncei.noaa.gov/data/cmorph-high-resolution-global-precipitation-estimates/access/daily/0.25deg/1998/01/CMORPH_V1.0_ADJ_0.25deg-DLY_00Z_19980101.nc),
[ISO C00948](https://www.ncei.noaa.gov/access/metadata/landing-page/bin/iso?id=gov.noaa.ncdc:C00948);
[AWS registry](https://registry.opendata.aws/noaa-cdr-atmospheric/);
[Google bucket listing](https://storage.googleapis.com/storage/v1/b/noaa-cdr-precip-cmorph/o?prefix=data/daily/0.25deg/2026/06/&delimiter=/&fields=items(name,updated),prefixes);
[Azure AI for Earth page](https://microsoft.github.io/AIforEarthDataSets/data/noaa-cdr.html);
[GDEX d502002](https://gdex.ucar.edu/datasets/d502002/), [GDEX access](https://gdex.ucar.edu/datasets/d502002/dataaccess/);
[CPC .ctl](https://ftp.cpc.ncep.noaa.gov/precip/CMORPH_V1.0/CTL/CMORPH_V1.0_CRT_0.25deg-3HLY.ctl),
[CPC CDR_CMORPH](https://ftp.cpc.ncep.noaa.gov/precip/CDR_CMORPH/).

- **No route needs proprietary software. D-4: contradicted.**
- **Licenses differ but are all open.** The NCEI file says "No constraints"; data.gov says CC0 1.0
  ([data.gov](https://catalog.data.gov/dataset/noaa-climate-data-record-cdr-of-cpc-morphing-technique-cmorph-high-resolution-global-preci));
  GDEX says CC BY 4.0; NODD says "can be used as desired", with attribution requested.
- **Stale catalog metadata.** data.gov shows "Dataset Last Updated: August 01, 2018", though the files run to June
  2026.
- **data.gov's `accessLevel` reads "non-public".** Every route downloads without a login, so this looks like a
  metadata error.

## Conflicts stated

- **The tables.** The C-ATBD says the historical bias and inter-calibration tables come with the package; the
  package README says "No static tables included". The README describes what was actually published, so this answer
  follows it.
- **The licenses** differ by route (above); all are open.

## Gaps

- **The GPROF version since 2021, and whether the TMI tables still apply to it:** not published. CPC holds it; the
  ISO record names `cdr-ipt-cmorph@noaa.gov` (Part 3 or 5 could ask).
- **Not read:** maturity levels and flowcharts (graphics), the hourly, 30-min and GDEX file headers, the contents
  of CPC's tar packages, and Google's and Azure's license pages.
- **Limits:** the budget, not the evidence, ended the research (30 min). Tokens were not measured, because another run held the run clock.

## Sources

- **NCEI CDR documents:**
  - [NOAA NCEI / CPC, CMORPH C-ATBD CDRP-ATBD-0812, 2018](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Precipitation-CMORPH/AlgorithmDescription_01B-23.pdf)
  - [NOAA NCEI, CMORPH technical note CDRP-RPT-1259, 2022](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Precipitation-CMORPH/TechnicalNote_01B-23.pdf)
  - [NOAA NCEI, CMORPH-CDR source code package, 2019](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Precipitation-CMORPH/SourceCode_01B-23.tar.gz)
  - [NOAA NCEI, CMORPH-CDR use agreement, 2019](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Precipitation-CMORPH/UseAgreement_01B-23.pdf)
  - [NOAA NCEI, CDR folder Precipitation-CMORPH](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Precipitation-CMORPH/)
  - [NOAA NCEI, CMORPH maturity matrix, 2018](https://www.ncei.noaa.gov/pub/data/sds/cdr/CDRs/Precipitation-CMORPH/MaturityMatrix_01B-23.pdf) (text only; levels unread)
- **Catalogs and access:**
  - [NOAA NCEI, ISO record C00948](https://www.ncei.noaa.gov/access/metadata/landing-page/bin/iso?id=gov.noaa.ncdc:C00948)
  - [NOAA NCEI, ISO record C00948 (geoportal)](https://www.ncei.noaa.gov/metadata/geoportal/rest/metadata/item/gov.noaa.ncdc:C00948/html)
  - [NOAA NCEI, daily netCDF file 1998-01-01](https://www.ncei.noaa.gov/data/cmorph-high-resolution-global-precipitation-estimates/access/daily/0.25deg/1998/01/CMORPH_V1.0_ADJ_0.25deg-DLY_00Z_19980101.nc)
  - [data.gov, CMORPH-CDR record](https://catalog.data.gov/dataset/noaa-climate-data-record-cdr-of-cpc-morphing-technique-cmorph-high-resolution-global-preci)
  - [AWS Registry of Open Data, NOAA CDR atmospheric](https://registry.opendata.aws/noaa-cdr-atmospheric/)
  - [Google Cloud Storage, noaa-cdr-precip-cmorph listing](https://storage.googleapis.com/storage/v1/b/noaa-cdr-precip-cmorph/o?prefix=data/daily/0.25deg/2026/06/&delimiter=/&fields=items(name,updated),prefixes)
  - [Microsoft AI for Earth, NOAA CDR on Azure](https://microsoft.github.io/AIforEarthDataSets/data/noaa-cdr.html)
  - [NSF NCAR GDEX, d502002](https://gdex.ucar.edu/datasets/d502002/)
  - [NSF NCAR GDEX, d502002 data access](https://gdex.ucar.edu/datasets/d502002/dataaccess/)
- **CPC:**
  - [NOAA CPC, CMORPH description](https://www.cpc.ncep.noaa.gov/products/janowiak/cmorph_description.html)
  - [NOAA CPC, CMORPH_V1.0 README](https://ftp.cpc.ncep.noaa.gov/precip/CMORPH_V1.0/README.txt)
  - [NOAA CPC, CMORPH_V1.0 CRT 3-hourly .ctl](https://ftp.cpc.ncep.noaa.gov/precip/CMORPH_V1.0/CTL/CMORPH_V1.0_CRT_0.25deg-3HLY.ctl)
  - [NOAA CPC, /precip/CDR_CMORPH/](https://ftp.cpc.ncep.noaa.gov/precip/CDR_CMORPH/)
- **Papers:**
  - [Joyce et al., 2004, J. Hydrometeorology](https://ftp.cpc.ncep.noaa.gov/precip/CMORPH_V1.0/REF/Joyce_et_al_2004_JHM_CMORPHP.pdf)
  - [Xie et al., 2017, J. Hydrometeorology](https://doi.org/10.1175/JHM-D-16-0168.1) (read from a copy saved by Part 1)
  - [Huffman et al., IMERG chapter, NASA NTRS](https://ntrs.nasa.gov/api/citations/20205003356/downloads/2.2.1_Springer_Book_Precip_IMERG_rev2.pdf) (context only)
- **Code hosts:**
  - [NCAR, rda-cmorph on GitHub](https://github.com/NCAR/rda-cmorph)
