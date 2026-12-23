# TurboTechnik — Website

Website project for **TurboTechnik**, served with GitHub Pages.

- **Live site:** https://turbotechnikmt.com
- **Custom domain:** set by the `CNAME` file (`turbotechnikmt.com`)
- **Branch:** `main`

## Related projects

| Project | Repository | Live site |
|---|---|---|
| Website | `turbotechnik-site` (this repo) | https://turbotechnikmt.com |
| TurboTechnik profile | `turbotechnik-profile` (private) | — |
| IPS Group profile | `ips-egy-profile` (private) | — |
| Smart Cloud profile | `smart-cloud-profile` (private) | — |

Profile versions and Canva links are tracked in the private profile repositories. Never put Canva edit links in this public repository.

## Structure (published files — do not move or rename)

```text
turbotechnik-site/
├── README.md
├── CNAME                                              # Custom domain
├── index.html                                         # Home page
├── turbotechnik.html                                  # TurboTechnik page
├── smartcloud.html                                    # Smart Cloud page
├── careers-endpoint.js / i18n.js / nav.js
├── design-system.css / earth-hero.webp
├── TurboTechnik_Company_Profile_Creative_Compressed.pdf
├── Group_Company_Profile_Final.pdf
└── F58E386F-B502-4631-8226-365C7F84BCD4-Smart Cloud Profile.pdf
```

This repository currently also hosts the Smart Cloud page and the group companies' published profile PDFs. They stay here until their own website projects are launched and every link has been updated.

## Editing and deploying

1. Edit files on the `main` branch.
2. Commit — GitHub Pages redeploys automatically.
3. Check https://turbotechnikmt.com after deploying.

## Do not break the live site

- Do not rename this repository or the `main` branch.
- Do not delete or change `CNAME` or the Pages settings (**Settings → Pages**) unless the domain is intentionally changing.
- Do not move, rename, or delete published files (pages, scripts, PDFs) without updating every link that points to them in the same change.

## Scalable company structure

| Company | Website project | Profile project (private) | Live site |
|---|---|---|---|
| TurboTechnik | `turbotechnik-site` | `turbotechnik-profile` | https://turbotechnikmt.com |
| IPS Group (IPS-EGY) | `ips-egy-site` | `ips-egy-profile` | https://ips-egy.com |
| Smart Cloud | `smart-cloud-site` | `smart-cloud-profile` | _To launch (page currently in `turbotechnik-site`)_ |

To add a company: create `<company>-site` and `<company>-profile` (private), copy this README structure, and add a row to the table in every README.
