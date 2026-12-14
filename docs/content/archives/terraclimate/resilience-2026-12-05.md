# TerraClimate: how resilient are the Climatology Lab's own data routes (2026)?

**Not very.** Outside Idaho's THREDDS server, the lab runs no public, independent home for TerraClimate's monthly
precipitation files. v1.1 has no copy outside the University of Idaho. Both THREDDS addresses, the Climate Toolbox
and the GitHub repository lead back to Idaho's NKN server. v1.0 sits on an FTP server whose host, operator, contents,
checksums and backup are not published, and you reach it only by emailing Abatzoglou or Hegewisch. No checksums,
certification or tested recovery plan is published for any lab route. **Overall confidence: moderate.** Most findings
come from the lab's own pages and archived captures, and finding nothing published doesn't prove a backup or check
doesn't exist.

## The v1.0 FTP server (v1.0)

- **What the lab publishes:** the [lab's page](https://www.climatologylab.org/terraclimate.html) says only that
  "Legacy TerraClimate data are made available as netCDF files from an ftp server". Users must contact Abatzoglou or
  Hegewisch. It names no host, operator, location (UC Merced, Idaho or elsewhere), file list, checksums or backup.
- **No archived host:** the Wayback Machine has no capture of any
  [ftp.climatologylab.org host](https://web.archive.org/cdx/search/cdx?url=ftp.climatologylab.org&matchType=domain&output=json&limit=50).
  A DuckDuckGo search found nothing beyond the lab's own wording.
- **What it should hold:** before the move
  ([3 Feb 2026 capture](https://web.archive.org/web/20260203065941/https://www.climatologylab.org/terraclimate.html)),
  the public v1.0 set was:
  - individual and aggregated years from 1958;
  - the +2C and +4C futures;
  - climatologies for 1961–1990 and 1981–2010.

  In [June 2020](https://web.archive.org/web/20200607031203/http://www.climatologylab.org/terraclimate.html) the page
  also offered an immutable 1958–2015 copy of about 800 GB. No source says which of these the FTP server holds.
  **Moderate.**
- **Verdicts:** RRS-1 and RRS-2 not supported (nothing published). D-2 and D-3 supported: the only route the lab
  offers depends on an unnamed server and two people's email.

## Copies of v1.1 outside Idaho (v1.1)

- **reacchpna.org's THREDDS is Idaho's server under a second name, not a separate copy.** Both addresses report:
  - the same server name, "Northwest Knowledge Network (NKN) - THREDDS Server";
  - the same version (4.6.11), contact and host institution;
  - the same seven catalogs
    ([reacchpna.org](https://www.reacchpna.org/thredds/serverInfo.html),
    [NKN](http://thredds.northwestknowledge.net:8080/thredds/serverInfo.html)).

  Its v1.1 ppt files, 1950–2024, are all dated 2026-11-14T19:52:44Z
  ([reacchpna.org data catalog](https://www.reacchpna.org/thredds/catalog/TERRACLIMATE_ALL/data/catalog.html)), and
  one of its file rows matches Idaho's listing exactly. DNS was not compared. **High.**
- **The lab's own repository holds code only.** It points users to "the data hosted at the University of Idaho"
  ([GitHub](https://github.com/ClimatologyLab/TerraClimatev1.1)).
- **The Climate Toolbox:**
  - Its maps "are served by the University of Idaho THREDDS server"
    ([Map Services](https://climatetoolbox.org/data/map-services)).
  - Its download tool lists "TerraClimate v1.1 (Experimental)" and names no host for those files
    ([Data Download](https://climatetoolbox.org/tool/Data-Download)).
  - No sign that it stores its own copy.
- **No cloud or repository copy of v1.1:**
  - The official Earth Engine asset still ends at 2024-12, with no v1.1 label
    ([Earth Engine](https://developers.google.com/earth-engine/datasets/catalog/IDAHO_EPSCOR_TERRACLIMATE)).
  - Planetary Computer still ends at 2021-12. Its record was touched on 2026-11-17, but the time range didn't change
    ([STAC](https://planetarycomputer.microsoft.com/api/stac/v1/collections/terraclimate)).
  - On 18 Feb 2026 Hegewisch asked a community Earth Engine catalog to move its files to v1.1
    ([issue 417](https://github.com/samapriya/awesome-gee-community-datasets/issues/417)). The issue is still open
    with no reply.
- **No Zenodo or other deposit:**
  - DataCite returns nothing for 10.5281/zenodo.23961197.
  - Zenodo has no lab deposit: its 7 TerraClimate-titled records are all by third parties
    ([Zenodo](https://zenodo.org/api/records?q=title:TerraClimate&sort=mostrecent&size=20)).
  - The [Harvard Dataverse "TerraClimate" record](https://doi.org/10.7910/DVN/WFX1FJ) (CHORDS, v1.0) holds only two
    files, of 2 bytes and 821 bytes: it is a catalog entry, not a copy.
- **Verdicts:** RRS-1 contradicted for v1.1; D-2 supported (single point of failure). **Moderate:** a private lab copy
  could exist without being published.

v1.0, by contrast, has frozen copies the lab doesn't run: Earth Engine to 2024-12, Planetary Computer to 2021-12, and
third-party [community Earth Engine copies](https://gee-community-catalog.org/projects/terraclim/) of the +2C/+4C
files (last updated 2022-04-27). That partly supports RRS-1 for v1.0 precipitation to 2024, though no fixity
comparison is published.

## Fixity, certification and recovery (both versions)

- **Nothing for TerraClimate:** no checksums, fixity checks or certification were found.
- **UC's IT recovery policy is optional for the lab:** IS-12, as UC Merced posts it, "is optional for principal
  investigators, faculty, researchers, and Units not included in the Location BCP"
  ([IS-12, Wayback](https://web.archive.org/web/20260715073447/https://it.ucmerced.edu/sites/g/files/ufvvjh1126/f/page/documents/ucit_is12_it_recovery_v1.1.pdf)).
- **Campus services:**
  - UC Merced's [research computing page](https://web.archive.org/web/20260513010532/https://it.ucmerced.edu/Research-Computing-Services)
    offers colocation and hourly support for faculty-owned servers, with no backup or recovery terms.
  - [CatDrive](https://web.archive.org/web/20210910081409/https://it.ucmerced.edu/content/storage-catdrive)
    replicates nightly to a separate site, but nothing ties the lab's files to it.
  - The [IS-12 quick reference](https://it.ucmerced.edu/node/7031) names no lab or test date.
- **Verdicts:** RRS-2 and RRS-3 not supported (nothing published). **Moderate.**

## Track record (dates)

- **2020 move to UC Merced (v1.0):** the page kept its address and kept pointing to the same Idaho THREDDS catalogs
  ([June 2020](https://web.archive.org/web/20200607031203/http://www.climatologylab.org/terraclimate.html),
  [Jan 2021](https://web.archive.org/web/20210128141230/http://www.climatologylab.org/terraclimate.html)). The later
  301 captures are http-to-https redirects
  ([Nov 2021](https://web.archive.org/web/20211130214507/https://www.climatologylab.org/terraclimate.html)). No breakage
  was found, but the files never left Idaho, so this didn't test the lab's own storage. RRS-5 weakly supported at most.
  - The page's own update log around the move records routine additions:
    - 1 Apr 2020: 2019 data added.
    - 1 Jul 2020: +2C/+4C files, via THREDDS.
    - 15 Apr 2021: 2020 data "added to Google Earth Engine and the Thredds server".
  - The log records one access problem: on 1 Feb 2021 a netCDF software update could break cloud access, and the page
    gave a workaround.
  - The log has no entry between April 2021 and the November 2026 v1.1 note. None of its entries reports lost files.
- **February 2026 (v1.0):** the FTP wording first appears between the
  [3 Feb](https://web.archive.org/web/20260203065941/https://www.climatologylab.org/terraclimate.html) and
  [15 Feb 2026](https://web.archive.org/web/20260215203609/https://www.climatologylab.org/terraclimate.html) captures.
  It is absent on [22 Jan](https://web.archive.org/web/20260122222203/https://www.climatologylab.org/terraclimate.html).
  - Public v1.0 downloads ended then.
  - A downstream R package reports that v1.0 was swapped for v1.1 on the same host. File names moved from 1958 to 1950
    starts, and missing names now return empty HTTP 200 responses
    ([datazoom.amazonia PR 359](https://github.com/datazoompuc/datazoom.amazonia/pull/359), Oct 2026; read via
    extract, **low**).
  - No loss of files is reported. RRS-5 contradicted for continuity of access, not shown for data loss; D-3
    supported.
- **November 2026 (v1.1):**
  - The page's "November 15, 2026" entry (CHELSA wording) went online between the
    [1 Nov](https://web.archive.org/web/20261101235250/https://www.climatologylab.org/terraclimate.html) and
    [7 Nov](https://web.archive.org/web/20261107205331/https://www.climatologylab.org/terraclimate.html) captures,
    before the date it carries.
  - The ppt files are dated 14 Nov 2026.
  - Scenarios changed from +2C/+4C to +2C/+3C.
  - On 8 Nov another package moved all downloads to THREDDS because climate.northwestknowledge.net was down
    ([RasterDataSources.jl PR 118](https://github.com/EcoJulia/RasterDataSources.jl/pull/118); **low**).
  - Wayback holds no 2024–2026 captures of the THREDDS catalogs, so it can't date when earlier builds were replaced.

## Who runs them

The lab's routes rest on two people. The [team page](https://www.climatologylab.org/team.html) lists Abatzoglou,
Hegewisch and one postdoc. Hegewisch has been listed as an Idaho IIDS/RCDS "Web Developer" since at least
[August 2021](https://web.archive.org/web/20210802064636/https://www.iids.uidaho.edu/people.php), and is
[still listed](https://www.iids.uidaho.edu/people.php?hpc_staff=1). Her
[CV](https://sites.ucmerced.edu/khegewisch/brief-cv-0) puts her at UC Merced from 7/2020. RCDS's systems administrator
is a different person.

So one person is web developer for both the lab's routes and Idaho's sites, but no source shows her running Idaho's
servers. A subagent reported that the Climate Toolbox credits only Hegewisch and Abatzoglou and is "Powered by RCDS
at University of Idaho". That wasn't verified, because its saved text was unusable. D-3 supported. **Moderate.**

## Conflicts

- **Swap date:** one downstream source dates the v1.0→v1.1 swap to February 2025. It follows the page's "February
  15, 2025" entry, which the captures show first appeared in February 2026. I rely on the captures.
- **Resolution (unresolved):** the Climate Toolbox's [overview](https://climatetoolbox.org/data/overview) gives 1/24°
  with 1958–2025, while its [download documentation](https://climatetoolbox.org/tool/Data-Download) gives v1.1 at
  1/30° from 1950. The overview seems to mix the two versions. This isn't material to storage.

## Gaps

- **The FTP server:** host, operator, file inventory, checksums and backup are held only by the lab. The route is an
  email to Abatzoglou or Hegewisch.
- **UC Merced recovery plan:** whether the lab's servers are in UC Merced's Location Business Continuity Plan, and any
  test date. UC Merced IT/CIRT holds this; it would take a direct request.
- **Not checked:** DNS for reacchpna.org against Idaho's hosts (the sandbox refused `dig`), and the Climate Toolbox's
  network requests.

## Sources

**Lab and Climate Toolbox**
- [Climatology Lab, TerraClimate page (live, 2026-12-05)](https://www.climatologylab.org/terraclimate.html)
- Wayback captures of the TerraClimate page:
  [2020-06-07](https://web.archive.org/web/20200607031203/http://www.climatologylab.org/terraclimate.html),
  [2021-01-28](https://web.archive.org/web/20210128141230/http://www.climatologylab.org/terraclimate.html),
  [2021-11-30](https://web.archive.org/web/20211130214507/https://www.climatologylab.org/terraclimate.html),
  [2026-01-22](https://web.archive.org/web/20260122222203/https://www.climatologylab.org/terraclimate.html),
  [2026-02-03](https://web.archive.org/web/20260203065941/https://www.climatologylab.org/terraclimate.html),
  [2026-02-15](https://web.archive.org/web/20260215203609/https://www.climatologylab.org/terraclimate.html),
  [2026-11-01](https://web.archive.org/web/20261101235250/https://www.climatologylab.org/terraclimate.html),
  [2026-11-07](https://web.archive.org/web/20261107205331/https://www.climatologylab.org/terraclimate.html)
- [Wayback CDX, ftp.climatologylab.org](https://web.archive.org/cdx/search/cdx?url=ftp.climatologylab.org&matchType=domain&output=json&limit=50)
- [ClimatologyLab, TerraClimatev1.1 README (GitHub)](https://github.com/ClimatologyLab/TerraClimatev1.1)
- [Climate Toolbox, Map Services](https://climatetoolbox.org/data/map-services)
- [Climate Toolbox, Data Download](https://climatetoolbox.org/tool/Data-Download)
- [Climate Toolbox, Data Overview](https://climatetoolbox.org/data/overview)
- [Climatology Lab, team page](https://www.climatologylab.org/team.html)
- [Hegewisch, Brief CV](https://sites.ucmerced.edu/khegewisch/brief-cv-0)

**Idaho servers**
- [NKN THREDDS on www.reacchpna.org, server info](https://www.reacchpna.org/thredds/serverInfo.html)
- [NKN THREDDS on www.reacchpna.org, root catalog](https://www.reacchpna.org/thredds/catalog.html)
- [NKN THREDDS on www.reacchpna.org, TERRACLIMATE_ALL data catalog](https://www.reacchpna.org/thredds/catalog/TERRACLIMATE_ALL/data/catalog.html)
- [NKN THREDDS, server info](http://thredds.northwestknowledge.net:8080/thredds/serverInfo.html)
- [NKN THREDDS, root catalog](http://thredds.northwestknowledge.net:8080/thredds/catalog.html)
- [U Idaho IIDS, people page (live)](https://www.iids.uidaho.edu/people.php?hpc_staff=1)
- [U Idaho IIDS, people page (Wayback, 2021-08-02)](https://web.archive.org/web/20210802064636/https://www.iids.uidaho.edu/people.php)

**Cloud and repositories**
- [Google Earth Engine, IDAHO_EPSCOR/TERRACLIMATE](https://developers.google.com/earth-engine/datasets/catalog/IDAHO_EPSCOR_TERRACLIMATE)
- [Microsoft Planetary Computer, STAC collection terraclimate](https://planetarycomputer.microsoft.com/api/stac/v1/collections/terraclimate)
- [awesome-gee-community-catalog, TerraClimate +2C/+4C](https://gee-community-catalog.org/projects/terraclim/)
- [awesome-gee-community-datasets, issue 417 (Hegewisch, 18 Feb 2026)](https://github.com/samapriya/awesome-gee-community-datasets/issues/417)
- [Zenodo API, title:TerraClimate](https://zenodo.org/api/records?q=title:TerraClimate&sort=mostrecent&size=20)
- [Harvard Dataverse (CHORDS), TerraClimate, doi:10.7910/DVN/WFX1FJ](https://doi.org/10.7910/DVN/WFX1FJ)

**UC Merced IT**
- [UC IS-12 IT Recovery, as posted by UC Merced (Wayback)](https://web.archive.org/web/20260715073447/https://it.ucmerced.edu/sites/g/files/ufvvjh1126/f/page/documents/ucit_is12_it_recovery_v1.1.pdf)
- [UC Merced OIT, Research Computing Services (Wayback)](https://web.archive.org/web/20260513010532/https://it.ucmerced.edu/Research-Computing-Services)
- [UC Merced OIT, CatDrive (Wayback, 2021)](https://web.archive.org/web/20210910081409/https://it.ucmerced.edu/content/storage-catdrive)
- [UC Merced OIT, IT Policy Quick Reference Guide](https://it.ucmerced.edu/node/7031)

**Downstream**
- [datazoompuc, datazoom.amazonia PR 359](https://github.com/datazoompuc/datazoom.amazonia/pull/359)
- [EcoJulia, RasterDataSources.jl PR 118](https://github.com/EcoJulia/RasterDataSources.jl/pull/118)
