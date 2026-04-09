# Design Brief — Personal SNS Web Service

**Document Type:** Design Direction & Specification  
**Audience:** UI/UX Designer  
**Project:** Personal SNS Channel Web Service (Instagram-inspired)  
**Last Updated:** 2026-04-09

---

## 1. Project Overview

We are building a personal SNS web service inspired by Instagram. The goal is to allow individuals to operate their own social media channel on the web — sharing posts with images and text, browsing others' content, and engaging through comments.

The service will be a **web application** (responsive: desktop + mobile), deployed via Vercel, and built on a modern React frontend.

---

## 2. Pages to Design

The following pages require full UI design. Please deliver designs for both **desktop** and **mobile** breakpoints.

| # | Page | Description |
|---|------|-------------|
| 1 | Sign Up | Email-based registration form |
| 2 | Log In | Email + password login form |
| 3 | My Feed (Profile) | Logged-in user's own posts + profile info |
| 4 | Explore Feed | All users' posts in a browsable grid or list |
| 5 | Post Detail | Single post view with image, text, and comments |
| 6 | Create Post | Form to write text and upload an image |
| 7 | Edit Post | Pre-filled form for editing an existing post |
| 8 | User Profile | Public profile of another user |
| 9 | Search | Search bar + results (users or posts) |
| 10 | 404 / Error | Fallback error state page |

---

## 3. Design Philosophy

This project has a strong, opinionated aesthetic. Please internalize the following principles before starting any visual work.

### 3.1 Quiet Luxury
The overall mood is **calm, refined, and intentional** — inspired by the "Cloud Dancer" color concept. Think neutral warmth, not loud branding. The UI should feel like a curated editorial experience, not a typical social media app.

### 3.2 Kinetic Typography
Headlines and key text elements should feel **alive and expressive** using kinetic typography. Motion in type is a core part of the brand identity — not decoration. Design with animation in mind: letters that shift, words that float, headings that transition smoothly on scroll or load.

### 3.3 WebGL Interactivity
The experience includes **interactive WebGL elements** (implemented via Three.js or Spline). These are not background effects — they are considered primary UI moments. Plan layout space for these elements, especially on the landing/hero sections.

### 3.4 Sustainable & Accessible
The design must be built with purpose:
- **Accessibility**: All color combinations must meet **WCAG AA contrast standards** at minimum.
- **Sustainability**: Favor optimized, minimal visual elements. Avoid heavy gradients or large decorative images that cannot be optimized. All image assets should be exportable as **WebP**.

---

## 4. Color System

### Primary Palette

| Role | Color Name | Hex (Suggested) | Notes |
|------|-----------|-----------------|-------|
| Background | Off-White / Cream | `#FAF8F5` | Primary page background |
| Surface | Warm White | `#F2EDE8` | Cards, panels, modals |
| Accent | Warm Beige | `#D4B8A0` | Borders, dividers, subtle highlights |
| Point Color | Terracotta | `#B5634A` | CTAs, active states, links |
| Text — Primary | Deep Charcoal | `#2C2420` | Body text, headings |
| Text — Secondary | Warm Gray | `#7A6E6A` | Timestamps, metadata, captions |

> These are suggested starting values. You may refine the exact shades, but stay within the warm neutral / earthy tone family. Do **not** introduce cool grays, blue tones, or high-saturation colors.

### Avoid
- Pure white (`#FFFFFF`) or pure black (`#000000`) — use near-white and near-black instead
- Cool-toned grays or blues
- High-saturation accent colors (neon, vivid)

---

## 5. Typography

### Font Roles

| Role | Style | Notes |
|------|-------|-------|
| Display / Hero | Expressive serif or variable font | Used for kinetic headline animations |
| Heading (H1–H3) | Serif or semi-serif, medium weight | Section titles, post titles |
| Body | Clean sans-serif, regular weight | Post content, descriptions, UI labels |
| Caption / Meta | Same sans-serif, small size, muted color | Timestamps, usernames, comment counts |

### Suggested Font Pairings (examples — final choice is yours)
- **Display**: Playfair Display, Cormorant Garamond, or a variable font with an expressive axis
- **Body**: Inter, DM Sans, or Outfit

### Kinetic Typography Rules
- Display headings on the landing/hero area should be **designed with motion in mind**
- Provide both a static state (for handoff) and a clear annotation describing the intended animation (e.g., "letters slide in from bottom, staggered 50ms each")
- Avoid motion that impedes readability — animation should enhance, not obscure

---

## 6. Component Specifications

Please design the following reusable UI components. These will be implemented as React components.

### 6.1 Navigation
- Top navigation bar (desktop): Logo left, nav links center or right, avatar/profile icon
- Bottom navigation bar (mobile): Icon-based, 4–5 tabs (Home, Explore, Create, Profile)

### 6.2 Post Card
- Displays: user avatar + username, post image (if any), text content (truncated), comment count, timestamp
- Two variants: **grid view** (image-dominant, minimal text) and **list view** (full text visible)
- Tappable/clickable — navigates to Post Detail

