CPC makes every CMAP product itself, in two steps. First it combines the satellite estimates by maximum likelihood; the enhanced version adds reanalysis precipitation here. Then it blends the result with a gauge analysis. The step is confirmed, but no code, computer or quality-control routine for it is published or documented anywhere found. Input changes are handled only by warnings to users. **Moderate confidence overall** (high for the method and the file formats, low for the current inputs).

No outside calibration service was found that still has to run: the only calibration CMAP itself applies is CPC's own adjustment to the gauge analysis, which is an input. The formats are open. The `.doc` files are plain text, not Word, and PSL serves netCDF over HTTPS, THREDDS, OPeNDAP and FTP. Every route is at best **partly FAIR**, because no current product has a DOI and the hosts state the license differently.

Criteria in brief:
- **P-3 (critical knowledge undocumented):** supported.
- **D-4 (formats obsolete or proprietary):** mostly contradicted.
- **DIRS-1 (external calibration service):** contradicted, at moderate confidence.
- **DIRS-4 (outside processing infrastructure):** no evidence either way, because no source names the computers.

## Processing and QC

- **The merge (all products), confirmed. High confidence.**
  - Step 1 combines the satellite estimates (and, in the enhanced version, reanalysis precipitation) linearly by maximum likelihood, with weights "inversely proportional to the squares of local random error".
  - Those errors are set against the gauge analysis over land. Over the oceans they come from Pacific atoll gauges in the tropics and from "subjective assumptions in the extra-tropics", the one manual judgment that is documented.
  - Step 2 blends in the gauges by Reynolds (1988): step 1 gives the "shape" of the field and the gauges its amplitude ([CPC](https://www.cpc.ncep.noaa.gov/products/global_precip/html/wpage.cmap.html); [Xie et al., 2003](https://www.ecmwf.int/sites/default/files/elibrary/2003/14053-techniques-used-create-cmap-and-their-potential-improvements-abstract.pdf); [Climate Data Guide](https://climatedataguide.ucar.edu/climate-data/cmap-cpc-merged-analysis-precipitation)).
  - The Climate Data Guide cites Xie and Arkin (1996) for the algorithm, while CPC cites 1997. Both are CPC papers describing the same method. The 1997 full text was not read (the sandbox refused its hosts).
- **Enhanced versus standard (monthly, pentad and climatology). Moderate confidence.**
  - Enhanced files add NCEP/NCAR Reanalysis precipitation in step 1, weighted so that it counts for little "unless no other observations are available" ([Climate Data Guide](https://climatedataguide.ucar.edu/climate-data/cmap-cpc-merged-analysis-precipitation)).
  - The enhanced files therefore have no missing values, while the standard files do ([PSL](https://psl.noaa.gov/data/gridded/data.cmap.html)).
  - What supplies the model field since Reanalysis 1 stopped is still open (Part 1).
- **Real-time pentad. Moderate confidence.**
  - It merges gauges with only three satellite estimates (GPI, SSM/I, OPI). It uses "basically the same" algorithm as the regular pentad, and CPC calls it "experimental" ([CPC RT doc](https://ftp.cpc.ncep.noaa.gov/precip/cmap/pentad_rt/cmap_pen_rt_v0011.doc)).
  - No source states a replacement policy. The regular pentad (v1708) files all date from 24 Aug 2017 ([CPC pentad folder](https://ftp.cpc.ncep.noaa.gov/precip/cmap/pentad/)), so real-time pentads after mid-2017 are not replaced, while the 2026 RT file was updated on 7 Dec 2026 ([CPC RT folder](https://ftp.cpc.ncep.noaa.gov/precip/cmap/pentad_rt/)).
  - The monthly series is reissued whole under a new version name each month (v2611).
- **Input changes (all products). High confidence.** They are handled by warnings, not by any documented adjustment:
  - CPC says the inputs are "not constant throughout the period of record" ([CPC](https://www.cpc.ncep.noaa.gov/products/global_precip/html/wpage.cmap.html)).
  - The monthly documentation warns of "artficial fluctuations" (sic) and advises care in trend studies ([cmap_mon_v2611.doc](https://ftp.cpc.ncep.noaa.gov/precip/cmap/monthly/cmap_mon_v2611.doc)).
  - The v2611 announcement warns of discontinuities "before and after 2009" and an "artificial downward trend" after 1996. It also says an earlier version was "messed up" from January 2009 to November 2014 by a copying-program error, now corrected ([announcement](https://ftp.cpc.ncep.noaa.gov/precip/cmap/monthly/cmap_mon_v2611_announcement)). This is a P-3 signal: an internal program fault found and fixed with no public code.
- **Error fields and QC. Moderate confidence.**
  - CPC's monthly and pentad text files carry a per-grid "relative error" field (in %) for each version: error1 for enhanced, error2 for standard.
  - The RT binary and PSL's netCDF files carry precipitation only ([monthly doc](https://ftp.cpc.ncep.noaa.gov/precip/cmap/monthly/cmap_mon_v2611.doc); [pentad doc](https://ftp.cpc.ncep.noaa.gov/precip/cmap/pentad/cmap_pen_v1708.doc); [PSL header](https://psl.noaa.gov/thredds/dodsC/Datasets/cmap/std/precip.mon.mean.nc.das)).
  - The Climate Data Guide adds that "great care is required" poleward of 60 degrees.
  - No QC flags are documented. No source describes CPC's checks on the satellite inputs or the gauge analysis, which checks are automated, or the input providers' checks.

## Calibration

- **What CMAP calibrates (all products).** Satellite estimates are adjusted to the gauge analysis over land and to atoll gauges over tropical oceans. This happens inside CPC's own merge.
- **Inputs and outside algorithms named in CPC's 2003 paper.** These are the GPCC gauge analysis over land, the atoll gauges, GPI, OPI, SSM/I scattering (Ferraro and Marks 1995), SSM/I emission (Wilheit et al. 1993; Grody is not named) and MSU (Spencer 1993) ([Xie et al., 2003](https://www.ecmwf.int/sites/default/files/elibrary/2003/14053-techniques-used-create-cmap-and-their-potential-improvements-abstract.pdf)).
  - The sources name the authors, not NESDIS or NASA as operators, so the brief's "NESDIS and NASA" claim is unconfirmed.
  - In 2003, GPCC's gauge analyses "determine the magnitude of the CMAP analyses over the land areas". CPC's own optimal-interpolation (OI) gauge analysis (Chen et al. 2002, the PREC/L line; see the [PREC/L inputs run](dataset.html?id=precl&part=5)) was then only a planned improvement.
- **Current inputs: unknown.** The November 2026 documentation still lists the same five satellite inputs, but no source says whether SSM/I and MSU estimates still enter or what replaced them. Low confidence.
- **Sensor calibration.** No CMAP source discusses sensor calibration for the SSM/I, MSU, infrared or OLR records. For those sensors see the [GPCP calibration run](dataset.html?id=gpcp-daily&part=8), and for US gauges see the [GHCN-Daily run](dataset.html?id=ghcn-daily&part=8); nothing CMAP-specific was found to add.
- **Bottom line:** no outside calibration service was found that has to keep running for CMAP. Its dependence is on input datasets (the gauge analysis and the satellite estimates), which is input risk, not DIRS-1. This **contradicts DIRS-1**, at moderate confidence, because the current inputs are undocumented.

## Software and facilities

- **Code.** No CMAP processing code is published.
  - CPC distributes only Fortran example read programs and, for the RT pentad, a GrADS control file and display script. These are tools for reading the data, not for producing it ([RT .ctl](https://ftp.cpc.ncep.noaa.gov/precip/cmap/pentad_rt/cmap_pen_rt_v0011_out.lnx.ctl)).
  - A pentad merging program once reported in a CPC staff folder (`CMAP_merg_pen_2.5deg.f`) now returns 404 and has no Wayback copy.
  - The merging code is therefore unpublished and only described in papers; the satellite algorithms are likewise described in their authors' papers.
- **Computers.** No source names the computers or says whether CMAP runs on WCOSS. GitHub holds only a third-party download script.
- **Criteria:** **P-3 is supported** (code and computers are undocumented). For **DIRS-4** there is no evidence either way. PSL's netCDF conversion is done by another NOAA lab for distribution, not production.

## Documentation

- **The doc files are plain text.** `cmap_mon_v2611.doc`, `cmap_pen_v1708.doc` and `cmap_pen_rt_v0011.doc` are plain ASCII. The server labels them `application/msword`, but `file` reports ASCII text.
- **What they cover.** They give file layout, units, missing value (-999.0), a Fortran read example and a caution notice, and point to Xie and Arkin (1997) for the method.
- **They are dated.** The FTP instructions name `ftpprd.ncep.noaa.gov`, the RT document's contact details date from 2002, and CPC's CMAP page was last modified in 2002 (a later version in 2006).
- **The other sources only describe the method.** CPC's page, PSL's page, the Climate Data Guide and GDEX describe the method in prose. None would let a newcomer run the processing. This **supports P-3** for the method and **contradicts it** for the file formats, which are well documented.

## FAIR, by format and route

| Route | Products | Findable | Accessible | Interoperable | Reusable | Rating; tests failed |
|---|---|---|---|---|---|---|
| PSL netCDF over HTTPS | monthly std/enh V2611; pentad std/enh V1701 (to 2017); RT pentad; climatology | no DOI; ISO record on data.gov | HTTPS, no login | netCDF, COARDS, mm/day; no `standard_name` on precip | no license in files; page "Usage Restrictions None" plus acknowledgement; data.gov says CC0; version and source attributes | partly FAIR; F (no persistent identifier), R (license unclear) |
| PSL THREDDS and OPeNDAP | same | as above (data.gov points here) | standard protocol, no login | as above | as above | partly FAIR; F, R |
| PSL FTP (`ftp2.psl.noaa.gov`) | same | as above; data.gov lists `ftp://ftp2.psl.noaa.gov/Datasets/cmap/` | anonymous FTP still offered, links now HTTPS | as above | as above | partly FAIR; F, R, and a legacy protocol browsers drop |
| CPC files over HTTPS | monthly v2611 and pentad v1708: gzipped fixed-format ASCII | no DOI; no catalog record points to CPC | HTTPS listing, no login | open text with documented layout; needs custom read code; no standard names | naming and caution notice; no license | partly FAIR; F, I (partly), R |
| CPC files over HTTPS | RT pentad v0011: 4-byte little-endian binary with GrADS `.ctl` | as above | as above | raw binary; byte order and layout documented; GrADS (free) reads it | as above | partly FAIR (weakest); F, I, R |
| GDEX d728001 | historical copy, monthly/pentad/climatology to Jun 2006 | DOI 10.5065/4QKP-PF57 | landing page open; login not confirmed | netCDF | page says CC BY 4.0; DataCite rights list empty | non-FAIR for current CMAP (0.0 MB, "ancillary use only"); partly FAIR as a historical record |

Sources by row: PSL [page](https://psl.noaa.gov/data/gridded/data.cmap.html); headers for [std monthly](https://psl.noaa.gov/thredds/dodsC/Datasets/cmap/std/precip.mon.mean.nc.das), [std pentad](https://psl.noaa.gov/thredds/dodsC/Datasets/cmap/std/precip.pentad.mean.nc.das), [enh pentad](https://psl.noaa.gov/thredds/dodsC/Datasets/cmap/enh/precip.pentad.mean.nc.das) and [enh climatology](https://psl.noaa.gov/thredds/dodsC/Datasets/cmap/enh/precip.mon.ltm.nc.das); [PSL FTP page](https://psl.noaa.gov/data/ftpaccess.html); [data.gov](https://catalog.data.gov/dataset/cpc-merged-analysis-of-precipitation); CPC [monthly](https://ftp.cpc.ncep.noaa.gov/precip/cmap/monthly/), [pentad](https://ftp.cpc.ncep.noaa.gov/precip/cmap/pentad/) and [RT](https://ftp.cpc.ncep.noaa.gov/precip/cmap/pentad_rt/) folders; [GDEX](https://gdex.ucar.edu/datasets/d728001/); [DataCite record](https://api.datacite.org/dois/10.5065/4QKP-PF57).

No route needs proprietary software. **D-4 is contradicted:** netCDF, ASCII and documented binary are open, and the `.doc` files open in any text editor. Two weak signals point the other way: the fixed-format text and RT binary are legacy formats, and the `.doc` names and MIME type suggest Word.

## Conflicting evidence

- **Conventions.** PSL's page says "CF metadata standard, NetCDF4", while the files' headers say Conventions "COARDS". COARDS is CF's predecessor, and the files lack a `standard_name` on precip.
- **License.** PSL's page says "Usage Restrictions None", data.gov says CC0, GDEX's page says CC BY 4.0 while its DataCite record has no license, and CPC states none. No resolution was found; the user should rely on PSL's statement for PSL copies.
- **Climatology base period.** PSL's page says 1981–2010, while the enhanced climatology header (V2611, made 13 Nov 2026) says 1991–2020. The file is newer, so the page is likely stale.

## Gaps

- **Current satellite and gauge inputs, and the model field since Reanalysis 1 stopped.** CPC holds these (Pingping Xie signs the announcements); ask CPC.
- **Computers and QC routines.** Not published; ask CPC.
- **Xie and Arkin (1997) full text.** Not read: the sandbox refused `core.ac.uk` and NTRS's S3 host, and the IRI copy needs sign-in.
- **GDEX login requirement.** Not confirmed: the browser was denied the site.
- **The run's limits.** The subagents ran about 4–9 minutes each, so the required searches r3 and r9 (the 2003 pentad paper and the SSM/I and MSU algorithm papers) were not run. A longer run might fill the inputs gap, but is unlikely to change the criteria.

## Sources

- [NOAA CPC, CMAP page (2002)](https://www.cpc.ncep.noaa.gov/products/global_precip/html/wpage.cmap.html)
- [NOAA CPC, cmap_mon_v2611.doc (2026)](https://ftp.cpc.ncep.noaa.gov/precip/cmap/monthly/cmap_mon_v2611.doc)
- [NOAA CPC, cmap_mon_v2611 announcement (2026)](https://ftp.cpc.ncep.noaa.gov/precip/cmap/monthly/cmap_mon_v2611_announcement)
- [NOAA CPC, cmap_pen_v1708.doc (2017)](https://ftp.cpc.ncep.noaa.gov/precip/cmap/pentad/cmap_pen_v1708.doc)
- [NOAA CPC, cmap_pen_rt_v0011.doc (2002)](https://ftp.cpc.ncep.noaa.gov/precip/cmap/pentad_rt/cmap_pen_rt_v0011.doc)
- [NOAA CPC, RT pentad GrADS control file (2026)](https://ftp.cpc.ncep.noaa.gov/precip/cmap/pentad_rt/cmap_pen_rt_v0011_out.lnx.ctl)
- [NOAA CPC, CMAP folders (2026)](https://ftp.cpc.ncep.noaa.gov/precip/cmap/)
- [Xie et al., Techniques used to create CMAP, ECMWF workshop (2003)](https://www.ecmwf.int/sites/default/files/elibrary/2003/14053-techniques-used-create-cmap-and-their-potential-improvements-abstract.pdf)
- [NCAR, Climate Data Guide: CMAP](https://climatedataguide.ucar.edu/climate-data/cmap-cpc-merged-analysis-precipitation)
- [NOAA PSL, CMAP Precipitation page](https://psl.noaa.gov/data/gridded/data.cmap.html)
- [NOAA PSL, OPeNDAP header, std monthly](https://psl.noaa.gov/thredds/dodsC/Datasets/cmap/std/precip.mon.mean.nc.das)
- [NOAA PSL, OPeNDAP header, enh climatology](https://psl.noaa.gov/thredds/dodsC/Datasets/cmap/enh/precip.mon.ltm.nc.das)
- [NOAA PSL, Using FTP](https://psl.noaa.gov/data/ftpaccess.html)
- [data.gov, CPC Merged Analysis of Precipitation](https://catalog.data.gov/dataset/cpc-merged-analysis-of-precipitation)
- [NCAR GDEX, d728001](https://gdex.ucar.edu/datasets/d728001/)
- [DataCite, 10.5065/4QKP-PF57](https://api.datacite.org/dois/10.5065/4QKP-PF57)
