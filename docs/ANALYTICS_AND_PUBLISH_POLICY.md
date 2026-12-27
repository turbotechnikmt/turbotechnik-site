# Publish-live policy + hidden admin analytics

Owner policy (2026-12-27): after Dot quality report, publish website fixes regardless; implement Dot comments live iteratively. Low traffic. Safeguards: exact SHA, backup/rollback commit, smoke test desktop/mobile + links, no broken checkout/contact paths, revert immediately on critical defect.

Existing analytics: code search found none in turbotechnik-site or ips-egy-site (analytics/gtag/plausible/cloudflare/umami/matomo: 0).

Recommendation: Cloudflare Web Analytics first — free, cookieless, no fingerprint/IP storage, hidden admin dashboard, visits/pageviews/country/referrer/device. Limits: country not city, 6 months, no UTM/custom events. Upgrade to Plausible Growth (~$14/mo, up to 3 sites) if city/region + campaigns needed; cookieless EU. Umami free cloud/self-host is alternative but adds account/server maintenance. GA4 not recommended: cookies/consent complexity.

Implementation once Mohamed creates Cloudflare account/site token: add beacon snippet to all HTML pages both domains, verify no visible counter, no cookies, dashboard access admin-only, privacy note update, test visit from UAE + report template: visitors, pageviews, countries, top pages, referrers, devices; weekly/monthly on request.
