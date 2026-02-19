# CryoFlux — Photo Placeholder Guide

This document maps every photo placeholder in the site to its intended image, recommended specs, and pre-written alt text ready for accessibility and SEO.

---

## Homepage (`/`)

### 1. Hero Image
- **Location:** Hero section, right column (desktop)
- **Dimensions:** 800×600px minimum · 4:3 ratio · WebP
- **Recommended shot:** Professional photo of industrial-grade refrigerant cylinders (R-410A, R-32) neatly arranged in a certified warehouse — clean, modern, well-lit. Cylinders should have visible labels.
- **Alt text:** `Industrial-grade refrigerant cylinders stacked in a certified CryoFlux warehouse facility`

### 2. Problem Section Image
- **Location:** "Inconsistent supply costs you more..." section
- **Dimensions:** 800×600px · 4:3 ratio · WebP
- **Recommended shot:** HVAC technician on a commercial rooftop servicing a split-system unit, with visible tools and equipment.
- **Alt text:** `HVAC technician checking refrigerant levels on a commercial rooftop air conditioning system`

### 3. Industries Section Image
- **Location:** "Purpose-built supply for every refrigeration industry" section
- **Dimensions:** 600×600px · 1:1 ratio · WebP
- **Recommended shot:** Split/collage image showing 4 industry scenes: HVAC rooftop, refrigerated truck, supermarket display cases, industrial plant. Or a single strong image of a large commercial refrigeration installation.
- **Alt text:** `Refrigerant gas applications — commercial HVAC units, refrigerated transport trucks, supermarket display cases, industrial refrigeration systems`

---

## Products Page (`/products`)

### Per-Product Images (8 cards)
Each product card has a 16:9 placeholder. Recommended: clean product shots of the actual cylinder/drum with visible code label.

| Code | Alt Text |
|------|----------|
| R-410A | `R-410A refrigerant cylinders — wholesale supply for residential and commercial HVAC systems` |
| R-22 | `R-22 Freon refrigerant — reclaimed supply for legacy HVAC and refrigeration equipment` |
| R-134a | `R-134a refrigerant — automotive air conditioning and transport refrigeration supply` |
| R-32 | `R-32 low-GWP refrigerant for residential and commercial air conditioning systems` |
| R-404A | `R-404A refrigerant — commercial refrigeration supply for supermarkets and food service` |
| R-507A | `R-507A refrigerant — industrial blast freezing and low-temperature cold storage supply` |
| R-407C | `R-407C refrigerant — R-22 retrofit solution for commercial air conditioning and chillers` |
| R-448A | `R-448A HFO refrigerant — lower GWP alternative to R-404A for supermarket refrigeration` |

**Image specs:** 480×270px minimum · 16:9 · WebP · max 80KB

---

## Industries Page (`/industries`)

6 industry section images, alternating left/right layout. All 4:3 ratio.

| Industry | Recommended Shot | Alt Text |
|----------|-----------------|----------|
| Commercial HVAC | Rooftop HVAC units on a commercial building, or HVAC technician at work | `Commercial HVAC rooftop units on a commercial building — refrigerant supply for contractors and distributors` |
| Industrial Refrigeration | Large industrial compressor room or ammonia plant | `Industrial refrigeration plant with large compressor units — bulk refrigerant gas supply for industrial operations` |
| Cold Chain & Logistics | Refrigerated trucks at a distribution depot | `Refrigerated transport trucks at a logistics depot — cold chain refrigerant supply for fleet operators` |
| Supermarket & Retail | Supermarket aisle with multi-deck display refrigeration cases | `Supermarket refrigeration display cases and walk-in cooler systems — commercial refrigerant supply` |
| Automotive | Garage workshop with A/C service equipment | `Automotive air conditioning service — R-134a and R-1234yf refrigerant supply for garages and fleet workshops` |
| Food Processing | Food processing plant with blast freezers | `Food processing facility with blast freezing equipment — food-grade refrigerant supply` |

**Image specs:** 800×600px · 4:3 · WebP

---

## About Page (`/about`)

### Team Photo
- **Location:** "Built by operators, for operators" section
- **Recommended:** Real team photo in warehouse or office — ideally 3–5 people, professional but approachable
- **Alt text:** `CryoFlux supply team in certified refrigerant warehouse facility`

### Facility Photos (3 images)
| Location | Alt Text |
|----------|----------|
| Main Warehouse | `CryoFlux certified refrigerant storage warehouse with cylinder racking systems` |
| Quality Testing Lab | `CryoFlux on-site refrigerant purity testing laboratory — AHRI 700 compliant analysis equipment` |
| Dispatch & Logistics | `CryoFlux dispatch facility — cylinder palletizing and hazmat documentation processing` |

**All:** 640×480px · 4:3 · WebP

---

## Contact Page (`/contact`)

### Office Map Images (2)
| Office | Alt Text |
|--------|----------|
| USA — Atlanta | `CryoFlux USA office location map — Atlanta, Georgia` |
| Europe — Rotterdam | `CryoFlux European office location map — Rotterdam, Netherlands` |

**Recommendation:** Use embedded Google Maps or a clean illustrated map. If static image: 16:9, 800×450px WebP.

---

## Resources Page (`/resources`)

### Article Thumbnail Images (6 guide cards)
Each guide card has a 16:9 placeholder. Recommended: editorial-style flat-lay or technical illustration related to the article topic.

| Guide | Alt Text |
|-------|----------|
| EU F-Gas Guide | `EU F-Gas Regulation compliance guide for HVAC operators — phase-down timeline and refrigerant transition` |
| EPA 608 Guide | `EPA Section 608 compliance guide for HVAC contractors — purchasing and handling refrigerants in the USA` |
| R-32 Transition | `R-410A to R-32 refrigerant transition technical guide — compatibility and safety considerations` |
| R-22 Phase-Out | `R-22 phase-out guide — reclaimed supply, drop-in replacements, and retrofit options for legacy HVAC` |
| AHRI 700 | `AHRI 700 refrigerant purity standard guide — how to read a Certificate of Analysis` |
| Bulk vs Cylinder | `Refrigerant bulk vs cylinder packaging guide — volume thresholds and cost comparison` |

---

## Global Image Requirements
- **Format:** WebP (converted from original JPG/PNG via next/image or pre-converted)
- **Compression:** Hero images ≤ 200KB · Section images ≤ 150KB · Thumbnails ≤ 80KB
- **Alt text:** All alt text is pre-written above — copy directly into the `alt` prop
- **Lazy loading:** Applied automatically to all below-fold images via next/image
- **Aspect ratios:** Preserve the aspect ratio specified above — do not stretch
- **Real photography > stock:** Real facility, team, and product photos will significantly outperform stock photography for trust and conversion

---

## Priority Order for Photo Sourcing
1. ✅ Hero image (highest conversion impact)
2. ✅ Product cylinder photos (per-product pages)
3. ✅ Team photo (trust signal on About page)
4. ✅ Facility photos (About page — credibility)
5. ✅ Industry section images (Industries page)
6. ✅ Article thumbnails (Resources — lower priority)
