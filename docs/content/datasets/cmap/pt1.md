**Direct answer.** CMAP is NOAA CPC's 2.5° global precipitation analysis from 1979. It merges gauge analyses with five satellite estimates (GPI, OPI, SSM/I scattering, SSM/I emission, MSU). The "enhanced" fields also blend in model (reanalysis) precipitation. CPC makes it and serves the native files on its own server. PSL converts them to netCDF and serves the only other current copy. Neither is a formal archive: there is no NCEI deposit and no DOI for the current data, and GDEX's DOI covers only a historical copy to June 2006. As of 7 December 2026:
- **Monthly:** still extended (v2611, to October 2026).
- **Real-time pentad:** still extended, with CPC about a month ahead of PSL.
- **Standard and enhanced pentad:** stopped in 2017.
- **Enhanced fields:** what now supplies their model precipitation, since NCEP/NCAR Reanalysis 1 stopped in March 2026, is not stated anywhere. **Confidence: high** on hosts and status; **moderate** on inputs and organizations.

## Hosts (all products unless labelled)

| Host and URL | Holds data? | Kind | Complete and current (7 Dec 2026) |
|---|---|---|---|
| CPC server, [ftp.cpc.ncep.noaa.gov/precip/cmap/](https://ftp.cpc.ncep.noaa.gov/precip/cmap/) | Stores (ASCII monthly; binary pentad and RT pentad) | Producer's own site | Monthly v2611 to Oct 2026; pentad v1708 to pentad 36 of 2017; RT pentad 2000 to pentad 68 of 2026 (computed) |
| PSL: [data.cmap.html](https://psl.noaa.gov/data/gridded/data.cmap.html), [THREDDS/OPeNDAP](https://psl.noaa.gov/thredds/catalog/Datasets/cmap/catalog.html), [downloads](https://downloads.psl.noaa.gov/Datasets/cmap/) (`enh/`, `std/`, `rt/`), ftp2.psl.noaa.gov (FTP, not fetched) | Stores netCDF4 | Copy of CPC's files, converted | Monthly std and enh V2611 to Oct 2026 (matches CPC); pentad to 27 Dec 2017 (labelled V1701); RT to the pentad starting 7 Nov 2026 (lags CPC) |
| NOAA upwell ERDDAP, [search "cmap"](https://upwell.pfeg.noaa.gov/erddap/search/index.html?searchFor=cmap) | Passes through PSL's THREDDS files (`sourceUrl` psl.noaa.gov) | Pass-through | Same as PSL (9 datasets) |
| NSF NCAR GDEX [d728001](https://gdex.ucar.edu/datasets/d728001/), DOI 10.5065/4QKP-PF57 | "Total Volume: 0.0 MB" | Shared archive, historical entry | 1979-01 to 2006-06, "historical"; not current |
| NCEI catalog view of PSL's ISO record ([data.noaa.gov](https://data.noaa.gov/metaview/page?xml=NOAA/oar/esrl/psd/iso/xml/CPC_Merged_Analysis_of_Precipitation.xml&view=getDataView&header=none)); [data.gov](https://catalog.data.gov/dataset/cpc-merged-analysis-of-precipitation) | Lists only (links to PSL) | Catalog | Period and lastUpdate end 2023-05-01; "ID not available" |
| IRI Data Library, [Merged_Analysis](https://iridl.ldeo.columbia.edu/SOURCES/.NOAA/.NCEP/.CPC/.Merged_Analysis/) | Unknown | Copy (historically) | Redirects to a sign-in page; last month not visible |
| Google Earth Engine | No | — | Not in the [catalog](https://developers.google.com/earth-engine/datasets/tags/precipitation) (CPC Unified is) |
| KNMI Climate Explorer | Not checked | — | Human-verification gate |
| APDRC (Univ. of Hawaii) | Pages return 404 | Former copy | Snippets only: monthly v1708, pentad v1701 |

Sources by row: CPC [listings and announcements](https://ftp.cpc.ncep.noaa.gov/precip/cmap/monthly/cmap_mon_v2611_announcement); PSL [file attributes](https://psl.noaa.gov/thredds/dodsC/Datasets/cmap/enh/precip.mon.mean.nc.das) and [RT attributes](https://psl.noaa.gov/thredds/dodsC/Datasets/cmap/rt/precip.pentad.mean.rt.nc.das); [ERDDAP std monthly info](https://upwell.pfeg.noaa.gov/erddap/info/noaa_psl_988f_212f_e139/index.html); [GDEX](https://gdex.ucar.edu/datasets/d728001/) and [DASH](https://data.ucar.edu/en/dataset/cpc-merged-analysis-of-precipitation-cmap); [IRI](https://iridl.ldeo.columbia.edu/SOURCES/.NOAA/.NCEP/.CPC/.Merged_Analysis/). The RT pentad number and PSL end dates are computed from the `.ctl` count and the netCDF time values.

- **Archive of record:** none is designated. CPC's server is the producer's working copy, and PSL is a distributor; neither is a certified archive. **No DOI covers the current data.** GDEX's DOI is for a historical copy ending June 2006 ([GDEX](https://gdex.ucar.edu/datasets/d728001/); [DASH](https://data.ucar.edu/en/dataset/cpc-merged-analysis-of-precipitation-cmap)). The NCAR Climate Data Guide lists "Dataset DOIs: None" ([CDG](https://climatedataguide.ucar.edu/climate-data/cmap-cpc-merged-analysis-precipitation)). DataCite's phrase search found no other CMAP dataset DOI. **High.**
- **Does PSL match CPC?**
  - **Monthly:** yes. Both PSL files are "update 11/2026 V2611" with 574 months to October 2026 ([PSL enh](https://psl.noaa.gov/thredds/dodsC/Datasets/cmap/enh/precip.mon.mean.nc.das); [PSL std](https://psl.noaa.gov/thredds/dodsC/Datasets/cmap/std/precip.mon.mean.nc.das)), the same version and period CPC announces ([CPC](https://ftp.cpc.ncep.noaa.gov/precip/cmap/monthly/cmap_mon_v2611_announcement)). Values were not compared. **High.**
  - **PSL's page disagrees with its own files.** It says "Monthly values 1979/01 to 2026/11" and real-time pentads from 1979/01 ([PSL page, 5 Dec capture](https://psl.noaa.gov/data/gridded/data.cmap.html)), but the files end in October 2026 and the real-time file starts in 2000. The files are relied on here. The monthly files also carry a stale `date_modified "26 Feb 2019"` next to `data_modified "2026-11-13"` ([PSL enh](https://psl.noaa.gov/thredds/dodsC/Datasets/cmap/enh/precip.mon.mean.nc.das)); `data_modified` and the V2611 history line are the ones that track updates.
  - **Pentad:** no. PSL's file is labelled V1701 ("update 03/2017") but runs to 27 December 2017, while CPC's v1708 ends at pentad 36 of 2017 ([CPC](https://ftp.cpc.ncep.noaa.gov/precip/cmap/pentad/cmap_pen_v1708.announcement); [PSL](https://psl.noaa.gov/thredds/dodsC/Datasets/cmap/enh/precip.pentad.mean.nc.das)). **Moderate** on the cause, which is unknown.
  - **RT pentad:** PSL lags CPC by about a month. PSL's file ends with the pentad starting 7 November and was modified 13 November ([PSL](https://psl.noaa.gov/thredds/dodsC/Datasets/cmap/rt/precip.pentad.mean.rt.nc.das)); CPC's 2026 file was rewritten on 7 December ([CPC](https://ftp.cpc.ncep.noaa.gov/precip/cmap/pentad_rt/)). **High.**
- **No full, current copy is uncovered by the PSL, CPC-server and GDEX runs.** ERDDAP only passes PSL's files through, and IRI's state is unknown behind its sign-in. **Moderate.**

## Status of each product

- **Monthly (standard = `rain2`, enhanced = `rain1`, in one file set):** v2611, "Jan. 1979 to Oct. 2026", data files dated 10 Nov 2026. Releases v2512, v2601 and v2610 are also listed, posted about the 6th to 10th of each month; v2612 was not yet posted on 7 Dec ([CPC listing](https://ftp.cpc.ncep.noaa.gov/precip/cmap/monthly/); [announcement](https://ftp.cpc.ncep.noaa.gov/precip/cmap/monthly/cmap_mon_v2611_announcement)). The announcement warns of possible discontinuities between periods before and after 2009 from input changes, and of "an artificial downward trend for period after 1996". **High.**
- **Pentad (standard and enhanced):** not extended since v1708 (pentad 36 of 2017; files dated 24 Aug 2017) ([CPC](https://ftp.cpc.ncep.noaa.gov/precip/cmap/pentad/cmap_pen_v1708.announcement)). **High.**
- **Real-time pentad (standard only):** v0011, 2000 onward, still updated each pentad. Its inputs are the gauges plus GPI, SSM/I and OPI only, with no model field ([CPC doc](https://ftp.cpc.ncep.noaa.gov/precip/cmap/pentad_rt/cmap_pen_rt_v0011.doc)). **High.**
- **Climatology:** PSL's long-term means, 1991–2020 and 1981–2010, are made from the monthly files; the 1991–2020 file is dated 13 Nov 2026 ([PSL enh](https://downloads.psl.noaa.gov/Datasets/cmap/enh/)). **Moderate.**
- **Enhanced: which reanalysis now?**
  - CPC's v2611 documentation calls the input only "numerical model predictions" ([CPC doc](https://ftp.cpc.ncep.noaa.gov/precip/cmap/monthly/cmap_mon_v2611.doc)).
  - NCEP replaced CDAS with CORe. **The two sources give different dates for the switch:** NWS's notice says "on or about March 9, 2026" ([NWS SCN 26-12](https://www.weather.gov/media/notification/pdf_2026/scn26-12_Updated_CDAS_COReUpdate_aaa.pdf)), while PSL's notice says the change was made on March 18, 2026 ([PSL R1 notice](https://psl.noaa.gov/news/2026/r1datanotice.html)). PSL's own date is relied on for the end of R1 data: its "last date of data is March 17, 2026" ([PSL notices](https://psl.noaa.gov/data/notices/)).
  - Yet the enhanced monthly fields run to October 2026, and PSL's file title still says "includes NCEP Reanalysis".
  - No source says whether CORe, another model or nothing now fills the enhanced field's model input. **Moderate** (the facts are direct; the answer is not published).

## Inputs and method

- **Gauges (all):** a land gauge analysis plus Pacific atoll gauges over the ocean. **Which land analysis is disputed:**
  - CPC's 2003 workshop paper names "the GPCC gauge-based analyses of Rudolf et al. 1994" ([Xie et al. 2003, ECMWF](https://www.ecmwf.int/sites/default/files/elibrary/2003/14053-techniques-used-create-cmap-and-their-potential-improvements-abstract.pdf)).
  - Chen et al. 2008 say CMAP combines analyses made by "interpolating the CAMS gauge observations" ([Chen et al. 2008](https://doi.org/10.1029/2007JD009132)). CAMS is CPC's own archive, set up in 1984 from GTS and CLIMAT reports; about 6,000 stations report each month.
  - The Climate Data Guide cites Xie et al. 1996 ([CDG](https://climatedataguide.ucar.edu/climate-data/cmap-cpc-merged-analysis-precipitation)).
  - No source says which is used now. **Low** on the current source.
- **Satellites (all, by period):**
  - **GPI** from 3-hourly geostationary IR, "available during 1986".
  - **OPI** from polar-orbiter OLR before 1986.
  - **SSM/I** scattering (Ferraro) and emission (Wilheit) estimates from July 1987.
  - **MSU** (Spencer), emission-based and ocean-only, before that ([CPC CMAP page](https://www.cpc.ncep.noaa.gov/products/global_precip/html/wpage.cmap.html)).
  - No source names the satellites by platform, gives each input's share, or says whether OPI, MSU or SSM/I-type inputs (or successors such as SSMIS) still feed recent months. The v2611 doc still lists the same five estimates. **Moderate.**
- **Reanalysis (enhanced only):** NCEP/NCAR Reanalysis precipitation, given "very little weight unless no other observations are available" ([CDG](https://climatedataguide.ucar.edu/climate-data/cmap-cpc-merged-analysis-precipitation)).
- **Method (all; Xie and Arkin 1997):**
  - Step 1 combines the satellite estimates (and the reanalysis, for enhanced) by maximum likelihood, with weights "inversely proportional to the squares of local random error" ([Xie et al. 2003](https://www.ecmwf.int/sites/default/files/elibrary/2003/14053-techniques-used-create-cmap-and-their-potential-improvements-abstract.pdf)).
  - Step 2 blends this with the gauge analysis (Reynolds 1988): the satellites give the pattern, the gauges the amplitude.
  - Ocean values are adjusted to atoll gauges, in full from 20°N to 20°S and tapering to zero by 40° ([CDG](https://climatedataguide.ucar.edu/climate-data/cmap-cpc-merged-analysis-precipitation)). **High.**
  - The guide warns that "Great care is required in using the data at latitudes poleward of 60 degrees" (all products). CPC's own CMAP page was last modified on 25 September 2002 and still gives the old Camp Springs address ([CPC](https://www.cpc.ncep.noaa.gov/products/global_precip/html/wpage.cmap.html)).
- **Measured vs computed:** the gauge reports are measured. Everything in the files is computed: the gauge analysis, every satellite estimate (retrieved from radiances or OLR), the model precipitation, and the merged fields with their relative-error fields (`error1` and `error2`).
- **Update schedule:** PSL states "Monthly" and "RT Pentad: Every 5 days" ([PSL page, 5 Dec capture](https://psl.noaa.gov/data/gridded/data.cmap.html)). CPC states none; its file dates show roughly monthly releases and a rewrite each pentad. **Moderate.**
- **How CMAP differs:**
  - **GPCP monthly** inter-adjusts the satellite estimates before merging, while CMAP combines them linearly and adds the atoll-gauge ocean adjustment (Smith et al. 2012; read, passage not matched verbatim).
  - **CAMS_OPI** is CPC's streamlined real-time gauge+OPI product, while CMAP and GPCP "use both IR and microwave-based satellite estimates" ([CPC CAMS_OPI](https://www.cpc.ncep.noaa.gov/products/global_precip/html/wpage.cams_opi.html)).
  - **PREC/L** (gauge-only over land) and **CPC Unified** (daily, gauge-only) were not re-checked in this run.

## Organizations

- **CPC (NWS/NCEP):** produces every product. The v2611 announcement is signed by Pingping Xie.
- **PSL (NOAA OAR):** converts the files to netCDF and hosts them (THREDDS, downloads, FTP). It also authors the NOAA ISO metadata that NCEI and data.gov display ([NCEI view](https://data.noaa.gov/metaview/page?xml=NOAA/oar/esrl/psd/iso/xml/CPC_Merged_Analysis_of_Precipitation.xml&view=getDataView&header=none)).
- **NSF NCAR GDEX:** distributes a historical record only (0.0 MB, to June 2006).
- **NCEP:** the parent centre. It ran the CDAS/R1 reanalysis that fed the enhanced fields until March 2026.
- **The satellite-estimate and gauge-analysis makers** are known only through the method's citations: Arkin and Meisner (GPI), Ferraro (SSM/I scattering), Wilheit (emission), Spencer (MSU) and GPCC/DWD (Rudolf). Their current roles are undocumented.
- **Funding, cooperative institutes and contractors:** not named in any CMAP document read. **Low.**

## Criteria

| Finding | RRS-1 (2+ independent copies) | D-2 (storage single point of failure) | DIRS-3 (external feeds) | DIRS-4 (outside processing) |
|---|---|---|---|---|
| Monthly: CPC + PSL both at V2611 | Supports (two NOAA sites, College Park area and Boulder; PSL copies CPC, not independent in origin) | Contradicts | — | — |
| RT pentad: PSL a month behind CPC | Partly supports (only CPC is current) | Supports for the latest month | — | — |
| No archive of record, no current DOI, NCEI holds none | Contradicts (no archive-grade copy) | Supports | — | — |
| GDEX historical only, 0.0 MB | Contradicts (not a third copy) | — | — | — |
| Gauges (GPCC/CAMS), satellite retrievals, reanalysis | — | — | Supports | — |
| R1 stopped Mar 2026; enhanced model input undocumented | — | — | Supports | Supports (depends on NCEP's reanalysis system) |
| Merge run by CPC in-house (no outside processor named) | — | — | — | Contradicts for the merge itself |

PSL's location is from its own page footer (325 Broadway, Boulder). CPC's location (NCWCP, College Park, Maryland) comes from the earlier CPC runs (`2026-12-03_noaa-cpc-resilience`), not from this run's sources. The table judges RRS-1 as worded: a strength.

## Gaps and next steps

- **Enhanced model input after March 2026:** not published. Ask CPC (contact named in the v2611 announcement), or compare `rain1` and `rain2` for April–October 2026.
- **Current gauge source (GPCC vs CAMS):** not published. CPC holds it; the 2009 discontinuity notice may mark the change.
- **KNMI Climate Explorer:** not checked (human verification). **IRI:** needs a sign-in. 2003 pentad paper (scanned PDF).
- **Matching method:** PSL's and CPC's values were not compared. The match rests on version labels, dates and time-step counts.

## Sources

- CPC: [CMAP folder](https://ftp.cpc.ncep.noaa.gov/precip/cmap/), [monthly listing](https://ftp.cpc.ncep.noaa.gov/precip/cmap/monthly/), [v2611 announcement](https://ftp.cpc.ncep.noaa.gov/precip/cmap/monthly/cmap_mon_v2611_announcement), [v2611 doc](https://ftp.cpc.ncep.noaa.gov/precip/cmap/monthly/cmap_mon_v2611.doc), [pentad v1708 announcement](https://ftp.cpc.ncep.noaa.gov/precip/cmap/pentad/cmap_pen_v1708.announcement), [RT pentad listing](https://ftp.cpc.ncep.noaa.gov/precip/cmap/pentad_rt/), [RT .ctl](https://ftp.cpc.ncep.noaa.gov/precip/cmap/pentad_rt/cmap_pen_rt_v0011_out.lnx.ctl), [RT doc](https://ftp.cpc.ncep.noaa.gov/precip/cmap/pentad_rt/cmap_pen_rt_v0011.doc), [CMAP web page](https://www.cpc.ncep.noaa.gov/products/global_precip/html/wpage.cmap.html), [CAMS_OPI page](https://www.cpc.ncep.noaa.gov/products/global_precip/html/wpage.cams_opi.html)
- PSL: [CMAP page](https://psl.noaa.gov/data/gridded/data.cmap.html), [THREDDS catalog](https://psl.noaa.gov/thredds/catalog/Datasets/cmap/catalog.html), [enh monthly attributes](https://psl.noaa.gov/thredds/dodsC/Datasets/cmap/enh/precip.mon.mean.nc.das), [std monthly attributes](https://psl.noaa.gov/thredds/dodsC/Datasets/cmap/std/precip.mon.mean.nc.das), [enh pentad attributes](https://psl.noaa.gov/thredds/dodsC/Datasets/cmap/enh/precip.pentad.mean.nc.das), [RT pentad attributes](https://psl.noaa.gov/thredds/dodsC/Datasets/cmap/rt/precip.pentad.mean.rt.nc.das), [enh downloads](https://downloads.psl.noaa.gov/Datasets/cmap/enh/), [rt downloads](https://downloads.psl.noaa.gov/Datasets/cmap/rt/), [data notices](https://psl.noaa.gov/data/notices/), [R1 notice](https://psl.noaa.gov/news/2026/r1datanotice.html)
- NWS: [SCN 26-12, CDAS to CORe](https://www.weather.gov/media/notification/pdf_2026/scn26-12_Updated_CDAS_COReUpdate_aaa.pdf)
- Catalogs and other hosts: [NOAA upwell ERDDAP search](https://upwell.pfeg.noaa.gov/erddap/search/index.html?searchFor=cmap), [ERDDAP std monthly](https://upwell.pfeg.noaa.gov/erddap/info/noaa_psl_988f_212f_e139/index.html), [ERDDAP enh monthly](https://upwell.pfeg.noaa.gov/erddap/info/noaa_psl_c9a1_581e_1ed1/index.html), [ERDDAP RT pentad](https://upwell.pfeg.noaa.gov/erddap/info/noaa_psl_9ac9_c1ce_6ec5/index.html), [GDEX d728001](https://gdex.ucar.edu/datasets/d728001/), [UCAR DASH entry](https://data.ucar.edu/en/dataset/cpc-merged-analysis-of-precipitation-cmap), [DataCite 10.5065/4QKP-PF57](https://api.datacite.org/dois/10.5065/4QKP-PF57), [NCEI catalog view](https://data.noaa.gov/metaview/page?xml=NOAA/oar/esrl/psd/iso/xml/CPC_Merged_Analysis_of_Precipitation.xml&view=getDataView&header=none), [data.gov](https://catalog.data.gov/dataset/cpc-merged-analysis-of-precipitation), [IRI Data Library](https://iridl.ldeo.columbia.edu/SOURCES/.NOAA/.NCEP/.CPC/.Merged_Analysis/), [Earth Engine precipitation tag](https://developers.google.com/earth-engine/datasets/tags/precipitation), [KNMI Climate Explorer](https://climexp.knmi.nl/selectfield_obs2.cgi?id=someone@somewhere) (not readable)
- Papers and guides: [Xie et al. 2003, ECMWF workshop](https://www.ecmwf.int/sites/default/files/elibrary/2003/14053-techniques-used-create-cmap-and-their-potential-improvements-abstract.pdf), [Chen et al. 2008, JGR](https://doi.org/10.1029/2007JD009132), [NCAR Climate Data Guide: CMAP](https://climatedataguide.ucar.edu/climate-data/cmap-cpc-merged-analysis-precipitation), [Smith et al. 2012](https://shen.sdsu.edu/pdf/smith_jaot_2012.pdf)
