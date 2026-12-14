# Product Data Requirements

## Current Catalog Coverage
- 20 machines in `src/data/pakandishanCatalog.ts` covering Lavash (3), Taftoon (2), Barbari (3), Sangak (1), Sheeters (6), Robotics & Accessories (5).
- 18 of 20 machines have specification tables extracted from `pakandishan.com`; `sesame-sprinkler` and `dough-cutting-system` had 0 spec tables on the original site and require verified engineering specs from Pak Andishan.

## Data Hygiene Rules
1. **Dimension Units:** Original site labels millimeter values as `سانتیمتر` (cm). All dimension tables must be audited by engineering and standardized to `mm` or `cm` accurately.
2. **Missing 4 FAQ Machines:** Conical Rounder, Dough Divider, 40kg Spiral Mixer, and Deck Oven require verified photos, specs, and model codes before addition.
3. **Spare Parts (`فروش قطعات`):** Requires SKU, compatible machine list, part photos, and whether pricing/checkout is online or quote-based.
4. **Multilingual Specs:** Every spec label, value, and highlight array must be translated natively into `fa`, `en`, `ar`, `tr`, `ru` (and `ku` if approved) without language fallbacks.
