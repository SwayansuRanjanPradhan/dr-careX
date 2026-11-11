# DR CAREX DIAGNOSTICS & POLYCLINIC — IMAGE DIMENSION SPECIFICATION GUIDE

This document provides the exact standard dimensions, aspect ratios, file formats, and placement details for all images across the website. All layouts and CSS stylesheets are strictly locked to these standards with `object-fit: cover` and `object-fit: contain` to prevent distortion, stretching, or layout shifts.

---

## 1. Quick Reference Summary Table

| Category | Recommended Dimensions (W × H) | Aspect Ratio | Format | Primary Usage / File Location |
| :--- | :--- | :--- | :--- | :--- |
| **Website Favicon** | **80 × 80 px** (min 32×32) | 1:1 (Square) | PNG / ICO | Browser tab icon (`assets/images/favicon/favicon.png`) |
| **Brand Logo (Header)** | **220 × 54 px** (Retina: 440×108) | ~4:1 (4.07:1) | Transparent PNG / SVG | Main header navbar logo (`assets/images/logo/logo-dark.png`) |
| **Brand Icon / Mark** | **44 × 44 px** (Retina: 88×88) | 1:1 (Square) | Transparent PNG / SVG | Square logo emblem icon (`assets/images/logo/logo-icon.png`) |
| **Doctor / Team Profiles** | **400 × 520 px** | 400:520 (~3:4 portrait) | JPG / WebP | Doctors, specialists, and staff cards (`assets/images/team/`) |
| **Hero Sliders** | **1600 × 900 px** (or 1920×1080) | 16:9 (Widescreen) | JPG / WebP | Homepage main carousel sliders (`assets/images/sliders/`) |
| **Slider 1 — Clinic Reception** | **1920 × 1080 px** (or 1600×900) | 16:9 (Widescreen) | JPG / WebP | Slide 1 background — DR CAREX clinic reception (`assets/images/sliders/carex-clinic.jpg`) ⚠️ **Branding on the RIGHT side. Logo emblem in upper zone (Y: 80–350px). System locks `background-position: right top !important`** |
| **Slider 2 — Diagnostic Lab** | **1920 × 1080 px** (or 1600×900) | 16:9 (Widescreen) | JPG / WebP | Slide 2 background — DR CAREX testing laboratory (`assets/images/sliders/carex-lab.jpg`) ⚠️ **Microscope & equipment on RIGHT side. Left 50% dark vignette. System locks `background-position: right center !important`** |
| **Breadcrumb Header Banners**| **1920 × 400 px** | 24:5 (~4.8:1) | JPG / WebP | Top banner background on all inner pages (`assets/images/page-titles/breadcrumb-banner.jpg`) |
| **Diagnostic Services** | **400 × 270 px** | ~3:2 | JPG / WebP | Service cards and offerings (`assets/images/services/`) |
| **Blog Cards (Grid)** | **400 × 267 px** | 3:2 | JPG / WebP | Health articles and blog listing (`assets/images/blog/grid/`) |
| **Blog Single Post Hero** | **840 × 560 px** | 3:2 | JPG / WebP | Full article featured header image (`assets/images/blog/single/`) |
| **Patient / Author Avatars**| **80 × 80 px** (min 48×48) | 1:1 (Circle) | JPG / PNG | Testimonials and blog author photos (`assets/images/testimonials/thumbs/`) |
| **Clinic / Lab Gallery** | **600 × 400 px** | 3:2 | JPG / WebP | Infrastructure and facility photos (`assets/images/gallery/`) |
| **Diagnostic Supplies** | **1000 × 1000 px** | 1:1 (Square) | JPG / WebP | Medical supplies catalogue (`assets/images/products/`) |
| **Accreditation / Partners**| **150 × 60 px** | Horizontal | PNG (Transparent) | Partner & certification logos (`assets/images/clients/`) |
| **Process Steps / Features**| **370 × 210 px** | 16:9 | JPG / WebP | Feature highlight cards (`assets/images/features/`) |
| **Promotional Banners** | **800 × 850 px** (Sidebar)<br>**1600 × 600 px** (Wide) | ~4:5 / 16:6 | JPG / WebP | Sidebar CTA widgets & wide promo strips (`assets/images/banners/`) |
| **About Facility / Clinic**| **470 × 580 px** (Portrait)<br>**730 × 450 px** (Landscape) | ~4:5 / ~16:10 | JPG / WebP | About page featured photos (`assets/images/about/`) |

