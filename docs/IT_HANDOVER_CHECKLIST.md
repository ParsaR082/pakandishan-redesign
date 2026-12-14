# IT & Management Handover Checklist

## A. Management & Content Confirmations (Required Before Final Copy Freeze)
- [ ] Confirm accurate employee count (`150+` vs `2,000+`).
- [ ] Confirm accurate loyal customer count (`5,000+` vs `800+`).
- [ ] Confirm active factory address (Industrial Park No. 2 vs No. 3, 35 km Salmas Rd).
- [ ] Confirm official warranty duration (`24 months` vs `12–24 months`).
- [ ] Confirm dimension units on all 18 spec tables (`mm` vs `cm`) and provide specs for `sesame-sprinkler` and `dough-cutting-system`.
- [ ] Confirm whether the 4 FAQ-only machines (Conical Rounder, Dough Divider, 40kg Spiral Mixer, Deck Oven) should be added.
- [ ] Decide on Kurdish (`ku`), Used Machinery, Spare Parts / WooCommerce, and Careers scope.
- [ ] Provide verified provincial representative names, cities, and phone numbers.
- [ ] Provide WordPress XML/REST export (or admin access) for the remaining 80+ Persian blog posts & 14+ event posts.

## B. IT & Infrastructure Provisioning (Required Before Phase 7 & 8)
- [ ] Provision managed PostgreSQL database (`DATABASE_URL`) for staging and production.
- [ ] Provision private object storage (S3 / Vercel Blob) for CV uploads and media assets.
- [ ] Configure `noreply@pakandishan.com` SPF/DKIM and provide SMTP / Resend / SMS gateway credentials.
- [ ] Confirm CRM webhook/API requirements (if any).
- [ ] Grant Google Search Console & Analytics access for `pakandishan.com`.

## C. Pre-Cutover Deployment Gate (Do NOT Switch DNS Until All Checked)
- [ ] Activate `301` redirect rules from `docs/URL_REDIRECT_MAP.csv` in `vercel.json` (deduplicated).
- [ ] Verify end-to-end form submission persistence, email/SMS alerts, and CV upload on staging.
- [ ] Run DB backup & restore drill.
- [ ] Obtain explicit written GO approval from Pak Andishan management.
