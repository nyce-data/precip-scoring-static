# How resilient is the University of Idaho's NKN as a home for TerraClimate?

**Not very resilient on the published record (moderate confidence).** "NKN" is now the University of Idaho's Research Computing and Data Services (RCDS), a small campus-wide service. RCDS does keep backup storage at Idaho National Laboratory (INL), 830 TB in 2025. But it publishes no checksum checks, certification, or tested recovery plan. Its THREDDS server runs software that lost support in 2022. And TerraClimate v1.1, which replaced every file on that server on 14–15 Nov 2026, has no copy outside the University that we could find.

## What NKN is now

- **NKN is a shared university service, not a Climatology Lab site, but its repository job has moved.**
  - NKN was renamed RCDS in July 2021 and sits under IIDS ([DataCite client nkn.nkn](https://api.datacite.org/clients/nkn.nkn)).
  - Its DKAN repository held 413 datasets from UI researchers, and prefix 10.7923 holds 154 DOIs ([DataCite](https://api.datacite.org/dois?prefix=10.7923&page[size]=100)).
  - In 2024–25 the Library made VERSO "the preferred data repository for the U of I". All 413 datasets got VERSO records and all but the largest moved in ([UI Library KPI report 2024–25](https://uidaholib.github.io/kpis/assets/pdf24_25/research-impact.pdf)).
  - VERSO hosts files up to 20 GB; larger data stay with RCDS ([UI Library deposit guide](https://www.lib.uidaho.edu/services/data/data-management/guide/deposit/)).
  - The old repository site data.nkn.uidaho.edu refused connections on 3 Dec 2026, from the sandbox and from your own browser. Its last saved capture is 6 Mar 2026 ([Wayback CDX](https://web.archive.org/cdx/search/cdx?url=data.nkn.uidaho.edu/&from=2023&to=2026)).
- **The THREDDS server is shared.** Its top catalog on 30 Nov 2026 listed USGS NW CSC, CBI, REACCH PNA, CIRC, CIRES-NCCASC, MACA and "TERRACLIMATE v1.1" collections ([THREDDS catalog, Wayback](https://thredds.northwestknowledge.net/thredds/catalog.html)). *Moderate.*
- **No retention commitment** appears on any page read: the [re3data entry r3d100011587](https://www.re3data.org/api/v1/repository/r3d100011587), [VERSO policies](https://www.lib.uidaho.edu/verso/policies.html) or [IIDS's NKN page](https://www.iids.uidaho.edu/nkn.php).

## TerraClimate versions: where each is held

| Version | At UI (NKN/RCDS) | Outside UI | Checked against UI files? |
|---|---|---|---|
| v1.1 (ERA5 + CHELSA/WorldClim, 1950–2025) | THREDDS TERRACLIMATE_ALL: 1,064 files (14 variables × 1950–2025), all last modified 2026-11-14/15 | none found | n/a |
| v1.0 series (1958–2024) | "migrated to an ftp server"; access by contacting the authors | Earth Engine 1958-01 to 2024-12 (no version stated); Planetary Computer 1958-01 to 2021-12 (Zarr, Azure West Europe); Climate Engine reads Earth Engine | not stated anywhere |
| DOI 10.7923/G43J3B0R (1958–2015, 2017) | DOI now resolves to a VERSO record holding only `metadata.xml`, with links back to NKN | none found | n/a |

Sources by row:
- **v1.1:** [tds-proxy catalog](https://tds-proxy.nkn.uidaho.edu/thredds/catalog/TERRACLIMATE_ALL/data/catalog.html) (counted with `work/code/count_catalog.py`).
- **v1.0:** [Climatology Lab](https://www.climatologylab.org/terraclimate.html); [Earth Engine catalog](https://developers.google.com/earth-engine/datasets/catalog/IDAHO_EPSCOR_TERRACLIMATE) and [Planetary Computer STAC](https://planetarycomputer.microsoft.com/api/stac/v1/collections/terraclimate), both via WebFetch extracts; [Climate Engine](https://climateengine.org/datasets/climatehydrology/terraclimate_monthly_4000/).
- **DOI:** [DataCite record](https://api.datacite.org/dois/10.7923/G43J3B0R); [VERSO record](https://verso.uidaho.edu/esploro/outputs/dataset/Monthly-climate-and-climatic-water-balance/996774848401851?institution=01ALLIANCE_UID).

Other places that hold no TerraClimate copy:
- GDEX's full public list has none ([GDEX](https://gdex.ucar.edu/datasets/?q=terraclimate)).
- Zenodo holds only derived products ([Zenodo](https://zenodo.org/api/records?q=title:TerraClimate&size=25)).
- The [community Earth Engine catalog](https://gee-community-catalog.org/projects/terraclim/) holds only the +2 °C/+4 °C scenarios.
- A [World Bank page](https://bennyistanto.github.io/gost-climate/data/terraclimate.html) names an internal copy (1958–2020), which is not public.

The producer warns against mixing v1.0 with v1.1. So the Earth Engine and Planetary Computer copies are not copies of what NKN now serves. *Moderate:* the absence of other copies rests on searches, not a registry.

**About the "November 2026 FTP move":**
- The legacy-to-FTP note is absent from the 3 Feb 2026 capture. It is present on 4 Mar 2026, dated "February 15, 2025", likely a typo for 2026, since the same page's v1.1 tab says "Updated 15 February 2026" ([Wayback, Climatology Lab](https://web.archive.org/web/20260304125822/https://www.climatologylab.org/terraclimate.html)). The live page now dates it 15 Nov 2026.
- The THREDDS files were rewritten as v1.1 on 14–15 Nov 2026.
- Whose FTP server holds v1.0 is not stated. No page says all v1.0 files reached it.
- The old download page's last saved copy (13 Oct 2026) lists yearly files for 1950–2025 ([Wayback](https://web.archive.org/web/20261013023101/https://climate.northwestknowledge.net/TERRACLIMATE/index_directDownloads.php)).

## Systems, team and integrity

- **Storage and backup (Feb 2025):**
  - RCDS runs three data centers: McClure and the UI Library in Moscow, and INL's C3 in Idaho Falls.
  - Backup storage is "2.3PB realized on UI main campus, 830 TB at INL". User data are backed up offsite with ZFS snapshots, and the hosting system is "backed up to the INL C3".
  - A "legacy" NetApp FAS 2554 at C3 serves "off-site backup and Disaster Recovery (DR)" ([RCDS facilities 2025](https://www.iids.uidaho.edu/docs/RCDS-Facilities-Resources-2025.pdf)).
  - The c. 2020 NKN sheet described "two identical cyberinfrastructure deployments" replicating between Moscow and INL ([NKN facilities, Wayback](https://researchcomputing.uidaho.edu/wp-content/uploads/2020/04/NKNfacilities-CURRENT.pdf)).
  - NSF 1341040 (2013–15, $447,969 obligated) paid for the INL link "for replication/mirroring of NKN data" ([NSF](https://api.nsf.gov/services/v1/awards/1341040.json)).
  - Neither sheet says which collections are covered. INL's copy is run by the same team, and nothing says copies are compared.
- **Hardware and software age:**
  - The FAS 2554 is past end of service life (31 Jan 2023) by a third-party tracker's date ([Park Place, snippet only](https://www.parkplacetechnologies.com/eosl/netapp/fas-2554/)). *Low.*
  - THREDDS reports "Version 4.6.11 - 2017-12-04". Unidata ended 4.6.x support, "including security upgrades", on 31 Aug 2022 ([Unidata](https://www.unidata.ucar.edu/blogs/news/entry/eol-for-tds-4-6)). *High.*
- **Funding:** RCDS infrastructure came from a mix of grants: "NIH, NSF, USDA, DOE, and the M.J. Murdock Charitable Trust" ([RCDS facilities 2025](https://www.iids.uidaho.edu/docs/RCDS-Facilities-Resources-2025.pdf)). No standing budget line is published. Funding from 2025 on is left to the threats runs.
- **Team:**
  - IIDS lists 7 RCDS people, with one systems administrator ([IIDS people](https://www.iids.uidaho.edu/people.php?hpc_staff=1)).
  - Katherine Hegewisch, a TerraClimate author and one of the two contacts for the legacy FTP files, is one of two web developers.
  - In July 2019 NKN listed a director and 4 staff ([NKN staff, Wayback](https://www.northwestknowledge.net/about/staff-advisors)).
  - So TerraClimate's access rests on a handful of people, with Hegewisch at its centre. *Moderate.*
- **Integrity and recovery:** no checksum or fixity checks, certification or DR test is published. The [re3data entry r3d100011587](https://www.re3data.org/repository/r3d100011587) (created 2015-05-08, last updated 2023-01-12, now named "Research Computing and Data Services", "265 results") lists only a "Terms of Service" policy and no certificate. Searches found no CoreTrustSeal record and no RCDS DR plan.
  - **VERSO's own backups:** VERSO (not RCDS) is "backed up routinely with the Idaho National Laboratory" ([UI Library](https://www.lib.uidaho.edu/services/data/data-management/guide/deposit/)).
- **Track record:**
  - THREDDS moved from http port 80 (2018–2020 captures) to https (2024 on).
  - data.nkn.uidaho.edu had a single 500 capture (18 Nov 2025) among 200s, and is now unreachable.
  - No outage notice or data-loss report was found ([Wayback CDX, THREDDS](https://web.archive.org/cdx/search/cdx?url=thredds.northwestknowledge.net/thredds/catalog.html&output=json&collapse=timestamp:6)). *Moderate:* sparse captures.
- **Code:** v1.1's code is public, CC BY 4.0, "not been tested", and points only to "data hosted at the University of Idaho" ([GitHub](https://github.com/ClimatologyLab/TerraClimatev1.1)).

## Verdicts

| Statement | Verdict | Why |
|---|---|---|
| RRS-1 (2+ independent sites, verified copies) | **Contradicted for v1.1; partly for v1.0, unverified** | v1.1 is only at UI. RCDS's INL backup is a second site under the same operator, with no stated coverage or checks. v1.0 is at Earth Engine and Planetary Computer, unverified. |
| RRS-2 (checksums quarterly or more) | **Contradicted as published** | Nothing published |
| RRS-3 (DR plan tested within 2 years) | **Not supported** | DR is named as a hardware purpose; no plan or test is published |
| RRS-5 (survived major disruption, no loss) | **Not supported (no evidence either way)** | Repository retired to VERSO and v1.0→v1.1 rewrite in Nov 2026; completeness of the moves is not documented |
| D-2 (end-of-life storage or single point of failure) | **Supported (moderate)** | Single serving site for v1.1; DR NetApp past third-party EOSL (low) |
| D-3 (fragile or unfunded access) | **Partly supported** | Unsupported TDS 4.6.11, small team, v1.0 behind an email request, retired repository site; grant-built hardware |

**For the A1 decision:** NKN/RCDS is a shared university service, not a Climatology Lab site. That meets the query file's condition for running the A1, but the A1 should be aimed at RCDS and VERSO, not "NKN".

## Gaps

- **Nothing published on these:** whether all v1.0 files reached the FTP server, whose server it is, and whether old v1.0 links still resolve. Only the Climatology Lab (Abatzoglou, Hegewisch) can say.
- **Unknown:** which RCDS collections the INL backups cover, and how often. RCDS holds this. A request to RCDS (sheneman@uidaho.edu) is the route.
- **Earth Engine:** version and storage region are not stated on its catalog page. Its STAC JSON host is refused by the sandbox.
- **Live NKN pages:** climate.northwestknowledge.net and data.nkn.uidaho.edu wouldn't open from the sandbox or the browser. NKN pages were read via Wayback and a .edu THREDDS proxy.

## Sources

- **University of Idaho (RCDS/NKN, Library):**
  - [RCDS Facilities and Other Resources, Feb 2025](https://www.iids.uidaho.edu/docs/RCDS-Facilities-Resources-2025.pdf)
  - [NKN facilities, c. 2020 (Wayback 2024)](https://researchcomputing.uidaho.edu/wp-content/uploads/2020/04/NKNfacilities-CURRENT.pdf)
  - [IIDS People](https://www.iids.uidaho.edu/people.php?hpc_staff=1)
  - [NKN staff, 2019 (Wayback)](https://www.northwestknowledge.net/about/staff-advisors)
  - [IIDS NKN page](https://www.iids.uidaho.edu/nkn.php)
  - [UI Library KPI report 2024–25](https://uidaholib.github.io/kpis/assets/pdf24_25/research-impact.pdf)
  - [UI Library deposit guide](https://www.lib.uidaho.edu/services/data/data-management/guide/deposit/)
  - [VERSO policies](https://www.lib.uidaho.edu/verso/policies.html)
  - [VERSO record for 10.7923/G43J3B0R](https://verso.uidaho.edu/esploro/outputs/dataset/Monthly-climate-and-climatic-water-balance/996774848401851?institution=01ALLIANCE_UID)
  - [THREDDS TERRACLIMATE_ALL catalog](https://tds-proxy.nkn.uidaho.edu/thredds/catalog/TERRACLIMATE_ALL/data/catalog.html)
  - [THREDDS top catalog (Wayback 2026-11-30)](https://thredds.northwestknowledge.net/thredds/catalog.html)
  - [Direct downloads page (Wayback 2026-10-13)](https://web.archive.org/web/20261013023101/https://climate.northwestknowledge.net/TERRACLIMATE/index_directDownloads.php)
- **Registries and funders:**
  - [DataCite DOI 10.7923/G43J3B0R](https://api.datacite.org/dois/10.7923/G43J3B0R)
  - [DataCite client nkn.nkn](https://api.datacite.org/clients/nkn.nkn)
  - [DataCite prefix 10.7923](https://api.datacite.org/dois?prefix=10.7923&page[size]=100)
  - [re3data r3d100011587](https://www.re3data.org/api/v1/repository/r3d100011587)
  - [NSF award 1341040](https://api.nsf.gov/services/v1/awards/1341040.json)
  - [Wayback CDX: data.nkn.uidaho.edu](https://web.archive.org/cdx/search/cdx?url=data.nkn.uidaho.edu/&from=2023&to=2026)
  - [Wayback CDX: THREDDS](https://web.archive.org/cdx/search/cdx?url=thredds.northwestknowledge.net/thredds/catalog.html&output=json&collapse=timestamp:6)
- **Producer and copies:**
  - [Climatology Lab, TerraClimate](https://www.climatologylab.org/terraclimate.html)
  - [Climatology Lab (Wayback 2026-03-04)](https://web.archive.org/web/20260304125822/https://www.climatologylab.org/terraclimate.html)
  - [TerraClimate v1.1 code (GitHub)](https://github.com/ClimatologyLab/TerraClimatev1.1)
  - [Earth Engine catalog](https://developers.google.com/earth-engine/datasets/catalog/IDAHO_EPSCOR_TERRACLIMATE)
  - [Planetary Computer STAC](https://planetarycomputer.microsoft.com/api/stac/v1/collections/terraclimate)
  - [Climate Engine](https://climateengine.org/datasets/climatehydrology/terraclimate_monthly_4000/)
  - [GDEX search](https://gdex.ucar.edu/datasets/?q=terraclimate)
  - [Zenodo search](https://zenodo.org/api/records?q=title:TerraClimate&size=25)
  - [gee-community-catalog](https://gee-community-catalog.org/projects/terraclim/)
  - [World Bank GOST page](https://bennyistanto.github.io/gost-climate/data/terraclimate.html)
- **Software and hardware:**
  - [Unidata, EOL for TDS 4.6.x, 2022](https://www.unidata.ucar.edu/blogs/news/entry/eol-for-tds-4-6)
  - [Park Place, NetApp FAS 2554 EOSL (snippet only)](https://www.parkplacetechnologies.com/eosl/netapp/fas-2554/)
