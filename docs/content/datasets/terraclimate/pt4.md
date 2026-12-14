**Overall rating: emerging (moderate confidence).** No grant or budget for TerraClimate, the Climatology Lab or its two producers was found cut, and the lab still has 10 people. The access changes are real and already in effect, though:
- **v1.0 is now by request:** v1.0 files on the lab's and NKN's servers moved to an FTP server, and users must email the lab for them. The move was posted in February 2026 and re-dated "November 15, 2026" at the v1.1 release.
- **NKN download pages down:** climate.northwestknowledge.net has been down since about November 2026, with no notice.
- **Cloud copies frozen:** the cloud copies are v1.0 and no longer updated.

The evidence points to version and maintenance changes, not to funding cuts or political pressure. Federal decisions after the December 11, 2026 stopgap are still pending: today is December 5. No source ties TerraClimate to a federal appropriation.

**Verdicts:**

| Statement | Verdict |
|---|---|
| D-1 "program defunded or under threat" | Weakly contradicted for the dataset. Weakly supported for the lab's wider funding: its sister products' funders are cut or listed as past. |
| D-3 "access infrastructure fragile or unfunded" | Supported, and imminent. |
| D-5 "subject to political suppression or alteration" | Contradicted. |
| RRS-4 "no imminent threat to the host's funding" | Supported for RCDS's federal funding, per the NKN A1 run. |
| P-2 "key personnel retirement-eligible" | Contradicted (Part 3's estimate; nothing new found). |
| P-4 "a single person is a point of failure" | Supported. |

## Access (D-3, D-5)

- **The FTP move (v1.0): imminent, but limited.**
  - **What the page says now:** the lab's Updates tab says "Legacy TerraClimate datasets have been migrated to an ftp server. Please contact us for information on access." The entry is dated November 15, 2026 ([Climatology Lab, live page, 5 Dec 2026](https://www.climatologylab.org/terraclimate.html)).
  - **When it first appeared:** the same entry was dated "February 15, 2025" in the 15 Feb 2026 capture. It is absent from the captures of 4 Mar 2025 and 3 Feb 2026 ([Wayback, 15 Feb 2026](https://web.archive.org/web/20260215203609/https://www.climatologylab.org/terraclimate.html); [3 Feb 2026](https://web.archive.org/web/20260203065941/https://www.climatologylab.org/terraclimate.html); [4 Mar 2025](https://web.archive.org/web/20250304220031/https://www.climatologylab.org/terraclimate.html)). So the move was posted between 3 and 15 Feb 2026; "2025" looks like a typo. The entry was also reworded since then: in February it described v1.1 climatologies "from WorldClim", and it now says "from CHELSA". Hegewisch announced v1.1 to the Earth Engine community catalog on 18 Feb 2026 ([GitHub issue 417](https://github.com/samapriya/awesome-gee-community-datasets/issues/417)).
  - **Why:** no reason is given for moving v1.0. The page explains only v1.1 ("simplify the process of annual updates" and JRA-55 "being discontinued") and advises against mixing v1.0 and v1.1.
  - **What changed for users:** v1.0 is no longer openly downloadable from the lab's or NKN's servers. Users must contact "either John Abatzoglou or Katherine Hegewisch". v1.0 is still open in Earth Engine (to 2024-12) and Planetary Computer (to 2021-12).
  - **Stance:** supports D-3 for v1.0 at its host and contradicts D-5. High confidence.
- **climate.northwestknowledge.net (v1.1 download pages): imminent.**
  - On 13 Oct 2026 a working capture offered 1950–2025 files ([Wayback, 13 Oct 2026](https://web.archive.org/web/20261013023101/https://climate.northwestknowledge.net/TERRACLIMATE/index_directDownloads.php)).
  - On 8 Nov 2026 a package maintainer wrote that "The climate.northwestknowledge.net URL is down - maybe permanently?" ([RasterDataSources.jl PR 118](https://github.com/EcoJulia/RasterDataSources.jl/pull/118)).
  - On 5 Dec 2026 the built-in browser could not open the same page (navigation failed).
  - No operator notice or reason was found. The NKN A1 run found the same pattern for data.nkn.uidaho.edu ([uidaho-nkn-threats run](archive.html?id=uidaho-nkn&page=threats)).
  - Supports D-3. Moderate confidence.
- **THREDDS (v1.1): working, with silent breaks.**
  - The catalog answered on 5 Dec 2026, with files modified 15 Nov 2026 ([NKN THREDDS catalog](http://thredds.northwestknowledge.net:8080/thredds/catalog/TERRACLIMATE_ALL/data/catalog.html)).
  - In October 2026 it answered requests for old v1.0 file names with HTTP 200 and an empty body. The package's fix itself says "The Climatology Lab replaced v1.0 with v1.1 in February 2025". That repeats the page's own misdating; the captures put the change in February 2026. That broke an R package without an error until the package migrated ([datazoom.amazonia PR 359](https://github.com/datazoompuc/datazoom.amazonia/pull/359)).
  - In November 2026 a new `climatology/` path served NetCDF-4 even when NetCDF-3 was requested.
  - Weakly supports D-3. Moderate confidence.
- **Cloud copies (v1.0): no removal, but no updates.**
  - **Earth Engine:** `IDAHO_EPSCOR/TERRACLIMATE` was last extended to 2024-12, between 16 Jan and 28 Feb 2025. It shows no deprecation notice, and its catalog file had only category edits through Oct 2026 ([Earth Engine catalog](https://developers.google.com/earth-engine/datasets/catalog/IDAHO_EPSCOR_TERRACLIMATE)).
  - **Planetary Computer:** the collection still ends 2021-12, with no deprecated flag. Its record was re-created 12 Oct 2026 and updated 17 Nov 2026 ([Planetary Computer STAC](https://planetarycomputer.microsoft.com/api/stac/v1/collections/terraclimate)).
  - **Rating and stance:** no current threat of removal. Contradicts D-5 and is neutral on D-3. High confidence.
- **Political pressure or alteration: no current threat found.**
  - No data-rescue list names TerraClimate. The Public Environmental Data Partners (PEDP) list covers federal agency data ([PEDP](https://publicenvirodata.org/)).
  - No source reports pressure on the lab or NKN.
  - Contradicts D-5.

## Funding (D-1, RRS-4)

- **The dataset and the lab: no current threat found.**
  - **NSF:** NSF's API lists 3 awards naming Abatzoglou, all inactive. The one running into 2025–26 (2019762, co-PI) ended on schedule on 30 Sep 2026 ([NSF API](https://api.nsf.gov/services/v1/awards.json?keyword=Abatzoglou&printFields=id,title,startDate,expDate,awardeeName,fundsObligatedAmt,pdPIName,coPDPI,activeAwd)). No NSF award names TerraClimate.
  - **Court list:** NSF's list of terminated UC grants in *Thakur v. Trump* (Dkt 211-5, 15 July 2026) has no row for Abatzoglou, Hegewisch, the lab or TerraClimate ([court filing](https://storage.courtlistener.com/recap/gov.uscourts.cand.450653/gov.uscourts.cand.450653.211.5.pdf)).
  - **Lab news:** the lab reported a new CalFire grant in Summer 2025 ([Climatology Lab](https://www.climatologylab.org/)).
  - **Baseline:** TerraClimate has no dedicated grant (Part 3), so there is nothing to cut.
  - **Stance:** weakly contradicts D-1. Moderate confidence, because the lab's NOAA and USDA awards were not checked in USAspending.
- **The lab's sister products: emerging.**
  - **Programs cut:** NOAA ended the Northwest Climate Resilience Collaborative (NCRC), a Climate Adaptation Partnership centre, on 5 May 2025, along with one unnamed centre ([UW Climate Impacts Group, 2025](https://cig.uw.edu/2025/05/cig-update-termination-of-the-northwest-climate-resilience-collaborative); [NOTUS, 2025](https://www.notus.org/trump-white-house/trump-cut-climate-adaptation-centers-noaa)). NW CASC called its funding "uncertain" in April 2025 ([NW CASC, 2025](https://nwcasc.uw.edu/?p=15935)). Three other Climate Adaptation Science Centers (CASCs), none of them NW or SW, suspended operations on 30 Sep 2025 ([Harvard EELP, 2025](https://eelp.law.harvard.edu/tracker/three-regional-climate-adaptation-science-centers-suspended-operations-following-doi-funding-halt/)).
  - **Climate Toolbox:** by late Nov 2026 the Toolbox, which Hegewisch builds, labels NOAA RISA, CIRC, NIDIS, USDA NIFA and NC/NW CASC as "Previously Funded by:" ([Wayback, 28 Nov 2026](https://web.archive.org/web/20261128040630/https://climatetoolbox.org/); confirmed live on 5 Dec 2026). Hegewisch's undated project page lists her work as funded by CIRC, NIDIS, USDA NIFA and the National Park Service ([Hegewisch, Current Projects](https://sites.ucmerced.edu/khegewisch/projects)).
  - **Against:** CNAP, where Abatzoglou is a NOAA co-PI, was still a NIDIS partner in June 2026 ([drought.gov, 2026](https://www.drought.gov/events/california-nevada-june-2026-drought-climate-outlook-webinar-2026-06-08)).
  - **What it means:** no source ties these cuts to TerraClimate. They bear on what pays Hegewisch's and the lab's time, which TerraClimate depends on. Weakly supports D-1 for the lab, not for the dataset. Moderate confidence.
- **The host (NKN/RCDS): RRS-4 holds for its federal funding.**
  - The NKN A1 run found RCDS's NIH INBRE support renewed to 2030, and the Idaho state cuts (H876) hitting the Library, not RCDS ([uidaho-nkn-threats run](archive.html?id=uidaho-nkn&page=threats)).
  - This run found nothing newer.
  - RRS-4 is supported for RCDS. Its operating budget is unpublished.
- **Parent and federal context: emerging, not tied to the lab.**
  - **UC Merced:** the campus cut core budgets by 5% in FY26 and 7% in FY27, and paused the planned FY28 cut on 25 Sep 2026. It entered FY26 with a $33.2 million structural deficit. UC's one-time bridge funding ended with FY26, but a new agreement (4 Sep 2026) continues payments for FY27–FY32 ([UC Merced Financial Stabilization](https://finance.ucmerced.edu/financialstabilization)).
  - **UC system:** UC had a systemwide hiring freeze that was still in place in Nov 2025 ([UCOP, 2025](https://www.universityofcalifornia.edu/press-room/president-james-b-millikens-opening-remarks-uc-board-regents-november-meeting-delivered)).
  - **Federal stopgap:** the FY2027 continuing resolution (P.L. 119-103) runs through 11 Dec 2026, and nothing after that is decided yet ([CRS R49353, 2026](https://www.everycrsreport.com/reports/R49353.html)).

## Staff (P-2, P-4)

- **The lab: no current threat found.**
  - **Head count:** 10 members in Jan 2025 and 10 in Nov 2026 ([team page, Jan 2025](https://web.archive.org/web/20250114220858/https://www.climatologylab.org/team.html); [Nov 2026](https://web.archive.org/web/20261110204547/https://www.climatologylab.org/team.html)).
  - **Changes:** the only departure was PhD graduate Ken Prewitt (2025). Postdoc Mukesh Kumar joined by Dec 2025.
  - **Still active:** Abatzoglou is quoted in the news through 2026 and lectured at the University of Montana in Sept 2026.
  - **P-4 still supported:** v1.1 is made by two people, and v1.0 access now runs through emailing the same two.
  - **P-2:** no new evidence. Part 3's estimate stands, which contradicts P-2.
- **Hegewisch's employer: unresolved conflict.**
  - Her CV gives UC Merced Assistant Project Scientist since 7/2020 ([CV](https://sites.ucmerced.edu/khegewisch/brief-cv-0)).
  - The University of Idaho's IIDS staff page lists her as RCDS Web Developer, with a uidaho.edu address, in Jan 2025 and May 2026 ([IIDS people](https://www.iids.uidaho.edu/people.php?hpc_staff=1)).
  - Either way, one person sits on both the producer and the host side, which adds to P-4.
- **Host staff: no current threat found.**
  - The IIDS list went from 24 names (Jan 2025) to 23 (May 2026): five left and four joined. The RCDS director and three systems administrators appear in both ([Wayback, Jan 2025](https://web.archive.org/web/20250115220953/https://iids.uidaho.edu/people.php); [May 2026](https://web.archive.org/web/20260518100729/https://www.iids.uidaho.edu/people.php)).
  - The RCDS-only page read in Dec 2026 lists 1 systems administrator ([IIDS people, RCDS](https://www.iids.uidaho.edu/people.php?hpc_staff=1)). The two pages may count staff differently. This run relies on the full list for the trend and leaves the Dec 2026 count open.
  - No reason is given, and no source ties the University of Idaho's cuts to RCDS.
- **Collaborators: no current threat found.**
  - Parks is still listed at the Rocky Mountain Research Station (RMRS) as of Aug 2026 ([USFS profile](https://research.fs.usda.gov/about/people/sean.parks)).
  - The Forest Service's final reorganization closes 23 research facilities, none in Montana, Idaho, Utah or Colorado ([USFS reorganization](https://www.fs.usda.gov/about-agency/reorganization)).
  - The University of Montana laid off 47 people in a Department of Defense language program in Apr 2025. That is context only.
  - Neither Parks nor Dobrowski has had a TerraClimate role since 2018.

## What it could mean for updates and availability

- **v1.1:** updates depend on Abatzoglou and Hegewisch, ERA5 (see Part 5) and NKN's THREDDS.
  - The THREDDS server is the only public v1.1 copy. NKN's other front end has failed without notice.
  - A THREDDS outage, or either person leaving, would stop public v1.1 access or updates.
- **v1.0 is frozen:**
  - On the host it is available only on request.
  - In the cloud it ends at 2024-12 (Earth Engine) or 2021-12 (Planetary Computer), and the lab advises against mixing the versions.
- **Funding:** none of the funding cuts found reaches TerraClimate directly. The loss of the Toolbox funders is the closest signal to watch.

## News, January 2024 – December 2026

No item ties TerraClimate, the lab or its people to cuts, outages or pressure. The one 2024 item was seen only as a search snippet.

| Date | Outlet | Headline | Names |
|---|---|---|---|
| 2024 (per address) | UC Merced, Management of Complex Systems news | [On fire - Profs. Kolden & Abatzoglou et al. publish back-to-back in Science](https://mcs.ucmerced.edu/news/2024/fire-–-profs-kolden-abatzoglou-et-al-publish-back-back-science) (snippet only) | Abatzoglou directly |
| 2025-01-28 | Eos (AGU) | [How Much Did Climate Change Affect the Los Angeles Wildfires?](https://eos.org/articles/how-much-did-climate-change-affect-the-los-angeles-wildfires) | Abatzoglou directly |
| 2025-05-21 | Carbon Brief | [Global wheat yields would be '10%' higher without climate change](https://www.carbonbrief.org/global-wheat-yields-would-be-10-higher-without-climate-change) | TerraClimate directly |
| 2026 (Jan, per snippet) | UC Merced News | [UC Merced Scientists Among Global Elite Shaping AI, Climate and Health](https://www.ucmerced.edu/news/2026/uc-merced-scientists-among-global-elite-shaping-ai-climate-and-health) | Abatzoglou directly; lab as "his lab" |
| 2026-02-22 | AP (via phys.org) | [Study finds warming world increases days when weather is prone to fires around the globe](https://phys.org/news/2026-02-world-days-weather-prone-globe.html) | Abatzoglou and Yin directly |
| 2026-03 (per snippet) | UC Merced News | [UC Merced Climate Experts Explain Why March Heat Wave is Dangerous](https://www.ucmerced.edu/news/2026/uc-merced-climate-experts-explain-why-march-heat-wave-dangerous) | Abatzoglou directly |
| 2026 | UC Merced News | [What is California's Climate Future? Assessment Offers Insights](https://www.ucmerced.edu/news/2026/what-californias-climate-future-assessment-offers-insights) | Abatzoglou directly |
| 2026-05-28 | University of California | [Can AI help predict and manage drought?](https://www.universityofcalifornia.edu/index%2Ephp/news/can-ai-help-predict-and-manage-drought) | Abatzoglou directly |

Parent-only items (context): UC Merced's notices on federal award terminations (March and April 2025), and the IIDS news page, whose newest item is dated 18 Apr 2025.

## Gaps

- **The FTP host and the reason for the move:** not published. Ask Abatzoglou or Hegewisch.
- **When climate.northwestknowledge.net went down, and why:** no notice found. Ask RCDS (University of Idaho).
- **The lab's NOAA and USDA awards in 2025–26:** not checked. USAspending needs POST requests, and the Grant Witness NOAA table did not load.
- **When and why the Climate Toolbox's funding ended:** not stated anywhere found.
- **Funding after 11 Dec 2026:** not decided as of 5 Dec 2026.
- **Hegewisch's employer:** unresolved.
- **The site A2 run:** `*_terraclimate-site-resilience` was never run; the NKN A2 and A1 runs stand in for it.

## Sources

- [Climatology Lab, TerraClimate page (live, 5 Dec 2026)](https://www.climatologylab.org/terraclimate.html)
- [Climatology Lab, TerraClimate page, Wayback 15 Feb 2026](https://web.archive.org/web/20260215203609/https://www.climatologylab.org/terraclimate.html)
- [Climatology Lab, TerraClimate page, Wayback 3 Feb 2026](https://web.archive.org/web/20260203065941/https://www.climatologylab.org/terraclimate.html)
- [Climatology Lab, TerraClimate page, Wayback 4 Mar 2025](https://web.archive.org/web/20250304220031/https://www.climatologylab.org/terraclimate.html)
- [Climatology Lab, home and news](https://www.climatologylab.org/)
- [Climatology Lab, team page, Wayback 14 Jan 2025](https://web.archive.org/web/20250114220858/https://www.climatologylab.org/team.html)
- [Climatology Lab, team page, Wayback 10 Nov 2026](https://web.archive.org/web/20261110204547/https://www.climatologylab.org/team.html)
- [NKN THREDDS, TERRACLIMATE_ALL catalog (live)](http://thredds.northwestknowledge.net:8080/thredds/catalog/TERRACLIMATE_ALL/data/catalog.html)
- [NKN direct downloads, Wayback 13 Oct 2026](https://web.archive.org/web/20261013023101/https://climate.northwestknowledge.net/TERRACLIMATE/index_directDownloads.php)
- [RasterDataSources.jl, PR 118 (Nov 2026)](https://github.com/EcoJulia/RasterDataSources.jl/pull/118)
- [datazoom.amazonia, PR 359 (Oct 2026)](https://github.com/datazoompuc/datazoom.amazonia/pull/359)
- [awesome-gee-community-datasets, issue 417 (Feb 2026)](https://github.com/samapriya/awesome-gee-community-datasets/issues/417)
- [Google Earth Engine catalog, IDAHO_EPSCOR/TERRACLIMATE](https://developers.google.com/earth-engine/datasets/catalog/IDAHO_EPSCOR_TERRACLIMATE)
- [Microsoft Planetary Computer, terraclimate STAC collection](https://planetarycomputer.microsoft.com/api/stac/v1/collections/terraclimate)
- [Public Environmental Data Partners](https://publicenvirodata.org/)
- [NSF Award Search API, keyword Abatzoglou](https://api.nsf.gov/services/v1/awards.json?keyword=Abatzoglou&printFields=id,title,startDate,expDate,awardeeName,fundsObligatedAmt,pdPIName,coPDPI,activeAwd)
- [Thakur v. Trump, Dkt 211-5, Exhibit E (NSF), 2026](https://storage.courtlistener.com/recap/gov.uscourts.cand.450653/gov.uscourts.cand.450653.211.5.pdf)
- [UW Climate Impacts Group, NCRC termination, 2025](https://cig.uw.edu/2025/05/cig-update-termination-of-the-northwest-climate-resilience-collaborative)
- [NOTUS, Trump cuts funding to two centers, 2025](https://www.notus.org/trump-white-house/trump-cut-climate-adaptation-centers-noaa)
- [NW CASC, federal funding uncertainty, 2025](https://nwcasc.uw.edu/?p=15935)
- [Harvard EELP, three CASCs suspended, 2025](https://eelp.law.harvard.edu/tracker/three-regional-climate-adaptation-science-centers-suspended-operations-following-doi-funding-halt/)
- [NOAA NIDIS, California-Nevada drought webinar with CNAP, June 2026](https://www.drought.gov/events/california-nevada-june-2026-drought-climate-outlook-webinar-2026-06-08)
- [Climate Toolbox, Wayback 28 Nov 2026 (footer)](https://web.archive.org/web/20261128040630/https://climatetoolbox.org/)
- [Katherine Hegewisch, Current Projects (undated)](https://sites.ucmerced.edu/khegewisch/projects)
- [Katherine Hegewisch, Brief CV](https://sites.ucmerced.edu/khegewisch/brief-cv-0)
- [University of Idaho IIDS, people (RCDS)](https://www.iids.uidaho.edu/people.php?hpc_staff=1)
- [University of Idaho IIDS, people, Wayback 15 Jan 2025](https://web.archive.org/web/20250115220953/https://iids.uidaho.edu/people.php)
- [University of Idaho IIDS, people, Wayback 18 May 2026](https://web.archive.org/web/20260518100729/https://www.iids.uidaho.edu/people.php)
- [UC Merced, Financial Stabilization](https://finance.ucmerced.edu/financialstabilization)
- [UC Office of the President, Milliken remarks, Nov 2025](https://www.universityofcalifornia.edu/press-room/president-james-b-millikens-opening-remarks-uc-board-regents-november-meeting-delivered)
- [CRS, Overview of Continuing Appropriations for FY2027, R49353 (read via EveryCRSReport)](https://www.everycrsreport.com/reports/R49353.html)
- [USDA Forest Service, Sean A. Parks profile](https://research.fs.usda.gov/about/people/sean.parks)
- [USDA Forest Service, reorganization](https://www.fs.usda.gov/about-agency/reorganization)
- [UC Merced MCS news, 2024 (snippet only)](https://mcs.ucmerced.edu/news/2024/fire-–-profs-kolden-abatzoglou-et-al-publish-back-back-science)
- News: [Eos, 2025](https://eos.org/articles/how-much-did-climate-change-affect-the-los-angeles-wildfires); [Carbon Brief, 2025](https://www.carbonbrief.org/global-wheat-yields-would-be-10-higher-without-climate-change); [AP via phys.org, 2026](https://phys.org/news/2026-02-world-days-weather-prone-globe.html); [UC Merced, 2026 (heat wave)](https://www.ucmerced.edu/news/2026/uc-merced-climate-experts-explain-why-march-heat-wave-dangerous); [UC Merced, 2026 (Highly Cited)](https://www.ucmerced.edu/news/2026/uc-merced-scientists-among-global-elite-shaping-ai-climate-and-health); [UC Merced, 2026 (Climate Assessment)](https://www.ucmerced.edu/news/2026/what-californias-climate-future-assessment-offers-insights); [University of California, 2026 (AI and drought)](https://www.universityofcalifornia.edu/index%2Ephp/news/can-ai-help-predict-and-manage-drought)