---

## 2. Detailed Category Guidelines

### 1. Logo & Favicon
- **Favicon**:
  - **Size**: `80 × 80 px` (Square 1:1)
  - **Format**: 32-bit transparent PNG or ICO
  - **Path**: `assets/images/favicon/favicon.png`
  - **Tip**: Keep the emblem centered with a few pixels of margin so it looks sharp across modern retina browser tabs.
- **Brand Logo (Header)**:
  - **Navbar Display Size**: `220 × 54 px`
  - **Export Size for Graphics Team (2x Retina)**: **`440 × 108 px`** (or vector SVG)
  - **Aspect Ratio**: `4.07 : 1` (approx `4:1`)
  - **Format**: Transparent 32-bit PNG (PNG-24 with alpha) or Scalable Vector Graphics (SVG)
  - **Path**: `assets/images/logo/logo-dark.png` (and `assets/images/logo/logo-dark.svg`)
  - **Guide Template with Dimensions**: `assets/images/logo/logo-guide.png`
  - **Styling**: Constrained via `.carex-brand img`, `width: auto`, `max-width: 220px`, `height: 54px`, `object-fit: contain`. On scroll / sticky navbar: scales smoothly to `height: 44px`. On mobile screens (<991px): `height: 44px`, (<575px): `height: 38px`.
- **Brand Emblem / Icon**:
  - **Display Size**: `44 × 44 px`
  - **Export Size (2x Retina)**: `88 × 88 px` (or min `96 × 96 px`)
  - **Format**: Transparent PNG or SVG
  - **Path**: `assets/images/logo/logo-icon.png`

---

### 2. Doctor & Medical Team Profiles (`assets/images/team/`)
- **Exact Size**: **`400 × 520 px`**
- **Aspect Ratio**: **400:520 (approx 1 : 1.3 / 3:4 portrait)**
- **CSS Enforcement**:
  ```css
  .member .member-img {
    aspect-ratio: 400 / 520;
    overflow: hidden;
  }
  .member .member-img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
  }
  ```
- **Photography Tip**: Subject should be framed from chest-up with the face in the upper-third of the frame. Even if a photo has a slightly different crop, `object-fit: cover` with `top center` positioning guarantees faces remain perfectly centered.

---

### 3. Hero Sliders & Page Title Banners
- **Homepage Hero Sliders**:
  - **Exact Size**: **`1920 × 1080 px`** (Full HD, 16:9 widescreen) or **`1600 × 900 px`**
  - **Path**: `assets/images/sliders/`
  - **Subject Placement**: Focus elements should be centered or right-aligned so they do not clash with slide headlines.
- **Slide 2 Clinic Photo (`assets/images/sliders/carex-clinic.jpg`) Specific Rules**:
  - **Canvas Size**: **`1920 × 1080 px`** (16:9 widescreen)
  - **Left 50% (X: 0 to 960px)**: Dark navy / blue gradient overlay zone. This is where the white slide headline ("Convenient Home Sample Collection!") and CTA buttons live.
  - **Right 50% (X: 960 to 1920px)**: Clinic reception, receptionist desk, and wall branding.
  - **Hospital Logo Emblem & Sign Safe Zone**:
    - **Horizontal**: Place the logo and text between **X: 1400px and 1850px** (leave at least 70px from the right screen edge).
    - **Vertical**: Place the blue emblem icon between **Y: 100px and 320px** from the top edge. This ensures that even on wide/short laptop displays (where the bottom floor gets cropped), the emblem and entire hospital sign remain 100% in view.
  - **System CSS**: Locked with `background-position: right top !important; background-size: cover !important;` so the top ceiling and logo emblem never get cut off.
