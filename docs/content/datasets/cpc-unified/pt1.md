CPC Unified is a 0.5° gridded analysis of daily gauge reports over global land. NOAA's Climate Prediction Center (CPC) makes it, and CPC's own server has a file for every day from January 1, 1979 to November 30, 2026. **NOAA PSL stores the only other full-length public copy I could confirm.** It comes from CPC, leaves out the station counts and ended one day earlier when checked. I found no named archive of record and no DOI for the dataset. Overall confidence: high for what CPC and PSL hold, moderate for the inputs, and low for contractors and funders.

All host details are as of December 1, 2026. "Supports" means evidence for the statement as worded.

## The two parts

Confirmed: a [retrospective version for 1979–2005 and a real-time version from 2006](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/PRCP_CU_GAUGE_V1.0GLB_0.50deg_README.txt), both labelled V1.0 (high). The README says real-time files will be reprocessed when better station data arrive. Everything from 2006 on is still in the [real-time folder](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/RT/), but the listing can't show whether any files were remade there.

## Hosts

| Host | What it is | Stores files? | Coverage | What it means for the statements |
|---|---|---|---|---|
| **CPC:** [1979–2005](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/V1.0/) and [2006 on](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/RT/) | Producer's own data site | Yes | Complete by file count, to November 30, 2026 | One of two full copies: supports RRS-1 |
| **PSL:** [dataset page](https://psl.noaa.gov/data/gridded/data.cpc.globalprecip.html), [THREDDS](https://psl.noaa.gov/thredds/catalog/Datasets/cpc_global_precip/catalog.html), [OPeNDAP](https://psl.noaa.gov/thredds/dodsC/Datasets/cpc_global_precip/precip.2026.nc.das), [downloads](https://downloads.psl.noaa.gov/Datasets/cpc_global_precip/) | Shared data service holding a converted copy of CPC's data | Yes (netCDF) | 1979 to November 29, 2026; rain only | Partly supports RRS-1; contradicts D-2 for rain; its feed supports DIRS-3 |
| **Google:** [Earth Engine](https://developers.google.com/earth-engine/datasets/catalog/NOAA_CPC_Precipitation) | Copy on a shared platform; names PSL as producer, but not how Google gets the data | Serves its own collection | 2006 to November 28, 2026; **no 1979–2005** | Weak support for RRS-1, 2006 on only; contradicts it as a full copy |
| **Climate Engine:** [dataset page](https://www.climateengine.org/datasets/climatehydrology/cpcupp_daily_55000/) | Separate, [private Earth Engine copy](https://web.archive.org/web/20260413203202/https://support.climateengine.org/article/56-cpc-upp) (page last updated June 2024) | Reported, not opened | Listed as 1979–present; latest date not found | Weak support for RRS-1 |
| **University of Hawaii:** [APDRC](https://iprc.soest.hawaii.edu/apdrc.php) | Former copy; its [old page](https://web.archive.org/web/20250524100441/https://apdrc.soest.hawaii.edu/datadoc/cpc_precip.php) (last modified June 2021, saved May 2025) named PSL as the source | Unknown | It "can no longer provide data via web services" (undated; doesn't name this dataset) | Can't be counted for RRS-1; one less alternative for D-2 |
| **[data.gov](https://catalog.data.gov/dataset/cpc-global-prcp-v1-0)** | Catalog | No, links to PSL | Record dated 2023 | Doesn't count as a copy |
| **[NCAR Climate Data Guide](https://climatedataguide.ucar.edu/climate-data/cpc-unified-gauge-based-analysis-global-daily-precipitation)** | Guide | No, links to an FTP directory (address not checked) | Not applicable | Doesn't count as a copy |
| **[FROGS](https://essd.copernicus.org/articles/11/1017/2019/essd-11-1017-2019.html)** | Derived product averaged to 1° | A derivative; its current site wasn't read | Current dates not found | Doesn't count as a copy |

- **NCEI and cloud:** searches found no copy of the global dataset. The NCEI and data.gov real-time records they turned up cover only the contiguous US (the NCEI record wouldn't open). NCEI's own search and THREDDS server weren't checked, and the cloud lists were read only in part. This doesn't rule out a copy.
- **Unconfirmed:** IRI's Data Library needs a sign-in, and KNMI Climate Explorer has a human check. I tried neither.
- **Archive of record:** no page I read names one. CPC's server is the producer's source copy, but that's my description, not an official title. Having no named archive neither supports nor contradicts RRS-1 or D-2.
- **CPC's address:** HTTPS at `https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/` worked. [CPC's data page](https://www.cpc.ncep.noaa.gov/products/precip/realtime/GIS/retro.shtml) still gives `ftp://` links, which I didn't test.
- **DOI:** none found. NCAR's guide lists "None", and three DataCite title lookups found no match (moderate). This doesn't bear on any of the four statements.

### Do CPC's and PSL's copies match?

Only in part. **I didn't compare any data values.**

- **How PSL gets its copy:** PSL's page says ["From CPC's FTP directories"](https://psl.noaa.gov/data/gridded/data.cpc.globalprecip.html), and its [file metadata](https://psl.noaa.gov/thredds/dodsC/Datasets/cpc_global_precip/precip.2026.nc.das) agrees (high). **Supports DIRS-3** for PSL's copy.
- **Dates:** I counted days for all 48 years. The counts match except in 2026, when CPC has 334 days and PSL has 333. PSL says "some dates are missing at the source", but CPC has a file for every date. A file can still hold missing values, so this is unresolved.
- **Fields:** CPC's daily files hold [rain and the number of stations](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/RT/PRCP_CU_GAUGE_V1.0GLB_0.50deg.lnx.RT.ctl). I found no station-count field in any of PSL's 48 yearly files. The only confirmed full record of those counts is CPC's, which **supports D-2** for that field. Earth Engine's description mentions them, for 2006 on.
- **Recent days (inferred):** [CPC's file times](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/RT/2026/) suggest that each day is posted the next day and rewritten a day later. PSL's file was updated November 30, but CPC's November 29 file is dated December 1. PSL's November 29 values may therefore be an earlier version. PSL warns that real-time values change, and I don't know whether it reloads earlier days.

### Are the two copies in different places?

Probably, but it isn't confirmed. NCEP lists [College Park, Maryland as CPC FTP's primary site](https://www.nco.ncep.noaa.gov/pmb/primarysite/), with Boulder as its other data center (moderate). PSL is in Boulder, but I didn't find where its servers are. This **partly supports RRS-1**. The table doesn't say whether Boulder holds a copy of CPC's files. If it does, CPC's second site could be in the same city as PSL. A listed second site isn't proof of a backup, so it doesn't settle D-2.

## What goes into it

- **Kind (moderate):** it's a gridded analysis of gauge reports. The producers list [radar, satellite and model forecasts under quality control](https://web.archive.org/web/20251108193314/https://ams.confex.com/ams/90annual/webprogram/Paper163676.html), then say the checked station reports are interpolated. [Chen et al. 2008](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/Chen_et_al_2008_JGR_Gauge_Algo.pdf) describes the same use. Neither says outright that these fields never enter the values, and quality control can change results by removing reports. [Drought.gov](https://www.drought.gov/data-maps-tools/global-cpc-unified-daily-precipitation) says the three sources are combined. I rely on the producers, whose wider project does plan merged products. Using these fields, even only for checks, **supports DIRS-3**.
- **Gauge reports (high for GTS, moderate for COOP):** they come from "[GTS, COOP, and other national and international agencies](https://web.archive.org/web/20251108193314/https://ams.confex.com/ams/90annual/webprogram/Paper163676.html)". CPC's [2008 slides](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/Chen_et_al_2008_Daily_Gauge_Anal.pdf) list special collections for the US, Mexico, South America and Australia, with about 5,000 GTS stations elsewhere. **Strongly supports DIRS-3.**
- **Dates and shares:** none found for the released dataset. Two figures from the 2008 paper's test data are the closest:
  - **Stations on January 5, 2005:** roughly 16,000 in all: about 8,500 contiguous US, 1,100 Mexico, 1,100 South America and 5,500 GTS elsewhere. These are rounded figures, so the parts don't add up exactly.
  - **Records begin:** GTS 1977, US and Mexico 1948, South America 1979.
- **Climatology:** for the global product, I found only "historical gauge observations collected at CPC". The [1978–1997 averages and PRISM adjustment](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/Xie_et_al_2007_JHM_EAG.pdf) (PRISM for China and Mongolia only) are for the East Asia analysis, so don't apply them to the global one. Not enough was found to judge DIRS-3.

## How it's made

- **Gridding (high):** CPC uses optimal interpolation that accounts for terrain. In the [algorithm paper](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/Chen_et_al_2008_JGR_Gauge_Algo.pdf), it interpolates the ratio of each day's rain to a daily climatology, then multiplies the result by that climatology. That description is of the East Asia code CPC tested. The global analysis is [built at 0.125° and released at 0.5°](https://web.archive.org/web/20251108193314/https://ams.confex.com/ams/90annual/webprogram/Paper163676.html). None of this shows outside processing, so it doesn't support DIRS-4.
- **Gauge counts (moderate, unresolved):** the README gives 30K+ for 1979–2005 and about 17K from 2006. The 2008 slides say more than 30,000 only for **1992–2004**, so don't treat 30,000 as constant. Both counts are CPC's, and I found no independent one. The [FROGS paper](https://essd.copernicus.org/articles/11/1017/2019/essd-11-1017-2019.html), citing a CPC developer, says the main changes between the two parts are over the contiguous US and that the parts "remain temporally homogeneous". It also reports a possible break between 1981 and 1982. It doesn't explain the drop, which may reflect how many reports arrive in real time, but that's an inference and only weak support for DIRS-3.
- **Measured or computed:** gauge totals are measured, and the gridded rain is computed. Each grid box also has a count of available gauges, but I found no explanation of how it's calculated. The [end of the "day" varies by country](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/PRCP_CU_GAUGE_V1.0GLB_0.50deg_README.txt). This doesn't bear on the four statements.
- **Updates:** PSL says daily. I found no published time for CPC's updates. Its file times suggest a first version the next day and a rewrite a day later. Drought.gov's 3–5 day delay is for its own multi-month totals. Daily updates need new reports, which **supports DIRS-3**.

**How related products differ:**
- **CPC's contiguous US analysis:** 0.25°. CPC calls it [a subset of the global dataset](https://www.cpc.ncep.noaa.gov/products/precip/realtime/GIS/retro.shtml), so it isn't fully separate. The AMS abstract starts it in 1948, but its [README](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_CONUS/DOCU/PRCP_CU_GAUGE_V1.0CONUS_0.25deg.README) says 1979 (unresolved).
- **CMORPH:** a satellite estimate. Over land, its bias-corrected version is [corrected with CPC's daily gauge analysis](https://repository.library.noaa.gov/view/noaa/55106/noaa_55106_DS1.pdf), so the two aren't independent.
- **PREC/L:** a [monthly gauge analysis](https://ftp.cpc.ncep.noaa.gov/precip/50yr/land_ocean/format_bin/2002-JHM.pdf). Its abstract's "over 17 000 stations" is unrelated to CPC Unified's 17K. The same paper also gives over 23 000 for its combined 1948–2000 data, which may be a different station set.

**Other figures that differ:**
- **Contiguous US stations on January 5, 2005:** the 2008 paper gives both about 8,500 and about 8,000, without explaining the difference. I use 8,500, from its network breakdown.
- **Different station sets:** the 2008 slides' 5,000 GTS and 17,000 real-time stations aren't the same sets as the paper's 5,500 and 16,000. I keep them separate.
- **Catalog dates:** NCAR's guide lists 1948-01 to 2018-06, and the data.gov record lists 1900 to May 2023. Earth Engine's description says 1979 to the present. I use the README and the file listings for the full record, and Earth Engine's own availability dates for its copy.

## Who does what

| Organization | Role found | What it means for the statements |
|---|---|---|
| **CPC (NWS/NCEP)** | [Developed the analysis](https://www.cpc.ncep.noaa.gov/products/precip/realtime/GIS/retro.shtml) and hosts it; [receives and processes GTS reports](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/CPC%20GTS%20QC%20AMS2008MingyueChen.pdf) (high). [2009 slides](https://web.archive.org/web/20250204224244/https://www.ncei.noaa.gov/pub/data/sds/SDS_Global%20Precipitation%20Climatology.Xie.Sept09.pdf) put a "daily analysis" on CPC's Compute Farm, without naming this dataset. Where it runs now wasn't found. | In-house production is weak evidence against DIRS-4 (old; current system unknown) |
| **NCEP Central Operations** | Publishes the table showing where CPC FTP runs; its exact role in running it wasn't confirmed | Too little to judge DIRS-4 |
| **PSL (NOAA Research)** | Converts and hosts a copy; I found no role in making the analysis | Partly supports RRS-1; not evidence for DIRS-4 |
| **Gauge suppliers** | WMO members exchange reports over GTS. Mexico's weather service, SMN, supplied the 2008 paper's test data; whether the released dataset still uses SMN isn't stated. COOP is named. The agencies behind the Brazil and Australia data weren't found. | Supports DIRS-3 |
| **Contractors** | The 2008 paper lists an RS Information Systems affiliation. The 2009 slides list unnamed contractors on a multi-product CPC project. Neither gives a role in this dataset, and no current role was found (low). | Not enough to support DIRS-4 |
| **Cooperative institutes and funders** | None found for this dataset. Funders named for CMORPH or the East Asia work don't count. This doesn't show who pays. | Not enough to support or contradict any statement |

## What this means for the four statements

| Statement | Verdict | Why |
|---|---|---|
| **RRS-1** | **Partly supported** (moderate) | CPC and PSL hold 1979–2026 rain data, probably in different places. PSL's server location and its match to CPC's values aren't confirmed, and PSL has no station counts. |
| **D-2** | **Contradicted for rain; supported for the full record of station counts** (moderate) | PSL has the rain data, but only CPC has a confirmed full record of the counts. New data still reach PSL through CPC, so a CPC outage would stop updates. That's a feed dependency, not a storage one. |
| **DIRS-3** | **Supported** (high) | The analysis needs daily outside gauge reports, and PSL's copy needs CPC's files. |
| **DIRS-4** | **Not supported, but not ruled out** (low) | The evidence points to CPC, but it's old, and I didn't find where the analysis runs now. |

## Gaps

- **Limits:** the token budget ended the research at 15:37, six minutes before its planned stop. The three subagents had stopped at 15:33. The final checks took the run over your 240,000-token ceiling (249,258 when the clock stopped at 15:43:58). I didn't run the second search engine (DuckDuckGo), because some unread pages hadn't had a second try. Most long papers were read only in part, and the two CPC-versus-PSL checks above cover dates, fields and file times only.
- **Ask CPC:** which climatology and terrain source the global analysis uses, its current inputs and their shares, when it updates, whether real-time years were reprocessed, where it runs, and how it's backed up. I found none of this published, or a date for publishing it.
- **Ask PSL (psl.data@noaa.gov):** where its servers are, and whether it reloads revised days. I found neither published.
- **Ask NCEP Central Operations:** whether Boulder holds a synchronized copy of CPC's files. Its table doesn't say.
- **Ask NCEI:** whether it archives the global dataset. Its dataset search is the first place to check.
- **Funders and contractors:** I didn't check award or contract records. CPC would know who pays.
- **Independent gauge count:** the station counts in CPC's daily files could provide one. I didn't analyse them.

## Sources

**CPC and NCEP**
- [CPC, global README, 2010](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/PRCP_CU_GAUGE_V1.0GLB_0.50deg_README.txt)
- [CPC, 1979–2005 file listing, 2026](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/V1.0/)
- [CPC, real-time file listing, 2026](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/RT/)
- [CPC, 2026 daily file listing, 2026](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/RT/2026/)
- [CPC, real-time control file, 2008](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/RT/PRCP_CU_GAUGE_V1.0GLB_0.50deg.lnx.RT.ctl)
- [CPC, Daily Precipitation Analysis page](https://www.cpc.ncep.noaa.gov/products/precip/realtime/GIS/retro.shtml)
- [CPC, contiguous US README](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_CONUS/DOCU/PRCP_CU_GAUGE_V1.0CONUS_0.25deg.README)
- [Chen and Xie, CPC Unified slides, 2008](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/Chen_et_al_2008_Daily_Gauge_Anal.pdf)
- [CPC, paper on quality control of GTS reports, 2008](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/CPC%20GTS%20QC%20AMS2008MingyueChen.pdf)
- [CPC, precipitation climatology slides, 2009 (saved copy)](https://web.archive.org/web/20250204224244/https://www.ncei.noaa.gov/pub/data/sds/SDS_Global%20Precipitation%20Climatology.Xie.Sept09.pdf)
- [NCEP Central Operations, Primary Server Site, 2026](https://www.nco.ncep.noaa.gov/pmb/primarysite/)

**Papers (read in part) and abstract**
- [Xie, Chen and Shi, AMS abstract, 2010 (saved copy; full abstract read, not the talk)](https://web.archive.org/web/20251108193314/https://ams.confex.com/ams/90annual/webprogram/Paper163676.html)
- [Chen et al., gauge algorithm assessment, 2008, doi 10.1029/2007JD009132](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/Chen_et_al_2008_JGR_Gauge_Algo.pdf)
- [Xie et al., East Asia gauge analysis, 2007](https://ftp.cpc.ncep.noaa.gov/precip/CPC_UNI_PRCP/GAUGE_GLB/DOCU/Xie_et_al_2007_JHM_EAG.pdf)
- [Chen et al., PREC/L, 2002](https://ftp.cpc.ncep.noaa.gov/precip/50yr/land_ocean/format_bin/2002-JHM.pdf)
- [Xie et al., CMORPH, 2017](https://repository.library.noaa.gov/view/noaa/55106/noaa_55106_DS1.pdf)
- [FROGS database paper, 2019](https://essd.copernicus.org/articles/11/1017/2019/essd-11-1017-2019.html)

**PSL, other hosts and catalogs**
- [PSL, dataset page, 2026](https://psl.noaa.gov/data/gridded/data.cpc.globalprecip.html)
- [PSL, THREDDS catalog, 2026](https://psl.noaa.gov/thredds/catalog/Datasets/cpc_global_precip/catalog.html)
- [PSL, OPeNDAP metadata for 2026, 2026](https://psl.noaa.gov/thredds/dodsC/Datasets/cpc_global_precip/precip.2026.nc.das)
- [PSL, download listing, 2026](https://downloads.psl.noaa.gov/Datasets/cpc_global_precip/)
- [Google, Earth Engine catalog entry, 2026](https://developers.google.com/earth-engine/datasets/catalog/NOAA_CPC_Precipitation)
- [Climate Engine, CPC UPP dataset page](https://www.climateengine.org/datasets/climatehydrology/cpcupp_daily_55000/)
- [Climate Engine, support page, 2024 (saved copy)](https://web.archive.org/web/20260413203202/https://support.climateengine.org/article/56-cpc-upp)
- [IPRC, APDRC notice](https://iprc.soest.hawaii.edu/apdrc.php)
- [APDRC, dataset page, 2021 (copy saved in 2025)](https://web.archive.org/web/20250524100441/https://apdrc.soest.hawaii.edu/datadoc/cpc_precip.php)
- [data.gov, CPC GLOBAL PRCP V1.0, 2023](https://catalog.data.gov/dataset/cpc-global-prcp-v1-0)
- [NCAR, Climate Data Guide](https://climatedataguide.ucar.edu/climate-data/cpc-unified-gauge-based-analysis-global-daily-precipitation)
- [Drought.gov, Global CPC Unified Daily Precipitation](https://www.drought.gov/data-maps-tools/global-cpc-unified-daily-precipitation)
