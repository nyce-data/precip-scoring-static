NARR Daily is not an NCEP product. NOAA PSL builds it from NCEP's 3-hourly North American Regional Reanalysis, and PSL is the only host found that serves daily files: 1 January 1979 to 30 September 2026 when checked on 2 December 2026. NCEP's Climate Prediction Center (CPC) keeps the record going as R-CDAS, run on NCEP's operational computers. Its precipitation is model output, nudged toward CPC gauge analyses over the US and Mexico and toward CMORPH satellite estimates over the oceans, with no observed precipitation over Canada since 2003. NSF NCAR's GDEX (d608000) is the only complete long-term archive of NCEP's original 3-hourly files, but no source calls it the archive of record, and the dataset has no DOI of its own. **Confidence: high** for hosts, dates and inputs; **moderate** for current roles and funding.

## Hosts

| Host | Stores or passes on | Kind | Daily files | 3-hourly files | Current? |
|---|---|---|---|---|---|
| [NOAA PSL](https://psl.noaa.gov/data/gridded/data.narr.html), [THREDDS](https://psl.noaa.gov/thredds/catalog/Datasets/NARR/Dailies/monolevel/catalog.html) | Stores its own netCDF version | Copy of NCEP output, reprocessed; **the only producer of the daily files** | 1979-01-01 to 2026-09-30 | 1979 to 2026 (one yearly file each; see note) | Yes, about 2 months behind |
| [NSF NCAR GDEX d608000](https://gdex.ucar.edu/datasets/d608000/) | Stores GRIB1 (16.54 TB) | Shared archive holding a copy of NCEP's files | None | 1979-01-01 00Z to 2026-11-01 00Z | Yes, "updated monthly" |
| [NCEI](https://www.ncei.noaa.gov/products/weather-climate-models/north-american-regional) (HTTPS, [THREDDS](https://www.ncei.noaa.gov/thredds/catalog/model/narr.html)) | Stored, now frozen | NOAA's archive; ingest ended | None | 1979-01-01 to 2014-10-02 (monthly means also end in 2014) | No |
| [NOAA ARL READY](https://www.ready.noaa.gov/data/archives/narr/README.TXT) | Stores a reformatted copy (ARL format, 3 h precipitation as TPP3) | Copy taken from NCDC NOMADS | None | 1979 to 2019 | No |
| [NCEP CPC FTP](https://ftp.cpc.ncep.noaa.gov/NARR/archive/rotating_3hour/) | Stores a rolling window only | Producer's own site | None | 2026-01-01 00Z to 2026-11-27 21Z (`rcdas.*` files) | Yes, about 4 days behind |
| NCEP `emc-ls-nomad7` | — | Producer's old server | — | — | Turned off September 2014 |
| Cloud (AWS, Google, Microsoft) | None found | — | — | — | Not checked directly |

Note: PSL's 2025 file in the 3-hourly folder is a true 3-hourly file ("8x Daily"). Its 2026 file there has the daily file's attributes and size (sa1's reading, not checked by me). The NCEI end date comes from the product page, whose note dated 29 April 2016 says "Ingest of NARR at NCEI has ended" and points to NCAR ds608.0 ([NCEI](https://www.ncei.noaa.gov/products/weather-climate-models/north-american-regional)). NCEI's C00618 metadata record still says "Present", which is out of date. NCEP's own server went dark in September 2014, which explains the 2 October 2014 end ([Ebisuzaki/CPC, 2015](https://osdata.gdex.ucar.edu/web/datasets/d608000/docs/rr4.pdf)). PSL's daily dates are from its plot page ("from Jan 1979 to Sep 30, 2026"; [PSL](https://psl.noaa.gov/cgi-bin/data/narr/plotday.pl)) and from the time range in `apcp.2026.nc`, which decodes to 2026-01-01 through 2026-09-30.

**Archive of record and DOI.**
- No source names an archive of record.
- NCEI was the designated NOAA archive (DSI-6175, written for NCDC by CPC; [NCDC](https://www.ncei.noaa.gov/sites/default/files/2022-06/ncdc-narrdsi-6175-final.pdf)), but it stopped in 2014.
- GDEX is therefore the only complete, current long-term archive of NCEP's original files. Calling it the archive of record is my inference, not a stated status.
- GDEX's citation is "NCEP … 2005, updated monthly … NSF National Center for Atmospheric Research. https://gdex.ucar.edu/datasets/d608000/" and gives no DOI ([GDEX citation](https://gdex.ucar.edu/datasets/d608000/citation/)). A DataCite search found none either.
- 10.1175/BAMS-87-3-343 is the paper's DOI only. **Moderate**: the DataCite query for d608000 itself failed.

## Precipitation inputs

**Retrospective NARR (1979 to November 2002)** ([Mesinger et al., accepted manuscript](https://web.archive.org/web/20201016155909/https://www.emc.ncep.noaa.gov/mmb/rreanl/narr_bams.pdf)). All inputs are 24-hour or pentad analyses, split into hours before assimilation:
- **CONUS:** a 1/8° gauge-only analysis (Schaake's inverse square-distance method with PRISM). It is split into hours with a 2.5° hourly-gauge analysis.
- **Mexico and Canada:** 1° Cressman gauge analyses, split into hours with R2 (GR2) forecasts.
- **Oceans and land south of Mexico:** CMAP 2.5° pentads. They are fully assimilated south of 27.5°N, blend out over a 15° belt centred on 35°N, and are not used north of 42.5°N or over tropical cyclones.

The reported list is confirmed. Gauge counts and the regions' shares weren't found. The EMC FAQ gives CMAP as 1° and the CONUS weighting as least-squares ([EMC FAQ](https://web.archive.org/web/20201202153237/https://www.emc.ncep.noaa.gov/mmb/rreanl/faq.html)). That conflict is unresolved, and I rely on the reviewed paper.

**The extension, R-CDAS (from 2003; December 2002 for most variables).**
- **Name and operator:** the name is confirmed, by the paper and by CPC's file names (`rcdas.*`). The paper says the system is "identical" to the retrospective one, with CPC taking over "its daily execution". A CPC deck from 2024 says CPC maintains RCDAS on WCOSS2 ([CPC, 2024](https://ftp.cpc.ncep.noaa.gov/CORe/doc/CPC_CORe_OD_Sep2024.pdf)).
- **Changed inputs:**
  - over CONUS, hourly weights come from 4 km WSR-88D (Stage IV) radar analyses;
  - "Over Canada, no precipitation is assimilated";
  - CMORPH replaces CMAP, which isn't available in real time, with the same latitude taper but kept over tropical cyclones.
- **Later changes** ([CPC rerun-4 note, 2015](https://osdata.gdex.ucar.edu/web/datasets/d608000/docs/rr4.pdf); [GDEX news](https://gdex.ucar.edu/news/ds6080-narr-20090401-20150131-rerun4-updates/)):
  - April 2009: a new Mexican source replaced one that "ceased production", and its units were mishandled;
  - after the move to WCOSS, a bug made NARR use "NDAS (NAM predicted precipitation) instead of the observed precipitation over the CONUS";
  - an interpolation bug put spurious observed rain over SW Ontario (worst in 2012);
  - all three were fixed by rerun 4 (April 2009 to January 2015), released April 2015.
- **Earlier rerun:** GDEX also notes reruns for 2009-03-11 to 2009-12-14, updated on 4 February 2010.
- **Start year conflict:** this note dates the real-time switch to 2004, against the paper's 2003. The paper explains it: the original plan was to go near-real-time "starting with 1 January 2004", but 2003 (and December 2002) was then processed with R-CDAS. So the conflict is resolved as wording.
- **After 2015:** changes were not searched.

**Other inputs, by type:** radiosondes and other R1/R2 observations, surface data, TOVS-1B radiances, profilers, COADS marine data, snow, SST, and sea and lake ice. Lateral boundaries come from NCEP–DOE Reanalysis 2.

## Method

- **How observed precipitation enters:** the hourly precipitation is interpolated to the 32 km grid. The assimilation then "tries to reproduce these values by making minimal adjustments to the temperature and humidity" (latent heating) ([CPC, 2015](https://osdata.gdex.ucar.edu/web/datasets/d608000/docs/rr4.pdf)).
- **Model and grid:** the Eta model at 32 km with 45 layers, on NCEP grid 221. CMORPH comes in at 8 km every 30 minutes and is averaged to hourly ([GDEX](https://gdex.ucar.edu/datasets/d608000/); Mesinger et al.).
- **Measured versus modeled:** every precipitation value in the files is modeled. It is constrained by observations where they are assimilated, and model-only elsewhere. No field in the files is the gauge analysis itself. The authors say the main benefit of assimilating precipitation "is not in the NARR precipitation fields themselves" but in the consistency of the other fields.
- **Who makes the daily files:** PSL averages or sums the eight 3-hourly analyses (0z–21z) into netCDF. The daily `apcp` file has `sum_period` "0000-00-01" and units kg/m², and PSL's variable list labels daily precipitation accumulations "Sum". The plot page says "average of the 0z-21z". Whether the value is a daily total or a 3-hourly mean is not stated in words, so check one file before use. **Moderate**.
- **Schedule:** NCEP runs R-CDAS daily; the CPC files are about 4 days behind. GDEX updates monthly. PSL's daily files ran about 2 months behind (last modified 2026-10-07, data to 2026-09-30); no PSL schedule was found.
- **True coverage:** the grid spans about 0.9°N to 85.3°N ([GDEX](https://gdex.ucar.edu/datasets/d608000/)). Precipitation is constrained only over CONUS, Mexico, land south of Mexico, and oceans south of 42.5°N, and over Canada before 2003. Canada since 2003, the northern oceans, and Alaska and the Arctic (where no input is named; my inference) are model-only. **Moderate**.

## Organizations

| Organization | Role |
|---|---|
| NCEP EMC | Built NARR (Eta model, EDAS), with partners; produced the 1979–2002 retrospective run |
| NCEP CPC | Supplies the gauge analyses and CMORPH; runs and maintains R-CDAS on WCOSS2; posts the rolling files and the update notes |
| NCEP Central Operations (NCO) | "ran the original system" on NCEP's operational computers (2015 note) |
| NOAA PSL | Converts NCEP's files to netCDF, makes the daily and monthly files, and hosts them; distribution supported by NOAA's Arctic Research Office |
| NCEI (formerly NCDC) | Archived the data to 2014 (DSI-6175); no longer ingests it |
| NSF NCAR GDEX | Hosts the full 3-hourly archive; lists NCEP as the data contributor |
| NOAA ARL | Reformatted copy for HYSPLIT, 1979–2019 |
| Funders and contractors | NOAA's Office of Global Programs (GAPP/GCIP) funded the development. Authors' affiliations include SAIC and RS Information Systems (2005–06). The current payer was not found. |

Sources: [Mesinger et al. manuscript](https://www.emc.ncep.noaa.gov/mmb/rreanl/narr_bams.pdf), [CPC, 2015](https://osdata.gdex.ucar.edu/web/datasets/d608000/docs/rr4.pdf), [CPC, 2024](https://ftp.cpc.ncep.noaa.gov/CORe/doc/CPC_CORe_OD_Sep2024.pdf), [PSL NARR](https://psl.noaa.gov/data/narr/), [NCDC DSI-6175](https://www.ncei.noaa.gov/sites/default/files/2022-06/ncdc-narrdsi-6175-final.pdf).

## Against the criteria

- **RRS-1, "two or more geographically independent copies":**
  - Contradicted for the daily files: one host, PSL.
  - Partly supported for the underlying 3-hourly record: GDEX and PSL both hold 1979–2026, and NCEI (to 2014) and ARL (to 2019) hold parts.
  - Geographic independence is not shown. Both PSL and NCAR are in Boulder, Colorado (general knowledge, not from these sources), and their storage sites weren't found.
- **D-2, "storage is a single point of failure":**
  - Supported for the daily files.
  - Mitigated, because they could be rebuilt from GDEX's 3-hourly files.
  - NCEP itself keeps only a rolling year of files.
- **DIRS-3, "depends on external data feeds":** supported.
  - Precipitation needs CPC's gauge analysis, Stage IV radar, CMORPH and a Mexican gauge source, plus BUFR observations, SST, ice and snow.
  - Feeds have already been lost: CMAP and the Canadian gauges in 2003, and the Mexican source in 2009.
- **DIRS-4, "needs outside processing infrastructure":** supported.
  - The production run needs NCEP's WCOSS2 supercomputer, operated by NCO.
  - The daily files need PSL's processing.
  - The long-term archive is at NCAR.

## Gaps

- **Archive of record:** no designation is published. NCEP CPC (the producer) or NCEI would have to state it.
- **Storage sites:** where PSL's and GDEX's copies physically sit was not found. Ask PSL and NCAR's datahelp@ucar.edu.
- **Cloud copies:** AWS, Google and Microsoft were not checked directly, and NOMADS only by one search.
- **Precipitation details:** gauge counts, the post-2009 Mexican source's name, changes after 2015, and the CMAP grid and weighting conflict are unresolved. CPC's notes or Ebisuzaki at CPC would hold them.
- **Daily value:** whether PSL's daily `apcp` is a total or a mean is not stated in words. Opening one file would settle it.
- **Unread pages:** The research stopped near the token ceiling, so these weren't chased further.

## Sources

- [Mesinger et al., NARR, accepted manuscript (EMC, 2005)](https://www.emc.ncep.noaa.gov/mmb/rreanl/narr_bams.pdf); [Wayback copy read](https://web.archive.org/web/20201016155909/https://www.emc.ncep.noaa.gov/mmb/rreanl/narr_bams.pdf)
- [Ebisuzaki (CPC), NARR update April 2009–January 2015 (2015)](https://osdata.gdex.ucar.edu/web/datasets/d608000/docs/rr4.pdf)
- [GDEX news: rerun 4 updates](https://gdex.ucar.edu/news/ds6080-narr-20090401-20150131-rerun4-updates/)
- [CPC, CORe slides (2024)](https://ftp.cpc.ncep.noaa.gov/CORe/doc/CPC_CORe_OD_Sep2024.pdf)
- [CPC FTP, NARR rotating_3hour listing](https://ftp.cpc.ncep.noaa.gov/NARR/archive/rotating_3hour/)
- [NSF NCAR GDEX d608000](https://gdex.ucar.edu/datasets/d608000/); [citation](https://gdex.ucar.edu/datasets/d608000/citation/); [data access](https://gdex.ucar.edu/datasets/d608000/dataaccess/)
- [NOAA PSL, NARR page](https://psl.noaa.gov/data/gridded/data.narr.html); [PSL NARR (ARO)](https://psl.noaa.gov/data/narr/); [PSL plot page](https://psl.noaa.gov/cgi-bin/data/narr/plotday.pl); [PSL THREDDS Dailies](https://psl.noaa.gov/thredds/catalog/Datasets/NARR/Dailies/monolevel/catalog.html); [apcp.2026.nc metadata](https://psl.noaa.gov/thredds/dodsC/Datasets/NARR/Dailies/monolevel/apcp.2026.nc.das)
- [NCEI NARR product page](https://www.ncei.noaa.gov/products/weather-climate-models/north-american-regional); [NCEI C00618 metadata](https://www.ncei.noaa.gov/metadata/geoportal/rest/metadata/item/gov.noaa.ncdc:C00618/html); [NCEI THREDDS](https://www.ncei.noaa.gov/thredds/catalog/model/narr.html)
- [NCDC DSI-6175 documentation](https://www.ncei.noaa.gov/sites/default/files/2022-06/ncdc-narrdsi-6175-final.pdf)
- [NOAA ARL READY NARR README](https://www.ready.noaa.gov/data/archives/narr/README.TXT)
- [EMC NARR FAQ (Wayback)](https://web.archive.org/web/20201202153237/https://www.emc.ncep.noaa.gov/mmb/rreanl/faq.html)