- **Breadcrumb Header Banners (All Inner Header Pages)**:
  - **Exact Size**: **`1920 × 400 px`**
  - **Aspect Ratio**: **24:5 (approx 4.8 : 1)**
  - **Clean Banner File**: `assets/images/page-titles/breadcrumb-banner.jpg`
  - **Labeled Dummy Reference File**: `assets/images/page-titles/breadcrumb-dummy-1920x400.jpg`
  - **Display Usage**: Universal top breadcrumb hero banner across all inner header pages (About Us, Why Us, Doctors, Services, Home Collection, Blogs, Contact, etc.).
  - **Overlay Styling**: Automatically darkened with DR CAREX brand overlay (`rgba(7, 30, 74, 0.85)` to `rgba(0, 119, 182, 0.75)`) for 100% white text readability and glass-pill breadcrumbs.
  - **Design Recommendation for Graphics Team**: Keep key visual subjects (faces, equipment) in the middle-right or horizontally distributed; avoid critical text within the banner image as headings & breadcrumbs are dynamically rendered in HTML over it.

---

### 4. Diagnostic Services & Health Packages (`assets/images/services/`)
- **Exact Size**: **`400 × 270 px`**
- **Aspect Ratio**: **~3:2**
- **CSS Rule**:
  ```css
  .service-item .service-img img {
    width: 100%;
    aspect-ratio: 400 / 270;
    object-fit: cover;
  }
  ```

---

### 5. Blog & Health Education Articles (`assets/images/blog/`)
- **Card Thumbnails (Grid)**: **`400 × 267 px`** (3:2)
- **Single Article Main Header**: **`840 × 560 px`** (3:2)
- **Author Avatar**: **`80 × 80 px`** (1:1 Circle, `border-radius: 50%`)

---

### 6. Patient Reviews & Testimonials (`assets/images/testimonials/thumbs/`)
- **Exact Size**: **`80 × 80 px`** (Standard circular display at `48 × 48 px` or `68 × 68 px`)
- **Aspect Ratio**: **1:1 (Square / Circle)**
- **CSS Rule**:
  ```css
  .testimonial-thmb img {
    width: 100%;
    height: 100%;
    aspect-ratio: 1 / 1;
    border-radius: 50%;
    object-fit: cover;
  }
  ```

---

### 7. Clinic & Laboratory Photo Gallery (`assets/images/gallery/`)
- **Exact Size**: **`600 × 400 px`**
- **Aspect Ratio**: **3:2**
- **CSS Rule**:
  ```css
  .gallery-img img, .popup-gallery-item img {
    width: 100%;
    aspect-ratio: 600 / 400;
    object-fit: cover;
  }
  ```

---

### 8. Product & Healthcare Supplies Catalogue (`assets/images/products/`)
- **Exact Size**: **`1000 × 1000 px`**
- **Aspect Ratio**: **1:1 (Square)**
- **Background**: Clean white or transparent background
- **CSS Rule**:
  ```css
  .product-item .product-img img {
    width: 100%;
    height: 100%;
    aspect-ratio: 1 / 1;
    object-fit: contain;
  }
  ```

---

### 9. Partner, Accreditation & Insurance Logos (`assets/images/clients/`)
- **Exact Size**: **`150 × 60 px`**
- **Format**: PNG with transparent background
- **CSS Rule**: `max-width: 150px; max-height: 60px; object-fit: contain;`

---

## 3. Best Practices for Image Optimization

1. **Format Selection**:
   - Photographs: WebP or high-quality JPG (compression quality 80–85%).
   - Logos & Icons: SVG or transparent PNG.
2. **File Size**:
   - Thumbnails / Avatars / Logos: Under **50 KB**.
   - Service cards / Doctor profiles / Blog images: Under **150 KB**.
   - Fullscreen sliders & Page banners: Under **300 KB**.
3. **No Squashing or Stretching**:
   - Every container is styled with `object-fit: cover` (or `object-fit: contain` for logos and products), which guarantees that even if a photo is slightly off by a few pixels, it will fill the frame cleanly without distortion.
