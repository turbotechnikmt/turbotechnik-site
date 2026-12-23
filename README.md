# TurboTechnik — Website

Website project for **TurboTechnik**, served with GitHub Pages.

- **Live site:** https://turbotechnikmt.com
- **Custom domain:** set by the `CNAME` file (`turbotechnikmt.com`)
- **Branch:** `main`

## Related projects

| Project | Repository | Live site |
|---|---|---|
| Website | `turbotechnik-site` (this repo) | https://turbotechnikmt.com |
| Company profile | `turbotechnik-profile` (private) | — |

Profile versions and Canva links are tracked in the private `turbotechnik-profile` repository. Never put Canva edit links in this public repository.

## Structure

```text
turbotechnik-site/
├── README.md                      # This file
├── index.html                     # Home page
├── CNAME                          # Custom domain — do not delete
├── logo.png / images / assets     # Site images and assets
├── TurboTechnik-Profile.pdf       # Published profile PDF
├── TurboTechnik-Profile-EN.pdf    # Published profile PDF (English)
└── TurboTechnik-Profile-AR.pdf    # Published profile PDF (Arabic)
```

## Editing and deploying

1. Edit files on the `main` branch.
2. Commit the change — GitHub Pages redeploys automatically.
3. Check https://turbotechnikmt.com after deploying.

## Do not break the live site

- Do not rename this repository or the `main` branch.
- Do not delete or change `CNAME` or the Pages settings (**Settings → Pages**) unless the domain is intentionally changing.
- Do not move, rename, or delete published files (including the profile PDFs above) without updating every website link that points to them in the same change.

## Scalable company structure

Every company has one website project and one private profile project:

| Company | Website project | Profile project (private) | Live site |
|---|---|---|---|
| TurboTechnik | `turbotechnik-site` | `turbotechnik-profile` | https://turbotechnikmt.com |
| IPS Group (IPS-EGY) | `ips-egy-site` | `ips-egy-profile` | https://ips-egy.com |
| Smart Cloud | `smart-cloud-site` | `smart-cloud-profile` | _To launch_ |

To add a company: create `<company>-site` and `<company>-profile` (private), copy this README structure, and add a row to the table in every README.