### 6.3 Post Detail View
- Full-size image at top
- Author info below image
- Full text content
- Comment section (list of comments + input field)
- Action row: comment icon + count (likes are not a required feature)

### 6.4 Profile Header
- Avatar (circular), username, bio text, post count
- "Edit Profile" button (own profile) or "View Posts" (other user)
- Below header: grid of user's post thumbnails

### 6.5 Create / Edit Post Form
- Image upload area (drag & drop or click to browse) — shows preview after selection
- Text area for caption/content
- Submit and Cancel buttons
- Loading state while uploading

### 6.6 Auth Forms (Sign Up / Log In)
- Minimal, centered card layout
- Email + password fields
- Primary CTA button
- Link to switch between Sign Up / Log In
- Error state for invalid credentials

### 6.7 Search Bar & Results
- Sticky search input at top
- Results: user cards (avatar + username + bio snippet)

### 6.8 Comment Item
- Avatar + username + comment text inline
- Timestamp right-aligned or below

---

## 7. Interaction & Motion Guidelines

### Scroll Animations
- Section content should animate in on scroll (fade up or slide up)
- Keep animations under **400ms** with an ease-out curve
- Do not block content from being visible before animation completes (use `will-change`, no layout jumps)

### WebGL Moments
- Plan for at least **one WebGL element** in the hero or landing area
- The WebGL scene should respond to mouse movement (parallax or rotation)
- Provide a **static fallback design** for devices that cannot render WebGL (low-end mobile, reduced-motion preference)

### Micro-interactions
| Element | Interaction |
|---------|-------------|
| Buttons | Subtle scale (1.02×) + background shift on hover |
| Post card | Light lift shadow on hover (desktop) |
| Avatar | Slight border glow on hover |
| Navigation tab | Active tab has underline or fill indicator |
| Image upload area | Border pulse / highlight when dragging file over |

### Reduced Motion
- All animations must have a `prefers-reduced-motion` safe fallback (static, no movement)

---

## 8. Layout & Grid

### Desktop
- Max content width: **1200px**, centered
- Primary layout: left sidebar (navigation) + main content area
- Feed grid (Explore): 3-column photo grid, gap `16px`
- Profile grid: 3-column post thumbnails

### Mobile (≤ 768px)
- Full-width single column layout
- Bottom tab navigation replaces sidebar
- Feed: single column post list
- Profile grid: 3-column thumbnails (smaller)

### Spacing Scale (suggested, 4px base)
`4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96px`

---

## 9. Image Handling Guidelines

- All images uploaded by users are **variable aspect ratios** — design cards to handle both portrait and landscape gracefully (use `object-fit: cover` with a fixed container)
- Empty state (no image in post): text-only card with a subtle patterned or tonal background
- Avatar fallback: initials displayed in a warm-toned circle when no avatar photo exists
- All design assets you export should be provided in **WebP format** at 1x and 2x

---

## 10. States to Design

For each major component, please provide designs for the following states:

| State | Required For |
|-------|-------------|
| Default | All components |
| Hover | Buttons, cards, links, nav items |
| Active / Pressed | Buttons, nav tabs |
| Focus | All interactive elements (keyboard nav) |
| Loading / Skeleton | Post card, profile header, feed list |
| Empty State | Feed (no posts yet), search (no results) |
| Error State | Forms, image upload failure |
| Disabled | Submit button before form is valid |

---

## 11. Accessibility Requirements

- **Color contrast**: All text on backgrounds must meet WCAG AA (4.5:1 for normal text, 3:1 for large text)
- **Focus indicators**: Visible focus rings on all interactive elements — do not remove outlines without replacing them
- **Touch targets**: Minimum 44×44px for all tappable elements on mobile
- **Alt text placeholders**: Annotate images in designs with suggested alt text descriptions

---

## 12. Deliverables

Please provide the following:

| Deliverable | Format |
|-------------|--------|
| All page designs (desktop + mobile) | Figma file |
| Component library / design system | Figma component page |
| Color styles + text styles | Figma styles |
| Motion annotation | Notes on each animated component in Figma |
| Asset exports | WebP, organized by component |
| Prototype | Figma interactive prototype (main user flows) |

### Key User Flows to Prototype
1. Sign Up → Log In → View My Feed
2. Create a new post (with image)
3. Explore feed → Open post detail → Leave a comment

---

## 13. Design Timeline (Reference)

| Phase | Scope | Duration |
|-------|-------|----------|
| Discovery & Concept | Moodboard, color palette, font selection | Week 1 |
| Component Design | All UI components in Figma | Week 2 |
| Page Design | All 10 pages, desktop + mobile | Week 3 |
| Motion Annotation | Kinetic typography + interaction specs | Week 3–4 |
| Review & Revision | Feedback integration | Week 4 |
| Final Handoff | Cleaned Figma file + assets | End of Week 4 |

---

## 14. Questions & Contact

If any design direction is unclear or you need additional context, please reach out before starting. Key decisions — especially around WebGL scene content and kinetic typography specific copy — will require alignment with the product owner.

> This document is intended as a living brief. Updates will be versioned and communicated directly.
